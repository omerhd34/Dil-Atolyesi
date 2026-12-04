import type { PointsEventReason } from "@/lib/points/reasons";

export const XP_PER_CORRECT_ANSWER = 5;
export const XP_PER_MATCHING_EXERCISE = 15;
export const VOCABULARY_LEARN_XP = 10;
export const VOCABULARY_WORDS_TIME_XP = 15;
export const GRAMMAR_LESSON_TIME_XP = 25;
export const GRAMMAR_LEVEL_EXAM_XP = 100;

const MATCHING_XP_REASONS: ReadonlySet<PointsEventReason> = new Set([
  "GRAMMAR_EXERCISE",
  "VOCABULARY_CATEGORY_EXERCISE",
]);

const PER_CORRECT_ANSWER_REASONS: ReadonlySet<PointsEventReason> = new Set([
  "GRAMMAR_EXERCISE",
  "VOCABULARY_CATEGORY_EXERCISE",
  "GRAMMAR_TOPIC_EXAM",
  "READING_PRACTICE",
  "READING_EXAM",
  "LISTENING_PRACTICE",
  "WRITING_PRACTICE",
  "SPEAKING_PRACTICE",
  "VOCABULARY_QUIZ_ANSWER",
]);

export function usesXpPerCorrectAnswer(reason: PointsEventReason): boolean {
  return PER_CORRECT_ANSWER_REASONS.has(reason);
}

export function xpPerCorrectUnit(
  reason: PointsEventReason,
  exerciseType?: string,
): number {
  if (exerciseType === "matching" && MATCHING_XP_REASONS.has(reason)) {
    return XP_PER_MATCHING_EXERCISE;
  }
  if (usesXpPerCorrectAnswer(reason)) {
    return XP_PER_CORRECT_ANSWER;
  }
  return 0;
}

export function resolvePointsAmount(
  reason: PointsEventReason,
  correctCount?: number,
  exerciseType?: string,
): number {
  if (reason === "VOCABULARY_LEARN") {
    return VOCABULARY_LEARN_XP;
  }
  if (reason === "VOCABULARY_WORDS_TIME") {
    return VOCABULARY_WORDS_TIME_XP;
  }
  if (reason === "GRAMMAR_LESSON_TIME") {
    return GRAMMAR_LESSON_TIME_XP;
  }
  if (reason === "GRAMMAR_LEVEL_EXAM") {
    return GRAMMAR_LEVEL_EXAM_XP;
  }
  if (usesXpPerCorrectAnswer(reason)) {
    const count =
      correctCount === undefined || !Number.isFinite(correctCount)
        ? 0
        : Math.max(0, Math.floor(correctCount));
    return count * xpPerCorrectUnit(reason, exerciseType);
  }
  return 0;
}
