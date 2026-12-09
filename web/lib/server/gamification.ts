import "server-only";
import { randomUUID } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { ensureAppSchema } from "@/lib/server/ensureAppSchema";
import { getPrisma } from "@/lib/server/prisma";
import {
  ACTIVITY_GOAL,
  ACTIVITY_TYPES,
  DAILY_TASKS,
  DAILY_TASK_BONUS,
  NRG,
  istanbulParts,
  shiftDay,
  weekKeyOf,
  weeklyRankCoinReward,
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
      data: { dayKey, collectsToday: 0, dailyTasks: "", activityTypes: "" },
    });
  }
  return existing;
}

async function tokenBalance(tx: Tx, userId: string) {
  const s = await tx.coinEvent.aggregate({
    where: { userId },
    _sum: { amount: true },
  });
  return s._sum.amount ?? 0;
}

async function grantCoins(
  tx: Tx,
  userId: string,
  amount: number,
  sourceKey: string,
) {
  const r = await tx.coinEvent.createMany({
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
  await ensureAppSchema();
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    return {
      xp: p.xp,
      nrg: p.nrg,
      nrgMax: NRG.MAX,
      coins: await tokenBalance(tx, userId),
      pendingCollects: p.pendingCollects,
      collectsToday: p.collectsToday,
      collectCap: NRG.DAILY_COLLECT_CAP,
      nextCollectInSec: Math.max(NRG.COLLECT_INTERVAL_SEC - p.activeSeconds, 0),
      activities: csv(p.activityTypes).length,
      activityGoal: ACTIVITY_GOAL,
      dailyTasks: csv(p.dailyTasks),
      dailyTaskTotal: DAILY_TASKS.length,
      doubleXp: xpMultiplier() === 2,
    };
  });
}

export async function heartbeat(userId: string) {
  await ensureAppSchema();
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    const now = new Date();
    let sec = p.activeSeconds + NRG.HEARTBEAT_TICK_SEC;
    let earned = Math.floor(sec / NRG.COLLECT_INTERVAL_SEC);
    sec -= earned * NRG.COLLECT_INTERVAL_SEC;
    const room = Math.max(
      NRG.DAILY_COLLECT_CAP - p.collectsToday - p.pendingCollects,
      0,
    );
    earned = Math.min(earned, room);
    if (room === 0) sec = 0;
    await tx.gamificationProfile.update({
      where: { userId },
      data: {
        activeSeconds: Math.floor(sec),
        pendingCollects: { increment: earned },
        lastBeatAt: now,
      },
    });
    return { earned };
  });
}

export async function collectNrg(userId: string) {
  await ensureAppSchema();
  await (
    await getPrisma()
  ).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    if (p.pendingCollects <= 0 || p.nrg >= NRG.MAX) return;

    let room = NRG.MAX - p.nrg;
    let pending = p.pendingCollects;
    let nrgToAdd = 0;
    let collectsUsed = 0;

    while (pending > 0 && room > 0) {
      const chunk = Math.min(NRG.COLLECT_AMOUNT, room);
      nrgToAdd += chunk;
      room -= chunk;
      pending -= 1;
      collectsUsed += 1;
    }

    if (nrgToAdd <= 0) return;

    await tx.gamificationProfile.update({
      where: { userId },
      data: {
        nrg: { increment: nrgToAdd },
        pendingCollects: { decrement: collectsUsed },
        collectsToday: { increment: collectsUsed },
      },
    });
  });
}

export async function spendNrgForAnswer(userId: string) {
  await ensureAppSchema();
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
  await ensureAppSchema();
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    if (p.nrg < NRG.PER_COIN) return { converted: false };
    await tx.gamificationProfile.update({
      where: { userId },
      data: { nrg: { decrement: NRG.PER_COIN } },
    });
    await grantCoins(tx, userId, 1, `nrg:${randomUUID()}`);
    return { converted: true };
  });
}

export async function awardXp(
  userId: string,
  input: {
    contentKey: string;
    baseXp: number;
    dailyTask?: string;
    activity?: string;
  },
) {
  await ensureAppSchema();
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    const xp = await addXp(tx, userId, input.contentKey, input.baseXp);
    const data: Prisma.GamificationProfileUpdateInput = {};

    if (
      input.activity &&
      (ACTIVITY_TYPES as readonly string[]).includes(input.activity)
    ) {
      data.activityTypes = [
        ...new Set([...csv(p.activityTypes), input.activity]),
      ].join(",");
    }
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
  await ensureAppSchema();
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
    const amount = weeklyRankCoinReward(i + 1);
    await prisma.$transaction(async (tx) => {
      await loadProfile(tx, r.userId);
      if (await grantCoins(tx, r.userId, amount, `weekly:${week}`)) rewarded++;
    });
  }
  return { week, rewarded };
}
