import type { PointsEventReason } from "@/lib/points/reasons";

export const ACHIEVEMENT_METRIC_REASONS = [
  "GRAMMAR_CORRECT_ANSWER",
  "VOCABULARY_CORRECT_ANSWER",
  "READING_CORRECT_ANSWER",
  "LISTENING_CORRECT_ANSWER",
  "WRITING_CORRECT_ANSWER",
  "SPEAKING_CORRECT_ANSWER",
  "GAME_WIN",
] as const satisfies readonly PointsEventReason[];

export type AchievementMetricReason =
  (typeof ACHIEVEMENT_METRIC_REASONS)[number];

const METRIC_REASON_SET = new Set<PointsEventReason>(
  ACHIEVEMENT_METRIC_REASONS,
);

export function isAchievementMetricReason(
  reason: PointsEventReason,
): reason is AchievementMetricReason {
  return METRIC_REASON_SET.has(reason);
}
