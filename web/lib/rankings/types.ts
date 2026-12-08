import type { RankingPeriodId } from "@/lib/rankings/constants";

export type RankingListEntry = {
  rank: number;
  userId: string;
  displayName: string;
  level: number;
  totalXp: number;
  score: number;
};

export type RankingsMeSummary = {
  rank: number | null;
  score: number;
  displayName: string;
  level: number;
  totalXp: number;
  gapToPass: number | null;
  aheadDisplayName: string | null;
};

export type RankingsPayload = {
  period: RankingPeriodId;
  totalPlayers: number;
  entries: RankingListEntry[];
  me: RankingsMeSummary | null;
};
