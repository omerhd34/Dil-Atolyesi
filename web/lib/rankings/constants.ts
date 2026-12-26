export const RANKING_PERIOD_IDS = [
  "today",
  "week",
  "month",
  "threeMonths",
  "sixMonths",
  "year",
  "all",
] as const;

export type RankingPeriodId = (typeof RANKING_PERIOD_IDS)[number];

export const DEFAULT_RANKING_PERIOD: RankingPeriodId = "week";

export const RANKING_LIST_LIMIT = 50;

export const MIN_PLAYERS_FOR_LEADERBOARD_RANK = 2;
