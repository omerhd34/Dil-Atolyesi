import { getStartOfDayInTimeZone } from "@/lib/server/date";
import { getPrisma } from "@/lib/server/prisma";
import { VOCABULARY_PRACTICE_MIN_WORDS } from "@/lib/vocabularyLimits";

export type VocabularyTestReadiness = {
  ready: boolean;
  wordCount: number;
};

export async function getVocabularyTestReadiness(
  userId: string,
  now: Date = new Date(),
): Promise<VocabularyTestReadiness> {
  const prisma = getPrisma();
  const todayStart = getStartOfDayInTimeZone(now);
  const [user, wordCount] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { vocabularyTestLastAnsweredAt: true },
    }),
    prisma.userVocabularyWord.count({
      where: {
        userId,
        status: "LEARNING",
        statusSetAt: { lt: todayStart },
      },
    }),
  ]);

  const lastAnsweredAt = user?.vocabularyTestLastAnsweredAt ?? null;
  const practicedToday =
    lastAnsweredAt != null && lastAnsweredAt.getTime() >= todayStart.getTime();

  return {
    ready:
      user != null &&
      !practicedToday &&
      wordCount >= VOCABULARY_PRACTICE_MIN_WORDS,
    wordCount,
  };
}
