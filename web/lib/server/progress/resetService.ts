import { NRG, istanbulParts } from "@/lib/gamification/rules";
import { deletePointsForUser } from "@/lib/server/points/service";
import { getPrisma } from "@/lib/server/prisma";
import type { ProgressResetScope } from "@/validators/progress.schema";

export type ProgressResetPayload = {
  scope: ProgressResetScope;
  vocabularyDeleted: number;
  topicProgressDeleted: number;
  streakReset: boolean;
  pointsDeleted: number;
};

async function resetVocabulary(userId: string): Promise<number> {
  const prisma = getPrisma();
  const deleted = await prisma.userVocabularyWord.deleteMany({
    where: { userId },
  });

  await prisma.user.update({
    where: { id: userId },
    data: {
      vocabularyLearnSelectedCount: 0,
      vocabularyLearnLockedUntil: null,
      vocabularyLearnLastSelectedAt: null,
      vocabularyLearnLastUnlockedAt: null,
    },
  });

  return deleted.count;
}

async function resetTopics(userId: string): Promise<{
  topicProgressDeleted: number;
  streakReset: boolean;
}> {
  const prisma = getPrisma();

  const deleted = await prisma.userProgress.deleteMany({
    where: { userId },
  });

  const streak = await prisma.streak.findUnique({
    where: { userId },
    select: { id: true },
  });

  if (streak) {
    await prisma.streak.update({
      where: { userId },
      data: {
        currentStreak: 0,
        longestStreak: 0,
        lastActivityAt: null,
      },
    });
  }

  return {
    topicProgressDeleted: deleted.count,
    streakReset: Boolean(streak),
  };
}

async function resetGamificationEconomy(userId: string): Promise<void> {
  const prisma = getPrisma();
  const { dayKey } = istanbulParts(new Date());

  await prisma.xpEvent.deleteMany({ where: { userId } });
  await prisma.coinEvent.deleteMany({ where: { userId } });

  await prisma.gamificationProfile.upsert({
    where: { userId },
    create: {
      userId,
      dayKey,
      nrg: NRG.MAX,
      xp: 0,
      coins: 0,
      pendingCollects: 0,
      activeSeconds: 0,
      collectsToday: 0,
      dailyTasks: "",
      activityTypes: "",
    },
    update: {
      dayKey,
      nrg: NRG.MAX,
      xp: 0,
      coins: 0,
      pendingCollects: 0,
      activeSeconds: 0,
      collectsToday: 0,
      dailyTasks: "",
      activityTypes: "",
    },
  });
}

export async function resetUserProgress(
  userId: string,
  scope: ProgressResetScope,
): Promise<ProgressResetPayload> {
  let vocabularyDeleted = 0;
  let topicProgressDeleted = 0;
  let streakReset = false;
  let pointsDeleted = 0;

  if (scope === "vocabulary" || scope === "all") {
    vocabularyDeleted = await resetVocabulary(userId);
  }

  if (scope === "grammar" || scope === "all") {
    const topics = await resetTopics(userId);
    topicProgressDeleted = topics.topicProgressDeleted;
    streakReset = topics.streakReset;
  }

  pointsDeleted = await deletePointsForUser(userId);
  await resetGamificationEconomy(userId);

  return {
    scope,
    vocabularyDeleted,
    topicProgressDeleted,
    streakReset,
    pointsDeleted,
  };
}
