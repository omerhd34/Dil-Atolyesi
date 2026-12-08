import type { RankingPeriodId } from "@/lib/rankings/constants";

export const MIN_LEADERBOARD_PARTICIPANTS_FOR_COMPETITION = 10;

const COMPETITION_ACHIEVEMENT_PERIOD: Record<string, RankingPeriodId> = {
  leader: "all",
  champion_daily: "today",
  champion: "week",
  champion_monthly: "month",
  champion_six_months: "sixMonths",
  champion_yearly: "year",
};

export type LeaderboardParticipantCounts = Record<RankingPeriodId, number>;

export function rankingPeriodForCompetitionAchievement(
  achievementId: string,
): RankingPeriodId | null {
  return COMPETITION_ACHIEVEMENT_PERIOD[achievementId] ?? null;
}

export function isRankingGatedCompetitionAchievement(
  achievementId: string,
): boolean {
  return achievementId in COMPETITION_ACHIEVEMENT_PERIOD;
}

export function isCompetitionLeaderboardActive(
  achievementId: string,
  leaderboardParticipants: LeaderboardParticipantCounts,
): boolean {
  const period = rankingPeriodForCompetitionAchievement(achievementId);
  if (period == null) {
    return true;
  }
  return (
    leaderboardParticipants[period] >=
    MIN_LEADERBOARD_PARTICIPANTS_FOR_COMPETITION
  );
}
