import "server-only";
import { playerLevelFromTotalXp } from "@/lib/rankings/playerLevel";
import { getStartOfDayForPoints } from "@/lib/server/points/periods";
import { periodPointsSince } from "@/lib/server/rankings/periodSince";
import { getPrisma } from "@/lib/server/prisma";
import { getStartOfDayInTimeZone } from "@/lib/server/date";
import type { LeaderboardParticipantCounts } from "@/lib/achievements/competitionEligibility";
import type { RankingPeriodId } from "@/lib/rankings/constants";
import type { PointsEventReason } from "@/lib/points/reasons";
import {
  GRAMMAR_CORRECT_ANSWER_REASONS,
  LISTENING_CORRECT_ANSWER_REASONS,
  READING_CORRECT_ANSWER_REASONS,
  SPEAKING_CORRECT_ANSWER_REASONS,
  VOCABULARY_CORRECT_ANSWER_REASONS,
  WRITING_CORRECT_ANSWER_REASONS,
  sumCorrectAnswersForReasons,
} from "@/lib/points/correctAnswerCount";

export type AchievementMetricsSnapshot = {
  pointsEventsTotal: number;
  grammarCorrectAnswers: number;
  vocabularyCorrectAnswers: number;
  readingCorrectAnswers: number;
  listeningCorrectAnswers: number;
  writingCorrectAnswers: number;
  speakingCorrectAnswers: number;
  streakDays: number;
  maxDailyPoints: number;
  dailyRank: number | null;
  weeklyRank: number | null;
  monthlyRank: number | null;
  sixMonthsRank: number | null;
  yearlyRank: number | null;
  allTimeRank: number | null;
  leaderboardParticipants: LeaderboardParticipantCounts;
  playerLevel: number;
  jetonEventsTotal: number;
  vocabularyKnown: number;
  gameWins: ReadonlyMap<string, number>;
};

function countGameWins(
  events: ReadonlyArray<{ reason: PointsEventReason; sourceKey: string }>,
): Map<string, number> {
  const wins = new Map<string, number>();
  for (const event of events) {
    if (event.reason !== "GAME_WIN") {
      continue;
    }
    const gameId = event.sourceKey.split(":")[2];
    if (gameId) {
      wins.set(gameId, (wins.get(gameId) ?? 0) + 1);
    }
  }
  return wins;
}

async function effectiveStreak(
  currentStreak: number,
  lastActivityAt: Date | null,
): Promise<number> {
  const today = getStartOfDayInTimeZone(new Date()).getTime();
  const lastDay = lastActivityAt
    ? getStartOfDayInTimeZone(lastActivityAt).getTime()
    : null;
  const yesterday = today - 24 * 60 * 60 * 1000;
  if (lastDay == null || (lastDay !== today && lastDay !== yesterday)) {
    return 0;
  }
  return currentStreak;
}

async function maxDailyPoints(userId: string): Promise<number> {
  const prisma = await getPrisma();
  const rows = await prisma.pointsEvent.findMany({
    where: { userId },
    select: { amount: true, createdAt: true },
  });
  const byDay = new Map<string, number>();
  for (const row of rows) {
    const dayStart = getStartOfDayForPoints(row.createdAt);
    const key = dayStart.toISOString();
    byDay.set(key, (byDay.get(key) ?? 0) + row.amount);
  }
  let max = 0;
  for (const total of byDay.values()) {
    if (total > max) max = total;
  }
  return max;
}

type RankingBoardStats = {
  rank: number | null;
  participantCount: number;
};

async function rankingBoardStatsForUser(
  userId: string,
  since?: Date,
): Promise<RankingBoardStats> {
  const prisma = await getPrisma();

  const grouped = await prisma.pointsEvent.groupBy({
    by: ["userId"],
    where: since ? { createdAt: { gte: since } } : undefined,
    _sum: { amount: true },
  });

  const scores = grouped
    .map((row) => ({
      userId: row.userId,
      score: row._sum.amount ?? 0,
    }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.userId.localeCompare(b.userId));

  const index = scores.findIndex((row) => row.userId === userId);
  return {
    participantCount: scores.length,
    rank: index < 0 ? null : index + 1,
  };
}

async function boardStatsForRankingPeriod(
  userId: string,
  period: RankingPeriodId,
): Promise<RankingBoardStats> {
  return rankingBoardStatsForUser(userId, periodPointsSince(period));
}

export async function loadAchievementMetrics(
  userId: string,
): Promise<AchievementMetricsSnapshot> {
  const prisma = await getPrisma();

  const [
    pointsEventsTotal,
    pointsEvents,
    totalPointsAgg,
    streakRow,
    jetonEventsTotal,
    vocabularyKnown,
    maxDaily,
    dailyBoard,
    weeklyBoard,
    monthlyBoard,
    sixMonthsBoard,
    yearlyBoard,
    allTimeBoard,
    threeMonthsBoard,
  ] = await Promise.all([
    prisma.pointsEvent.count({ where: { userId } }),
    prisma.pointsEvent.findMany({
      where: { userId },
      select: { reason: true, amount: true, sourceKey: true },
    }),
    prisma.pointsEvent.aggregate({
      where: { userId },
      _sum: { amount: true },
    }),
    prisma.streak.findUnique({
      where: { userId },
      select: { currentStreak: true, lastActivityAt: true },
    }),
    prisma.jetonEvent.count({
      where: { userId, NOT: { sourceKey: { startsWith: "hint:" } } },
    }),
    prisma.userVocabularyWord.count({
      where: { userId, status: "KNOWN" },
    }),
    maxDailyPoints(userId),
    boardStatsForRankingPeriod(userId, "today"),
    boardStatsForRankingPeriod(userId, "week"),
    boardStatsForRankingPeriod(userId, "month"),
    boardStatsForRankingPeriod(userId, "sixMonths"),
    boardStatsForRankingPeriod(userId, "year"),
    boardStatsForRankingPeriod(userId, "all"),
    boardStatsForRankingPeriod(userId, "threeMonths"),
  ]);

  const totalPoints = totalPointsAgg._sum.amount ?? 0;
  const streakDays = streakRow
    ? await effectiveStreak(streakRow.currentStreak, streakRow.lastActivityAt)
    : 0;

  const pointsEventRows = pointsEvents.map((row) => ({
    reason: row.reason as PointsEventReason,
    amount: row.amount,
    sourceKey: row.sourceKey,
  }));

  return {
    pointsEventsTotal,
    grammarCorrectAnswers: sumCorrectAnswersForReasons(
      pointsEventRows,
      GRAMMAR_CORRECT_ANSWER_REASONS,
    ),
    vocabularyCorrectAnswers: sumCorrectAnswersForReasons(
      pointsEventRows,
      VOCABULARY_CORRECT_ANSWER_REASONS,
    ),
    readingCorrectAnswers: sumCorrectAnswersForReasons(
      pointsEventRows,
      READING_CORRECT_ANSWER_REASONS,
    ),
    listeningCorrectAnswers: sumCorrectAnswersForReasons(
      pointsEventRows,
      LISTENING_CORRECT_ANSWER_REASONS,
    ),
    writingCorrectAnswers: sumCorrectAnswersForReasons(
      pointsEventRows,
      WRITING_CORRECT_ANSWER_REASONS,
    ),
    speakingCorrectAnswers: sumCorrectAnswersForReasons(
      pointsEventRows,
      SPEAKING_CORRECT_ANSWER_REASONS,
    ),
    streakDays,
    maxDailyPoints: maxDaily,
    dailyRank: dailyBoard.rank,
    weeklyRank: weeklyBoard.rank,
    monthlyRank: monthlyBoard.rank,
    sixMonthsRank: sixMonthsBoard.rank,
    yearlyRank: yearlyBoard.rank,
    allTimeRank: allTimeBoard.rank,
    leaderboardParticipants: {
      today: dailyBoard.participantCount,
      week: weeklyBoard.participantCount,
      month: monthlyBoard.participantCount,
      threeMonths: threeMonthsBoard.participantCount,
      sixMonths: sixMonthsBoard.participantCount,
      year: yearlyBoard.participantCount,
      all: allTimeBoard.participantCount,
    },
    playerLevel: playerLevelFromTotalXp(totalPoints),
    jetonEventsTotal,
    vocabularyKnown,
    gameWins: countGameWins(pointsEventRows),
  };
}
