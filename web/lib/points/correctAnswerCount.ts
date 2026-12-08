import type { PointsEventReason } from "@/lib/points/reasons";
import { isAchievementMetricReason } from "@/lib/points/achievementMetricReasons";
import { metricCorrectCountFromSourceKey } from "@/lib/points/completionSourceKey";

export const GRAMMAR_CORRECT_ANSWER_REASONS = [
  "GRAMMAR_CORRECT_ANSWER",
] as const satisfies readonly PointsEventReason[];

export const VOCABULARY_CORRECT_ANSWER_REASONS = [
  "VOCABULARY_CORRECT_ANSWER",
] as const satisfies readonly PointsEventReason[];

export const READING_CORRECT_ANSWER_REASONS = [
  "READING_CORRECT_ANSWER",
] as const satisfies readonly PointsEventReason[];

export const LISTENING_CORRECT_ANSWER_REASONS = [
  "LISTENING_CORRECT_ANSWER",
] as const satisfies readonly PointsEventReason[];

export const WRITING_CORRECT_ANSWER_REASONS = [
  "WRITING_CORRECT_ANSWER",
] as const satisfies readonly PointsEventReason[];

export const SPEAKING_CORRECT_ANSWER_REASONS = [
  "SPEAKING_CORRECT_ANSWER",
] as const satisfies readonly PointsEventReason[];

function legacyCorrectAnswersFromAmount(
  reason: PointsEventReason,
  amount: number,
  sourceKey: string,
): number {
  if (reason === "VOCABULARY_QUIZ_ANSWER" && amount > 0) {
    return amount;
  }
  if (
    reason === "GRAMMAR_EXERCISE" ||
    reason === "VOCABULARY_CATEGORY_EXERCISE" ||
    reason === "GRAMMAR_TOPIC_EXAM" ||
    reason === "READING_PRACTICE" ||
    reason === "READING_EXAM" ||
    reason === "LISTENING_PRACTICE" ||
    reason === "WRITING_PRACTICE" ||
    reason === "SPEAKING_PRACTICE" ||
    reason === "VOCABULARY_QUIZ_COMPLETE"
  ) {
    const metric = metricCorrectCountFromSourceKey(sourceKey);
    if (metric !== null) {
      return metric;
    }
    const parts = sourceKey.split(":");
    if (
      (reason === "GRAMMAR_EXERCISE" ||
        reason === "VOCABULARY_CATEGORY_EXERCISE") &&
      parts.length >= 5
    ) {
      return amount;
    }
  }
  return 0;
}

export function correctAnswersFromPointsEvent(
  reason: PointsEventReason,
  amount: number,
  sourceKey: string,
): number {
  if (isAchievementMetricReason(reason)) {
    return 1;
  }
  return legacyCorrectAnswersFromAmount(reason, amount, sourceKey);
}

export function sumCorrectAnswersForReasons(
  events: ReadonlyArray<{
    reason: PointsEventReason;
    amount: number;
    sourceKey: string;
  }>,
  reasons: readonly PointsEventReason[],
): number {
  const reasonSet = new Set<PointsEventReason>(reasons);
  let total = 0;
  for (const event of events) {
    if (!reasonSet.has(event.reason)) {
      continue;
    }
    total += correctAnswersFromPointsEvent(
      event.reason,
      event.amount,
      event.sourceKey,
    );
  }
  return total;
}
