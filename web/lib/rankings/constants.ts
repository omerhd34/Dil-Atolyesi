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

export const RANKING_LIST_LIMIT = 50;
