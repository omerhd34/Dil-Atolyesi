import "server-only";
import { randomUUID } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { getStartOfWeekInTimeZone } from "@/lib/server/points/periods";
import { getPrisma } from "@/lib/server/prisma";
import { getTopRankedUserIds } from "@/lib/server/rankings/service";
import {
  WEEKLY_RANK_MID_MAX,
  DAILY_TASKS,
  DAILY_TASK_BONUS,
  NRG,
  NRG_SPEND_COSTS,
  istanbulParts,
  reachedStreakRewards,
  shiftDay,
  weekKeyOf,
  weeklyRankJetonReward,
  xpMultiplier,
  type DailyTask,
  type JetonReward,
  type NrgSpendKind,
} from "@/lib/gamification/rules";

type Tx = Prisma.TransactionClient;
const csv = (s: string) => (s ? s.split(",") : []);

async function lockUser(tx: Tx, userId: string) {
  await tx.$queryRaw`SELECT id FROM User WHERE id = ${userId} FOR UPDATE`;
}

async function loadProfile(tx: Tx, userId: string) {
  await lockUser(tx, userId);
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
      data: { userId, dayKey, nrg: Math.max(user?.nrg ?? 0, NRG.START) },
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
  xp: number,
  doubled: boolean,
) {
  const { dayKey } = istanbulParts(new Date());
  const r = await tx.xpEvent.createMany({
    data: [
      {
        userId,
        contentKey,
        xp,
        doubled,
        dayKey,
        weekKey: weekKeyOf(dayKey),
      },
    ],
    skipDuplicates: true,
  });
  if (r.count === 0) return false;
  await tx.gamificationProfile.update({
    where: { userId },
    data: { xp: { increment: xp } },
  });
  return true;
}

export async function getState(userId: string) {
  return (await getPrisma()).$transaction(async (tx) => {
    const p = await loadProfile(tx, userId);
    const earned = await tx.jetonEvent.aggregate({
      where: { userId, amount: { gt: 0 } },
      _sum: { amount: true },
    });
    return {
      xp: p.xp,
      nrg: p.nrg,
      nrgMax: NRG.MAX,
      jetons: await jetonBalance(tx, userId),
      jetonsEarned: earned._sum.amount ?? 0,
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
    const sinceLastBeat = now.getTime() - (p.lastBeatAt?.getTime() ?? 0);
    if (sinceLastBeat < NRG.HEARTBEAT_MIN_GAP_SEC * 1000) {
      return { earned: 0 };
    }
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

async function spendInTx(tx: Tx, userId: string, kind: NrgSpendKind) {
  const cost = NRG_SPEND_COSTS[kind];
  const r = await tx.gamificationProfile.updateMany({
    where: { userId, nrg: { gte: cost } },
    data: { nrg: { decrement: cost } },
  });
  return r.count > 0;
}

export async function spendNrg(userId: string, kind: NrgSpendKind) {
  return (await getPrisma()).$transaction(async (tx) => {
    await loadProfile(tx, userId);
    return { spent: await spendInTx(tx, userId, kind) };
  });
}

export async function spendNrgOnce(
  userId: string,
  kind: NrgSpendKind,
  record: {
    isPaid: (tx: Tx) => Promise<boolean>;
    markPaid: (tx: Tx) => Promise<void>;
  },
) {
  return (await getPrisma()).$transaction(async (tx) => {
    await loadProfile(tx, userId);
    if (await record.isPaid(tx)) return { spent: true };
    const spent = await spendInTx(tx, userId, kind);
    if (spent) await record.markPaid(tx);
    return { spent };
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

async function completeDailyTask(tx: Tx, userId: string, task: DailyTask) {
  const p = await loadProfile(tx, userId);
  const current = csv(p.dailyTasks);
  if (current.includes(task)) return;
  const done = [...current, task];
  await tx.gamificationProfile.update({
    where: { userId },
    data: { dailyTasks: done.join(",") },
  });
  if (done.length < DAILY_TASKS.length) return;

  const bonusKey = `daily-bonus:${p.dayKey}`;
  if (await addXp(tx, userId, bonusKey, DAILY_TASK_BONUS.xp, false)) {
    await tx.pointsEvent.createMany({
      data: [
        {
          userId,
          reason: "ACHIEVEMENT_MILESTONE",
          amount: DAILY_TASK_BONUS.xp,
          sourceKey: bonusKey,
        },
      ],
      skipDuplicates: true,
    });
  }
  await grantJetons(
    tx,
    userId,
    DAILY_TASK_BONUS.jetons,
    `daily-tasks:${p.dayKey}`,
  );
}

export async function awardXp(
  tx: Tx,
  userId: string,
  input: {
    contentKey: string;
    xp: number;
    doubled: boolean;
    dailyTask?: DailyTask;
    jetonReward?: JetonReward | null;
  },
) {
  await loadProfile(tx, userId);
  await addXp(tx, userId, input.contentKey, input.xp, input.doubled);
  if (input.jetonReward) {
    await grantJetons(
      tx,
      userId,
      input.jetonReward.jetons,
      input.jetonReward.sourceKey,
    );
  }
  if (input.dailyTask) {
    await completeDailyTask(tx, userId, input.dailyTask);
  }
}

export async function recordDailyTask(userId: string, task: DailyTask) {
  await (
    await getPrisma()
  ).$transaction((tx) => completeDailyTask(tx, userId, task));
}

export async function grantStreakJetons(userId: string, currentStreak: number) {
  const rewards = reachedStreakRewards(currentStreak);
  if (rewards.length === 0) return;
  await (
    await getPrisma()
  ).jetonEvent.createMany({
    data: rewards.map((reward) => ({
      userId,
      amount: reward.jetons,
      sourceKey: `streak:${reward.days}`,
    })),
    skipDuplicates: true,
  });
}

export async function settleWeeklyRanking() {
  const now = new Date();
  const week = weekKeyOf(shiftDay(istanbulParts(now).dayKey, -7));
  const weekEnd = getStartOfWeekInTimeZone(now);
  const weekStart = new Date(weekEnd.getTime() - 7 * 24 * 60 * 60 * 1000);
  const prisma = await getPrisma();
  const userIds = await getTopRankedUserIds(
    weekStart,
    weekEnd,
    WEEKLY_RANK_MID_MAX,
  );
  let rewarded = 0;
  for (const [i, userId] of userIds.entries()) {
    const amount = weeklyRankJetonReward(i + 1);
    await prisma.$transaction(async (tx) => {
      await loadProfile(tx, userId);
      if (await grantJetons(tx, userId, amount, `weekly:${week}`)) rewarded++;
    });
  }
  return { week, rewarded };
}
