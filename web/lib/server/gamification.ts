import "server-only";
import { randomUUID } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { getPrisma } from "@/lib/server/prisma";
import {
  DAILY_TASKS,
  DAILY_TASK_BONUS,
  NRG,
  istanbulParts,
  shiftDay,
  weekKeyOf,
  weeklyRankJetonReward,
  xpMultiplier,
} from "@/lib/gamification/rules";

type Tx = Prisma.TransactionClient;
const csv = (s: string) => (s ? s.split(",") : []);

async function loadProfile(tx: Tx, userId: string) {
  const { dayKey } = istanbulParts(new Date());
  const existing = await tx.gamificationProfile.findUnique({
    where: { userId },
  });
  if (!existing) {
    const user = await tx.user.findUnique({
      where: { id: userId },
      select: { nrg: true },
    });
    return tx.gamificationProfile.create({
      data: { userId, dayKey, nrg: user?.nrg ?? NRG.START },
    });
  }
  if (existing.dayKey !== dayKey) {
    return tx.gamificationProfile.update({
      where: { userId },
      data: { dayKey, collectsToday: 0, dailyTasks: "" },
    });
  }
  return existing;
}

async function jetonBalance(tx: Tx, userId: string) {
  const s = await tx.jetonEvent.aggregate({
    where: { userId },
    _sum: { amount: true },
  });
  return s._sum.amount ?? 0;
}

async function grantJetons(
  tx: Tx,
  userId: string,
  amount: number,
  sourceKey: string,
) {
  const r = await tx.jetonEvent.createMany({
    data: [{ userId, amount, sourceKey }],
    skipDuplicates: true,
  });
  return r.count > 0;
}

async function addXp(
  tx: Tx,
  userId: string,
  contentKey: string,
  base: number,
  mult = xpMultiplier(),
) {
  const { dayKey } = istanbulParts(new Date());
  const xp = base * mult;
  const r = await tx.xpEvent.createMany({
    data: [
      {
        userId,
        contentKey,
        xp,
        doubled: mult === 2,
        dayKey,
        weekKey: weekKeyOf(dayKey),
      },
    ],
    skipDuplicates: true,
  });
  if (r.count === 0) return 0;
  await tx.gamificationProfile.update({
    where: { userId },
    data: { xp: { increment: xp } },
  });
  return xp;
}

export async function getState(userId: string) {
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    return {
      xp: p.xp,
      nrg: p.nrg,
      nrgMax: NRG.MAX,
      jetons: await jetonBalance(tx, userId),
      pendingCollects: p.pendingCollects,
      collectsToday: p.collectsToday,
      collectCap: NRG.DAILY_COLLECT_CAP,
      nextCollectInSec:
        p.pendingCollects > 0
          ? 0
          : Math.max(NRG.COLLECT_INTERVAL_SEC - p.activeSeconds, 0),
      dailyTasks: csv(p.dailyTasks),
      dailyTaskTotal: DAILY_TASKS.length,
      doubleXp: xpMultiplier() === 2,
    };
  });
}

export async function heartbeat(userId: string) {
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    const now = new Date();
    const room = Math.max(NRG.DAILY_COLLECT_CAP - p.collectsToday, 0);
    if (p.pendingCollects >= 1 || room === 0) {
      await tx.gamificationProfile.update({
        where: { userId },
        data: { lastBeatAt: now },
      });
      return { earned: 0 };
    }
    let sec = p.activeSeconds + NRG.HEARTBEAT_TICK_SEC;
    const earned = sec >= NRG.COLLECT_INTERVAL_SEC ? 1 : 0;
    if (earned) sec = 0;
    await tx.gamificationProfile.update({
      where: { userId },
      data: {
        activeSeconds: Math.floor(sec),
        pendingCollects: earned,
        lastBeatAt: now,
      },
    });
    return { earned };
  });
}

export async function collectNrg(userId: string) {
  await (
    await getPrisma()
  ).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    if (p.pendingCollects <= 0 || p.nrg >= NRG.MAX) return;

    const nrgToAdd = Math.min(NRG.COLLECT_AMOUNT, NRG.MAX - p.nrg);
    if (nrgToAdd <= 0) return;

    await tx.gamificationProfile.update({
      where: { userId },
      data: {
        nrg: { increment: nrgToAdd },
        pendingCollects: 0,
        activeSeconds: 0,
        collectsToday: { increment: 1 },
      },
    });
  });
}

export async function spendNrgForAnswer(userId: string) {
  return (await getPrisma()).$transaction(async (tx) => {
    await loadProfile(tx, userId);
    const r = await tx.gamificationProfile.updateMany({
      where: { userId, nrg: { gte: NRG.PER_ANSWER } },
      data: { nrg: { decrement: NRG.PER_ANSWER } },
    });
    return { spent: r.count > 0 };
  });
}

export async function convertNrg(userId: string) {
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    if (p.nrg < NRG.PER_JETON) return { converted: false };
    await tx.gamificationProfile.update({
      where: { userId },
      data: { nrg: { decrement: NRG.PER_JETON } },
    });
    await grantJetons(tx, userId, 1, `nrg:${randomUUID()}`);
    return { converted: true };
  });
}

export async function awardXp(
  userId: string,
  input: {
    contentKey: string;
    baseXp: number;
    dailyTask?: string;
  },
) {
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    const xp = await addXp(tx, userId, input.contentKey, input.baseXp);
    const data: Prisma.GamificationProfileUpdateInput = {};
    let bonus = false;
    if (
      input.dailyTask &&
      (DAILY_TASKS as readonly string[]).includes(input.dailyTask)
    ) {
      const done = [...new Set([...csv(p.dailyTasks), input.dailyTask])];
      data.dailyTasks = done.join(",");
      if (done.length === DAILY_TASKS.length) {
        const xpAdded = await addXp(
          tx,
          userId,
          `daily-bonus:${p.dayKey}`,
          DAILY_TASK_BONUS.xp,
          1,
        );
        if (xpAdded > 0) bonus = true;
      }
    }
    if (Object.keys(data).length)
      await tx.gamificationProfile.update({ where: { userId }, data });
    return { xp, doubled: xp > 0 && xpMultiplier() === 2, dailyBonus: bonus };
  });
}

export async function settleWeeklyRanking() {
  const week = weekKeyOf(shiftDay(istanbulParts(new Date()).dayKey, -7));
  const prisma = await getPrisma();
  const rows = await prisma.xpEvent.groupBy({
    by: ["userId"],
    where: { weekKey: week },
    _sum: { xp: true },
    orderBy: { _sum: { xp: "desc" } },
    take: 10,
  });
  let rewarded = 0;
  for (const [i, r] of rows.entries()) {
    const amount = weeklyRankJetonReward(i + 1);
    await prisma.$transaction(async (tx) => {
      await loadProfile(tx, r.userId);
      if (await grantJetons(tx, r.userId, amount, `weekly:${week}`)) rewarded++;
    });
  }
  return { week, rewarded };
}
