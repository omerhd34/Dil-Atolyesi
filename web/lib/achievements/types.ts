import type { AchievementCategoryId } from "@/lib/achievements/constants";

export type AchievementMetricKind =
  | "points_events_total"
  | "grammar_correct_answers"
  | "vocabulary_correct_answers"
  | "reading_correct_answers"
  | "listening_correct_answers"
  | "writing_correct_answers"
  | "speaking_correct_answers"
  | "streak_days"
  | "max_daily_points"
  | "weekly_rank_position"
  | "daily_rank_first"
  | "weekly_rank_first"
  | "monthly_rank_first"
  | "six_months_rank_first"
  | "yearly_rank_first"
  | "all_time_rank_position"
  | "player_level"
  | "jeton_events_total"
  | "vocabulary_known"
  | "game_wins"
  | "placeholder";

export type AchievementMilestone = {
  target: number;
  rewardXp: number;
};

export type AchievementDefinition = {
  id: string;
  category: AchievementCategoryId;
  target: number;
  rewardXp: number;
  milestones?: readonly AchievementMilestone[];
  metric: AchievementMetricKind;
};

export type AchievementItemPayload = {
  id: string;
  category: AchievementCategoryId;
  target: number;
  progress: number;
  rewardXp: number;
  milestones?: AchievementMilestone[];
  completed: boolean;
  active: boolean;
};

export type AchievementsPayload = {
  items: AchievementItemPayload[];
  summary: {
    completed: number;
    total: number;
  };
};
