import { Prisma } from "@prisma/client";
import {
  isPointsReasonEligibleForStreak,
  type PointsEventReason,
} from "@/lib/points/reasons";
import { isAchievementMetricReason } from "@/lib/points/achievementMetricReasons";
import { resolveGrammarPointsAmount } from "@/lib/points/grammarXp";
import { resolvePointsAmount } from "@/lib/points/xpAmounts";
import { getPrisma } from "@/lib/server/prisma";
import { recordStreakActivity } from "@/lib/server/streak/service";
import {
  getStartOfDayForPoints,
  getStartOfMonthInTimeZone,
  getStartOfWeekInTimeZone,
} from "@/lib/server/points/periods";
import { grantStreakJetons } from "@/lib/server/nrg/service";
import { awardXp } from "@/lib/server/gamification";
import { examJetonReward } from "@/lib/gamification/rules";
import { gamificationMetaForReason } from "@/lib/points/gamificationMeta";
import { syncAchievementMilestoneRewards } from "@/lib/server/achievements/milestoneRewards";

export type PointsSummaryPayload = {
  daily: number;
  weekly: number;
  monthly: number;
  total: number;
};

export type AwardPointsResult = {
  awarded: boolean;
  amount: number;
};

async function persistPointsEvent(
  userId: string,
  reason: PointsEventReason,
  sourceKey: string,
  xpAmount: number,
): Promise<AwardPointsResult> {
  const metricOnly = isAchievementMetricReason(reason);
  if (!metricOnly && xpAmount <= 0) {
    return { awarded: false, amount: 0 };
  }

  const storedAmount = metricOnly ? 0 : xpAmount;

  const prisma = getPrisma();
  try {
    await prisma.pointsEvent.create({
      data: {
        userId,
        reason,
        amount: storedAmount,
        sourceKey,
      },
    });
    if (xpAmount > 0 && isPointsReasonEligibleForStreak(reason)) {
      const streak = await recordStreakActivity(userId);
      await grantStreakJetons(userId, streak.currentStreak);
    }
    if (xpAmount > 0) {
      const meta = gamificationMetaForReason(reason, sourceKey);
      await awardXp(userId, {
        contentKey: sourceKey,
        baseXp: xpAmount,
        jetonReward: examJetonReward(reason, sourceKey),
        ...meta,
      });
    }
    return { awarded: true, amount: xpAmount };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { awarded: false, amount: 0 };
    }
    throw error;
  }
}

export async function awardPointsWithFixedAmount(
  userId: string,
  reason: PointsEventReason,
  sourceKey: string,
  amount: number,
): Promise<AwardPointsResult> {
  return persistPointsEvent(userId, reason, sourceKey, amount);
}

export async function awardPoints(
  userId: string,
  reason: PointsEventReason,
  sourceKey: string,
  correctCount?: number,
  exerciseType?: string,
): Promise<AwardPointsResult> {
  const xpAmount =
    resolveGrammarPointsAmount(reason, sourceKey) ??
    resolvePointsAmount(reason, correctCount, exerciseType);
  const result = await persistPointsEvent(userId, reason, sourceKey, xpAmount);
  if (result.awarded) {
    await syncAchievementMilestoneRewards(userId);
  }
  return result;
}

async function sumSince(userId: string, since: Date): Promise<number> {
  const prisma = getPrisma();
  const result = await prisma.pointsEvent.aggregate({
    where: {
      userId,
      createdAt: { gte: since },
    },
    _sum: { amount: true },
  });
  return result._sum.amount ?? 0;
}

export async function getPointsSummaryForUser(
  userId: string,
): Promise<PointsSummaryPayload> {
  const now = new Date();
  const dayStart = getStartOfDayForPoints(now);
  const weekStart = getStartOfWeekInTimeZone(now);
  const monthStart = getStartOfMonthInTimeZone(now);

  const prisma = getPrisma();
  const [daily, weekly, monthly, totalAggregate] = await Promise.all([
    sumSince(userId, dayStart),
    sumSince(userId, weekStart),
    sumSince(userId, monthStart),
    prisma.pointsEvent.aggregate({
      where: { userId },
      _sum: { amount: true },
    }),
  ]);

  return {
    daily,
    weekly,
    monthly,
    total: totalAggregate._sum.amount ?? 0,
  };
}

export async function deletePointsForUser(userId: string): Promise<number> {
  const prisma = getPrisma();
  const result = await prisma.pointsEvent.deleteMany({ where: { userId } });
  return result.count;
}
