import type { ExerciseType } from "@/data/grammar/types";
import type { PointsEventReason } from "@/lib/points/reasons";

/** Kelime sınavı bitip kelime öğrenilince */
export const STUDY_LESSON_XP = 15;
export const VOCABULARY_LEARN_XP = STUDY_LESSON_XP;

/* Ders / bölüm süresinin XP'si her yerde aynıdır. */
export const STUDY_TIME_XP = 30;

export const GRAMMAR_LESSON_TIME_MINUTES = 10;
export const GRAMMAR_LESSON_TIME_XP = STUDY_TIME_XP;
export const READING_LESSON_TIME_MINUTES = 10;
export const READING_LESSON_TIME_XP = STUDY_TIME_XP;
export const LISTENING_LESSON_TIME_MINUTES = 10;
export const LISTENING_LESSON_TIME_XP = STUDY_TIME_XP;
export const WRITING_LESSON_TIME_MINUTES = 10;
export const WRITING_LESSON_TIME_XP = STUDY_TIME_XP;
export const SPEAKING_LESSON_TIME_XP = STUDY_TIME_XP;

/** Kelime sekmesinde `viewMinutes` yoksa kullanılacak süre ve XP */
export const VOCABULARY_WORDS_TIME_MINUTES = 10;
export const VOCABULARY_WORDS_TIME_XP = STUDY_TIME_XP;

export function resolveStudyMinutes(
  viewMinutes: number | undefined,
  fallbackMinutes: number,
): number {
  if (viewMinutes !== undefined && viewMinutes > 0) {
    return viewMinutes;
  }
  return fallbackMinutes;
}

/** Words süresi + egzersiz türü / set tamamlama */
export const EXERCISE_SET_COMPLETE_XP = 20;

export const GRAMMAR_EXERCISE_XP_BY_TYPE = {
  multiple_choice: 20,
  true_false: 20,
  fill_blank: 25,
  matching: 30,
  listening: 35,
  crossword: 40,
  mixed: EXERCISE_SET_COMPLETE_XP,
} as const satisfies Record<ExerciseType, number>;

export const READING_PRACTICE_COMPLETE_XP = 50;
export const LISTENING_PRACTICE_COMPLETE_XP = 50;
export const WRITING_PRACTICE_COMPLETE_XP = 50;
export const SPEAKING_PRACTICE_MINUTES = 2;
export const SPEAKING_PRACTICE_COMPLETE_XP = 30;
export const VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP = 30;

export const VOCABULARY_EXERCISE_XP_BY_TYPE = {
  multiple_choice: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  true_false: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  fill_blank: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  matching: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  listening: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  crossword: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  mixed: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
} as const satisfies Record<ExerciseType, number>;

/** Test / kelime sınavı döngüsü tamamlama */
export const TEST_COMPLETE_XP = 30;
export const VOCABULARY_TEST_COMPLETE_XP = TEST_COMPLETE_XP;

/** Konu (topic) testini tamamlama */
export const TOPIC_EXAM_COMPLETE_XP = 50;
export const GRAMMAR_TOPIC_EXAM_COMPLETE_XP = TOPIC_EXAM_COMPLETE_XP;

/** Grammar Seviye sınavı tamamlama */
export const GRAMMAR_LEVEL_EXAM_XP = 100;

/** Konu veya bölümün tamamlanması */
export const SECTION_COMPLETE_XP = 100;

/** Reading bölüm sınavı tamamlama */
export const READING_EXAM_COMPLETE_XP = 40;

export const GAME_COMPLETE_XP = EXERCISE_SET_COMPLETE_XP;

const COMPLETION_XP_BY_REASON: Partial<Record<PointsEventReason, number>> = {
  VOCABULARY_TEST_COMPLETE: VOCABULARY_TEST_COMPLETE_XP,
  VOCABULARY_CATEGORY_EXERCISE: VOCABULARY_CATEGORY_EXERCISE_COMPLETE_XP,
  GRAMMAR_TOPIC_EXAM: GRAMMAR_TOPIC_EXAM_COMPLETE_XP,
  READING_LESSON_TIME: READING_LESSON_TIME_XP,
  READING_PRACTICE: READING_PRACTICE_COMPLETE_XP,
  READING_EXAM: READING_EXAM_COMPLETE_XP,
  LISTENING_LESSON_TIME: LISTENING_LESSON_TIME_XP,
  LISTENING_PRACTICE: LISTENING_PRACTICE_COMPLETE_XP,
  WRITING_LESSON_TIME: WRITING_LESSON_TIME_XP,
  WRITING_PRACTICE: WRITING_PRACTICE_COMPLETE_XP,
  SPEAKING_LESSON_TIME: SPEAKING_LESSON_TIME_XP,
  SPEAKING_PRACTICE: SPEAKING_PRACTICE_COMPLETE_XP,
  GAME_COMPLETE: GAME_COMPLETE_XP,
};

export function minutesToMs(minutes: number): number {
  return Math.round(minutes * 60_000);
}

export function grammarExerciseCompleteXp(
  exerciseType: string | undefined,
): number {
  if (
    exerciseType !== undefined &&
    Object.hasOwn(GRAMMAR_EXERCISE_XP_BY_TYPE, exerciseType)
  ) {
    return GRAMMAR_EXERCISE_XP_BY_TYPE[
      exerciseType as keyof typeof GRAMMAR_EXERCISE_XP_BY_TYPE
    ];
  }
  return EXERCISE_SET_COMPLETE_XP;
}

export function resolvePointsAmount(
  reason: PointsEventReason,
  _correctCount?: number,
  exerciseType?: string,
): number {
  if (reason === "GRAMMAR_EXERCISE") {
    return grammarExerciseCompleteXp(exerciseType);
  }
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
  if (reason === "SECTION_STUDY_COMPLETE") {
    return SECTION_COMPLETE_XP;
  }
  const completionXp = COMPLETION_XP_BY_REASON[reason];
  if (completionXp !== undefined) {
    return completionXp;
  }
  return 0;
}
