import type { VocabularyCategory, VocabularyWord } from "@/data/vocabulary";
import { routing, type AppLocale } from "@/i18n/routing";
import type { TopicExercise } from "@/data/grammar/types";
import { computeExerciseTypeProgress } from "@/lib/exerciseTypeProgress";
import { countVocabularyActivities } from "@/lib/vocabularyActivity";
import { readVocabularyActivityIds } from "@/lib/vocabularyActivityStorage";
import { getCompletedVocabularyExerciseTypes } from "@/lib/vocabularyExerciseProgressStorage";
import { generateVocabularyExercises } from "@/lib/vocabulary/generateExercises";
import { isVocabularyWordsTimeEarned } from "@/lib/vocabularyWordsTimeStorage";
import { groupVocabularyWords } from "@/lib/vocabulary/wordGroups";

export const VOCABULARY_WORD_SHARE = 40;
export const VOCABULARY_EXERCISES_TOTAL_SHARE = 60;

export function vocabularyExerciseProgressKey(categoryId: string): string {
  return `vocabulary:${categoryId}`;
}

export function vocabularyGroupExerciseScopeId(
  categoryId: string,
  groupNumber: number,
): string {
  return `${categoryId}:g${groupNumber}`;
}

export function vocabularyGroupExerciseWords(
  groupWords: VocabularyWord[],
  knownWordIds: ReadonlySet<string>,
): VocabularyWord[] {
  return groupWords.filter((word) => !knownWordIds.has(word.id));
}

export function generateVocabularyGroupExercises(
  groupWords: VocabularyWord[],
  scopeId: string,
  knownWordIds: ReadonlySet<string>,
  locale: AppLocale = routing.defaultLocale,
): TopicExercise[] {
  return generateVocabularyExercises(
    vocabularyGroupExerciseWords(groupWords, knownWordIds),
    scopeId,
    groupWords,
    locale,
  );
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

  const groups = groupVocabularyWords(category.words, category.priority);
  const groupRatios = groups.map((group) => {
    const scopeId = vocabularyGroupExerciseScopeId(category.id, group.number);
    if (vocabularyGroupExerciseWords(group.words, knownWordIds).length === 0) {
      return 1;
    }
    const exercises = generateVocabularyGroupExercises(
      group.words,
      scopeId,
      knownWordIds,
    );
    const types = [...new Set(exercises.map((item) => item.type))];
    if (types.length === 0) {
      return 0;
    }
    const typeProgress = computeExerciseTypeProgress({
      progressKey: vocabularyExerciseProgressKey(scopeId),
      exercises,
      completedTypes: getCompletedVocabularyExerciseTypes(scopeId),
    });
    const total = types.reduce(
      (sum, type) => sum + Math.min(100, Math.max(0, typeProgress[type] ?? 0)),
      0,
    );
    return total / (types.length * 100);
  });
  const exerciseRatio =
    groupRatios.length === 0
      ? 0
      : groupRatios.reduce((sum, ratio) => sum + ratio, 0) / groupRatios.length;
  const exerciseShare = exerciseRatio * VOCABULARY_EXERCISES_TOTAL_SHARE;

  return Math.min(100, Math.round(wordShare + exerciseShare));
}
