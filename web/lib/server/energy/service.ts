import { Prisma } from "@prisma/client";
import {
  DAILY_ANSWER_GOAL,
  DAILY_ANSWER_GOAL_TOKENS,
  ENERGY_MAX,
  ENERGY_PER_ANSWER,
  ENERGY_REFILL_TOKEN_COST,
  msUntilNextEnergy,
  reachedStreakRewards,
  regenerateEnergy,
} from "@/lib/energy/rules";
import { AppError } from "@/lib/server/AppError";
import { getStartOfDayInTimeZone } from "@/lib/server/date";
import { getPrisma } from "@/lib/server/prisma";
import { serverT } from "@/lib/server/serverMessages";
import type { EnergyPayload, SpendEnergyPayload } from "@/types/api";

const MAX_WRITE_ATTEMPTS = 5;

const energySelect = {
  energy: true,
  energyUpdatedAt: true,
  energyVersion: true,
  energyDayKey: true,
  energyDayAnswers: true,
} as const;

function todayKey(now: Date): string {
  const noon = getStartOfDayInTimeZone(now).getTime() + 12 * 60 * 60 * 1000;
  return new Date(noon).toISOString().slice(0, 10);
}

async function readEnergyRow(userId: string) {
  return getPrisma().user.findUniqueOrThrow({
    where: { id: userId },
    select: energySelect,
  });
}

async function grantTokensOnce(
  userId: string,
  sourceKey: string,
  amount: number,
): Promise<void> {
  try {
    await getPrisma().tokenEvent.create({
      data: { userId, sourceKey, amount },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return;
    }
    throw error;
  }
}

export async function grantStreakTokens(
  userId: string,
  currentStreak: number,
): Promise<void> {
  for (const reward of reachedStreakRewards(currentStreak)) {
    await grantTokensOnce(userId, `streak:${reward.days}`, reward.tokens);
  }
}

export async function getEnergyForUser(userId: string): Promise<EnergyPayload> {
  const now = new Date();
  const [row, tokenSum] = await Promise.all([
    readEnergyRow(userId),
    getPrisma().tokenEvent.aggregate({
      where: { userId },
      _sum: { amount: true },
    }),
  ]);
  const state = regenerateEnergy(
    { energy: row.energy, updatedAt: row.energyUpdatedAt },
    now,
  );

  return {
    energy: state.energy,
    maxEnergy: ENERGY_MAX,
    msUntilNext: msUntilNextEnergy(state, now),
    tokens: tokenSum._sum.amount ?? 0,
    dailyAnswers: row.energyDayKey === todayKey(now) ? row.energyDayAnswers : 0,
  };
}

export async function spendEnergy(userId: string): Promise<SpendEnergyPayload> {
  const prisma = getPrisma();

  for (let attempt = 0; attempt < MAX_WRITE_ATTEMPTS; attempt = 1) {
    const now = new Date();
    const row = await readEnergyRow(userId);
    const state = regenerateEnergy(
      { energy: row.energy, updatedAt: row.energyUpdatedAt },
      now,
    );

    if (state.energy < ENERGY_PER_ANSWER) {
      return { spent: false, ...(await getEnergyForUser(userId)) };
    }

    const day = todayKey(now);
    const dailyAnswers =
      (row.energyDayKey === day ? row.energyDayAnswers : 0) + 1;

    const updated = await prisma.user.updateMany({
      where: { id: userId, energyVersion: row.energyVersion },
      data: {
        energy: state.energy - ENERGY_PER_ANSWER,
        energyUpdatedAt: state.updatedAt,
        energyVersion: { increment: 1 },
        energyDayKey: day,
        energyDayAnswers: dailyAnswers,
      },
    });

    if (updated.count === 0) {
      continue;
    }

    if (dailyAnswers >= DAILY_ANSWER_GOAL) {
      await grantTokensOnce(userId, `daily:${day}`, DAILY_ANSWER_GOAL_TOKENS);
    }

    return { spent: true, ...(await getEnergyForUser(userId)) };
  }

  throw new AppError(serverT("energy.busy"), 409, "ENERGY_BUSY");
}

export async function refillEnergyWithTokens(
  userId: string,
): Promise<EnergyPayload> {
  await getPrisma().$transaction(async (tx) => {
    const now = new Date();
    const row = await tx.user.findUniqueOrThrow({
      where: { id: userId },
      select: energySelect,
    });
    const state = regenerateEnergy(
      { energy: row.energy, updatedAt: row.energyUpdatedAt },
      now,
    );

    if (state.energy >= ENERGY_MAX) {
      throw new AppError(serverT("energy.alreadyFull"), 409, "ENERGY_FULL");
    }

    const updated = await tx.user.updateMany({
      where: { id: userId, energyVersion: row.energyVersion },
      data: {
        energy: ENERGY_MAX,
        energyUpdatedAt: now,
        energyVersion: { increment: 1 },
      },
    });
    if (updated.count === 0) {
      throw new AppError(serverT("energy.busy"), 409, "ENERGY_BUSY");
    }

    const balance = await tx.tokenEvent.aggregate({
      where: { userId },
      _sum: { amount: true },
    });
    if ((balance._sum.amount ?? 0) < ENERGY_REFILL_TOKEN_COST) {
      throw new AppError(
        serverT("energy.notEnoughTokens"),
        409,
        "NOT_ENOUGH_TOKENS",
      );
    }

    await tx.tokenEvent.create({
      data: {
        userId,
        amount: -ENERGY_REFILL_TOKEN_COST,
        sourceKey: `refill:${row.energyVersion}:${now.getTime()}`,
      },
    });
  });

  return getEnergyForUser(userId);
}
