import type { VocabularyCategory } from "@/data/vocabulary";
import { computeExerciseTypeProgress } from "@/lib/exerciseTypeProgress";
import { countVocabularyActivities } from "@/lib/vocabularyActivity";
import { readVocabularyActivityIds } from "@/lib/vocabularyActivityStorage";
import { getCompletedVocabularyExerciseTypes } from "@/lib/vocabularyExerciseProgressStorage";
import { generateVocabularyExercises } from "@/lib/vocabulary/generateExercises";
import { isVocabularyWordsTimeEarned } from "@/lib/vocabularyWordsTimeStorage";

export const VOCABULARY_WORD_SHARE = 40;
export const VOCABULARY_EXERCISES_TOTAL_SHARE = 60;

export function vocabularyExerciseProgressKey(categoryId: string): string {
  return `vocabulary:${categoryId}`;
}

const VOCABULARY_PROGRESS_PREFIX = "vocabulary:";

export function parseVocabularyCategoryIdFromProgressKey(
  progressKey: string,
): string | null {
  if (!progressKey.startsWith(VOCABULARY_PROGRESS_PREFIX)) {
    return null;
  }
  const categoryId = progressKey.slice(VOCABULARY_PROGRESS_PREFIX.length);
  return categoryId.length > 0 ? categoryId : null;
}

export function vocabularySectionPercent(
  category: VocabularyCategory,
  knownWordIds: ReadonlySet<string>,
): number {
  let wordRatio = 1;
  if (!isVocabularyWordsTimeEarned(category.id)) {
    const done = readVocabularyActivityIds(category.id);
    const activities = countVocabularyActivities(category, done, knownWordIds);
    wordRatio =
      activities.total === 0 ? 0 : activities.completed / activities.total;
  }
  const wordShare = wordRatio * VOCABULARY_WORD_SHARE;

  const exercises = generateVocabularyExercises(category.words, category.id);
  const types = [...new Set(exercises.map((item) => item.type))];
  const typeProgress = computeExerciseTypeProgress({
    progressKey: vocabularyExerciseProgressKey(category.id),
    exercises,
    completedTypes: getCompletedVocabularyExerciseTypes(category.id),
  });
  const perTypeShare =
    types.length === 0 ? 0 : VOCABULARY_EXERCISES_TOTAL_SHARE / types.length;
  const exerciseShare = types.reduce((sum, type) => {
    const percent = Math.min(100, Math.max(0, typeProgress[type] ?? 0));
    return sum + (percent / 100) * perTypeShare;
  }, 0);

  return Math.min(100, Math.round(wordShare + exerciseShare));
}
