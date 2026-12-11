import { Prisma } from "@prisma/client";
import {
  DAILY_ANSWER_GOAL,
  DAILY_ANSWER_GOAL_JETONS,
  NRG_MAX,
  NRG_PER_ANSWER,
  NRG_REFILL_JETON_COST,
  msUntilNextNrg,
  reachedStreakRewards,
  regenerateNrg,
} from "@/lib/nrg/rules";
import { AppError } from "@/lib/server/AppError";
import { getStartOfDayInTimeZone } from "@/lib/server/date";
import { getPrisma } from "@/lib/server/prisma";
import { serverT } from "@/lib/server/serverMessages";
import type { NrgPayload, SpendNrgPayload } from "@/types/api";

const MAX_WRITE_ATTEMPTS = 5;

const nrgSelect = {
  nrg: true,
  nrgUpdatedAt: true,
  nrgVersion: true,
  nrgDayKey: true,
  nrgDayAnswers: true,
} as const;

function todayKey(now: Date): string {
  const noon = getStartOfDayInTimeZone(now).getTime() + 12 * 60 * 60 * 1000;
  return new Date(noon).toISOString().slice(0, 10);
}

async function readNrgRow(userId: string) {
  return getPrisma().user.findUniqueOrThrow({
    where: { id: userId },
    select: nrgSelect,
  });
}

async function grantJetonsOnce(
  userId: string,
  sourceKey: string,
  amount: number,
): Promise<void> {
  try {
    await getPrisma().jetonEvent.create({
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

export async function grantStreakJetons(
  userId: string,
  currentStreak: number,
): Promise<void> {
  for (const reward of reachedStreakRewards(currentStreak)) {
    await grantJetonsOnce(userId, `streak:${reward.days}`, reward.jetons);
  }
}

export async function getNrgForUser(userId: string): Promise<NrgPayload> {
  const now = new Date();
  const [row, jetonSum] = await Promise.all([
    readNrgRow(userId),
    getPrisma().jetonEvent.aggregate({
      where: { userId },
      _sum: { amount: true },
    }),
  ]);
  const state = regenerateNrg(
    { nrg: row.nrg, updatedAt: row.nrgUpdatedAt },
    now,
  );

  return {
    nrg: state.nrg,
    maxNrg: NRG_MAX,
    msUntilNext: msUntilNextNrg(state, now),
    jetons: jetonSum._sum.amount ?? 0,
    dailyAnswers: row.nrgDayKey === todayKey(now) ? row.nrgDayAnswers : 0,
  };
}

export async function spendNrg(userId: string): Promise<SpendNrgPayload> {
  const prisma = getPrisma();

  for (let attempt = 0; attempt < MAX_WRITE_ATTEMPTS; attempt += 1) {
    const now = new Date();
    const row = await readNrgRow(userId);
    const state = regenerateNrg(
      { nrg: row.nrg, updatedAt: row.nrgUpdatedAt },
      now,
    );

    if (state.nrg < NRG_PER_ANSWER) {
      return { spent: false, ...(await getNrgForUser(userId)) };
    }

    const day = todayKey(now);
    const dailyAnswers = (row.nrgDayKey === day ? row.nrgDayAnswers : 0) + 1;

    const updated = await prisma.user.updateMany({
      where: { id: userId, nrgVersion: row.nrgVersion },
      data: {
        nrg: state.nrg - NRG_PER_ANSWER,
        nrgUpdatedAt: state.updatedAt,
        nrgVersion: { increment: 1 },
        nrgDayKey: day,
        nrgDayAnswers: dailyAnswers,
      },
    });

    if (updated.count === 0) {
      continue;
    }

    if (dailyAnswers >= DAILY_ANSWER_GOAL) {
      await grantJetonsOnce(userId, `daily:${day}`, DAILY_ANSWER_GOAL_JETONS);
    }

    return { spent: true, ...(await getNrgForUser(userId)) };
  }

  throw new AppError(serverT("nrg.busy"), 409, "NRG_BUSY");
}

export async function refillNrgWithJetons(userId: string): Promise<NrgPayload> {
  await getPrisma().$transaction(async (tx) => {
    const now = new Date();
    const row = await tx.user.findUniqueOrThrow({
      where: { id: userId },
      select: nrgSelect,
    });
    const state = regenerateNrg(
      { nrg: row.nrg, updatedAt: row.nrgUpdatedAt },
      now,
    );

    if (state.nrg >= NRG_MAX) {
      throw new AppError(serverT("nrg.alreadyFull"), 409, "NRG_FULL");
    }

    const updated = await tx.user.updateMany({
      where: { id: userId, nrgVersion: row.nrgVersion },
      data: {
        nrg: NRG_MAX,
        nrgUpdatedAt: now,
        nrgVersion: { increment: 1 },
      },
    });
    if (updated.count === 0) {
      throw new AppError(serverT("nrg.busy"), 409, "NRG_BUSY");
    }

    const balance = await tx.jetonEvent.aggregate({
      where: { userId },
      _sum: { amount: true },
    });
    if ((balance._sum.amount ?? 0) < NRG_REFILL_JETON_COST) {
      throw new AppError(
        serverT("nrg.notEnoughJetons"),
        409,
        "NOT_ENOUGH_JETONS",
      );
    }

    await tx.jetonEvent.create({
      data: {
        userId,
        amount: -NRG_REFILL_JETON_COST,
        sourceKey: `refill:${row.nrgVersion}:${now.getTime()}`,
      },
    });
  });

  return getNrgForUser(userId);
}
