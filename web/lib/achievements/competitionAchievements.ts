import type {
  AchievementDefinition,
  AchievementMetricKind,
} from "@/lib/achievements/types";

const COMPETITION_CATEGORY = "competition" as const;

export const PERIOD_CHAMPION_REWARD_XP = 300;

type PeriodChampionSpec = {
  id: string;
  metric: AchievementMetricKind;
};

const PERIOD_CHAMPION_SPECS = [
  { id: "champion_daily", metric: "daily_rank_first" },
  { id: "champion", metric: "weekly_rank_first" },
  { id: "champion_monthly", metric: "monthly_rank_first" },
  { id: "champion_six_months", metric: "six_months_rank_first" },
  { id: "champion_yearly", metric: "yearly_rank_first" },
] as const satisfies readonly PeriodChampionSpec[];

export function periodChampionAchievementDefinitions(): AchievementDefinition[] {
  return PERIOD_CHAMPION_SPECS.map((spec) => ({
    id: spec.id,
    category: COMPETITION_CATEGORY,
    target: 1,
    rewardXp: PERIOD_CHAMPION_REWARD_XP,
    metric: spec.metric,
  }));
}
