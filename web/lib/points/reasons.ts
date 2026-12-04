export const POINTS_EVENT_REASONS = [
  "VOCABULARY_LEARN",
  "VOCABULARY_WORDS_TIME",
  "VOCABULARY_QUIZ_ANSWER",
  "VOCABULARY_QUIZ_COMPLETE",
  "VOCABULARY_CATEGORY_EXERCISE",
  "GRAMMAR_LESSON_TIME",
  "GRAMMAR_EXERCISE",
  "GRAMMAR_TOPIC_EXAM",
  "GRAMMAR_LEVEL_EXAM",
  "READING_PRACTICE",
  "READING_EXAM",
  "LISTENING_PRACTICE",
  "WRITING_PRACTICE",
  "SPEAKING_PRACTICE",
] as const;

export type PointsEventReason = (typeof POINTS_EVENT_REASONS)[number];

export const POINTS_REASONS_EXCLUDED_FROM_STREAK: readonly PointsEventReason[] =
  [];

export function isPointsReasonEligibleForStreak(
  reason: PointsEventReason,
): boolean {
  return !POINTS_REASONS_EXCLUDED_FROM_STREAK.includes(reason);
}
