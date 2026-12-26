import {
  isPointsReasonEligibleForStreak,
  isRepeatableReason,
  type PointsEventReason,
} from "@/lib/points/reasons";
import { isAchievementMetricReason } from "@/lib/points/achievementMetricReasons";
import { resolveGrammarPointsAmount } from "@/lib/points/grammarXp";
import { resolveVocabularyPointsAmount } from "@/lib/server/points/vocabularyXp";
import { baseSourceKey } from "@/lib/points/completionSourceKey";
import { resolvePointsAmount } from "@/lib/points/xpAmounts";
import { getPrisma } from "@/lib/server/prisma";
import { recordStreakActivity } from "@/lib/server/streak/service";
import {
  getStartOfDayForPoints,
  getStartOfMonthInTimeZone,
  getStartOfWeekInTimeZone,
} from "@/lib/server/points/periods";
import {
  awardXp,
  grantStreakJetons,
  recordDailyTask,
} from "@/lib/server/gamification";
import { examJetonReward, xpMultiplier } from "@/lib/gamification/rules";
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
  activityRecorded?: boolean;
};

async function recordStudyDay(
  userId: string,
  reason: PointsEventReason,
): Promise<void> {
  if (!isPointsReasonEligibleForStreak(reason)) {
    return;
  }
  const streak = await recordStreakActivity(userId);
  await grantStreakJetons(userId, streak.currentStreak);
}

async function persistMetricEvent(
  userId: string,
  reason: PointsEventReason,
  sourceKey: string,
): Promise<AwardPointsResult> {
  const created = await getPrisma().pointsEvent.createMany({
    data: [{ userId, reason, amount: 0, sourceKey }],
    skipDuplicates: true,
  });
  return { awarded: created.count > 0, amount: 0 };
}

async function persistPointsEvent(
  userId: string,
  reason: PointsEventReason,
  sourceKey: string,
  baseAmount: number,
): Promise<AwardPointsResult> {
  if (isAchievementMetricReason(reason)) {
    return persistMetricEvent(userId, reason, sourceKey);
  }
  if (baseAmount <= 0) {
    return { awarded: false, amount: 0 };
  }

  const multiplier = xpMultiplier();
  const amount = baseAmount * multiplier;
  const baseKey = baseSourceKey(sourceKey);

  const awarded = await getPrisma().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM User WHERE id = ${userId} FOR UPDATE`;
    const existing = await tx.pointsEvent.findFirst({
      where: {
        userId,
        OR: [
          { sourceKey: baseKey },
          { sourceKey: { startsWith: `${baseKey}~m` } },
        ],
      },
      select: { id: true },
    });
    if (existing) {
      return false;
    }
    await tx.pointsEvent.create({
      data: { userId, reason, amount, sourceKey },
    });
    await awardXp(tx, userId, {
      contentKey: sourceKey,
      xp: amount,
      doubled: multiplier === 2,
      jetonReward: examJetonReward(reason, sourceKey),
      ...gamificationMetaForReason(reason, sourceKey),
    });
    return true;
  });

  if (!awarded) {
    return { awarded: false, amount: 0 };
  }
  await recordStudyDay(userId, reason);
  return { awarded: true, amount };
}

async function recordRepeatedActivity(
  userId: string,
  reason: PointsEventReason,
  sourceKey: string,
): Promise<void> {
  const { dailyTask } = gamificationMetaForReason(reason, sourceKey);
  if (dailyTask) {
    await recordDailyTask(userId, dailyTask);
  }
  await recordStudyDay(userId, reason);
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
  if (reason === "SECTION_STUDY_COMPLETE") {
    return { awarded: false, amount: 0 };
  }
  if (
    reason === "SPEAKING_PRACTICE" &&
    !/^speaking:practice:[^:]+$/.test(sourceKey)
  ) {
    return { awarded: false, amount: 0 };
  }
  const xpAmount =
    resolveGrammarPointsAmount(reason, sourceKey) ??
    resolveVocabularyPointsAmount(reason, sourceKey) ??
    resolvePointsAmount(reason, correctCount, exerciseType);
  const result = await persistPointsEvent(userId, reason, sourceKey, xpAmount);
  if (result.awarded) {
    await syncAchievementMilestoneRewards(userId);
    return result;
  }
  if (isRepeatableReason(reason)) {
    await recordRepeatedActivity(userId, reason, sourceKey);
    return { ...result, activityRecorded: true };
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
