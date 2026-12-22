import {
  VOCABULARY_LEVEL_ORDER,
  getVocabularyCategoriesByLevel,
  vocabularyCategories,
  type VocabularyCategory,
  type VocabularyLevel,
  type VocabularyWordClass,
} from "@/data/vocabulary";
import { UNLOCK_ALL_CONTENT } from "@/lib/contentLocks";
import { isLevelWithinPlacement } from "@/lib/placementStorage";
import { vocabularySectionPercent } from "@/lib/vocabularySectionProgress";

export const ACTIVE_VOCABULARY_WINDOW = 3;

function findVocabularyCategory(
  categoryId: string,
): VocabularyCategory | undefined {
  return vocabularyCategories.find((item) => item.id === categoryId);
}

export function getVocabularyCategoryLevel(
  categoryId: string,
): VocabularyLevel | null {
  return findVocabularyCategory(categoryId)?.level ?? null;
}

export function getVocabularyCategoryWordClass(
  categoryId: string,
): VocabularyWordClass | null {
  return findVocabularyCategory(categoryId)?.wordClass ?? null;
}

export function getVocabularyCategoriesForLevel(
  level: VocabularyLevel,
  wordClass?: VocabularyWordClass,
): VocabularyCategory[] {
  return getVocabularyCategoriesByLevel(level, wordClass);
}

function getVocabularyCategorySiblings(
  categoryId: string,
): VocabularyCategory[] {
  const category = findVocabularyCategory(categoryId);
  if (!category?.level) {
    return [];
  }
  return getVocabularyCategoriesForLevel(category.level, category.wordClass);
}

export function getVocabularyCategoryIndexInLevel(categoryId: string): number {
  return getVocabularyCategorySiblings(categoryId).findIndex(
    (category) => category.id === categoryId,
  );
}

export function getNextVocabularyCategory(
  categoryId: string,
): VocabularyCategory | null {
  const categories = getVocabularyCategorySiblings(categoryId);
  const index = categories.findIndex((category) => category.id === categoryId);
  if (index < 0 || index >= categories.length - 1) {
    return null;
  }
  return categories[index + 1];
}

export function getVocabularyCategoryDisplayIndex(categoryId: string): number {
  return getVocabularyCategoryIndexInLevel(categoryId) + 1;
}

export function isVocabularyCategoryComplete(
  category: VocabularyCategory,
  knownWordIds: ReadonlySet<string>,
): boolean {
  if (category.words.length === 0) {
    return true;
  }
  return category.words.every((word) => knownWordIds.has(word.id));
}

export function countCompletedVocabularyCategoriesInLevel(
  level: VocabularyLevel,
  knownWordIds: ReadonlySet<string>,
  wordClass?: VocabularyWordClass,
): number {
  return getVocabularyCategoriesForLevel(level, wordClass).reduce(
    (count, category) =>
      isVocabularyCategoryComplete(category, knownWordIds) ? count + 1 : count,
    0,
  );
}

export type VocabularyProgressStats = {
  wordCount: number;
  knownCount: number;
  sectionCount: number;
  percent: number;
};

function computeVocabularyStats(
  categories: VocabularyCategory[],
  knownWordIds: ReadonlySet<string>,
): VocabularyProgressStats {
  let wordCount = 0;
  let knownCount = 0;

  for (const category of categories) {
    for (const word of category.words) {
      wordCount += 1;
      if (knownWordIds.has(word.id)) {
        knownCount += 1;
      }
    }
  }

  const percent =
    wordCount === 0 ? 0 : Math.round((knownCount / wordCount) * 100);

  return {
    wordCount,
    knownCount,
    sectionCount: categories.length,
    percent,
  };
}

export function getVocabularyLevelStats(
  level: VocabularyLevel,
  knownWordIds: ReadonlySet<string>,
  wordClass?: VocabularyWordClass,
): VocabularyProgressStats {
  return computeVocabularyStats(
    getVocabularyCategoriesForLevel(level, wordClass),
    knownWordIds,
  );
}

export function getVocabularyWordClassStats(
  wordClass: VocabularyWordClass,
  knownWordIds: ReadonlySet<string>,
): VocabularyProgressStats & { levelCount: number } {
  const categories = vocabularyCategories.filter(
    (category) => category.wordClass === wordClass,
  );
  const levels = new Set(categories.map((category) => category.level));
  return {
    ...computeVocabularyStats(categories, knownWordIds),
    levelCount: levels.size,
  };
}

export function isVocabularyLevelComplete(
  level: VocabularyLevel,
  knownWordIds: ReadonlySet<string>,
  wordClass?: VocabularyWordClass,
): boolean {
  const categories = getVocabularyCategoriesForLevel(level, wordClass);
  if (categories.length === 0) {
    return Boolean(wordClass);
  }
  return categories.every((category) =>
    isVocabularyCategoryComplete(category, knownWordIds),
  );
}

export function getPreviousVocabularyLevel(
  level: VocabularyLevel,
): VocabularyLevel | null {
  const index = VOCABULARY_LEVEL_ORDER.indexOf(level);
  if (index <= 0) {
    return null;
  }
  return VOCABULARY_LEVEL_ORDER[index - 1] ?? null;
}

export function getRequiredVocabularyLevelToUnlock(
  level: VocabularyLevel,
): VocabularyLevel | null {
  return getPreviousVocabularyLevel(level);
}

export function canAccessVocabularyLevel(
  level: VocabularyLevel,
  knownWordIds: ReadonlySet<string>,
  wordClass?: VocabularyWordClass,
): boolean {
  if (UNLOCK_ALL_CONTENT || isLevelWithinPlacement(level)) {
    return true;
  }
  const previous = getPreviousVocabularyLevel(level);
  if (!previous) {
    return true;
  }
  return isVocabularyLevelComplete(previous, knownWordIds, wordClass);
}

export function canAccessVocabularyCategoryLevel(
  categoryId: string,
  knownWordIds: ReadonlySet<string>,
): boolean {
  const category = findVocabularyCategory(categoryId);
  if (!category?.level) {
    return false;
  }
  return canAccessVocabularyLevel(
    category.level,
    knownWordIds,
    category.wordClass,
  );
}

export function getUnlockedVocabularyCategoryCountInLevel(
  level: VocabularyLevel,
  knownWordIds: ReadonlySet<string>,
  wordClass?: VocabularyWordClass,
): number {
  if (!canAccessVocabularyLevel(level, knownWordIds, wordClass)) {
    return 0;
  }

  const categories = getVocabularyCategoriesForLevel(level, wordClass);
  const completed = categories.filter(
    (category) =>
      isVocabularyCategoryComplete(category, knownWordIds) ||
      vocabularySectionPercent(category, knownWordIds) >= 100,
  ).length;
  return Math.min(categories.length, ACTIVE_VOCABULARY_WINDOW + completed);
}

export function canAccessVocabularyCategory(
  categoryId: string,
  knownWordIds: ReadonlySet<string>,
): boolean {
  const category = findVocabularyCategory(categoryId);
  if (!category?.level) {
    return false;
  }

  if (!canAccessVocabularyCategoryLevel(categoryId, knownWordIds)) {
    return false;
  }

  if (UNLOCK_ALL_CONTENT) {
    return true;
  }

  const index = getVocabularyCategoryIndexInLevel(categoryId);
  if (index < 0) {
    return false;
  }

  return (
    index <
    getUnlockedVocabularyCategoryCountInLevel(
      category.level,
      knownWordIds,
      category.wordClass,
    )
  );
}

export function canAccessVocabularyLevelByProgress(
  level: VocabularyLevel,
  knownWordIds: ReadonlySet<string>,
  wordClass?: VocabularyWordClass,
): boolean {
  if (isLevelWithinPlacement(level)) {
    return true;
  }
  const previous = getPreviousVocabularyLevel(level);
  if (!previous) {
    return true;
  }
  return isVocabularyLevelComplete(previous, knownWordIds, wordClass);
}

export function canAccessVocabularyCategoryByProgress(
  categoryId: string,
  knownWordIds: ReadonlySet<string>,
): boolean {
  const category = findVocabularyCategory(categoryId);
  if (!category?.level) {
    return false;
  }
  if (
    !canAccessVocabularyLevelByProgress(
      category.level,
      knownWordIds,
      category.wordClass,
    )
  ) {
    return false;
  }
  const categories = getVocabularyCategoriesForLevel(
    category.level,
    category.wordClass,
  );
  const index = categories.findIndex((item) => item.id === categoryId);
  if (index < 0) {
    return false;
  }
  const completed = categories.filter(
    (item) =>
      isVocabularyCategoryComplete(item, knownWordIds) ||
      vocabularySectionPercent(item, knownWordIds) >= 100,
  ).length;
  return (
    index < Math.min(categories.length, ACTIVE_VOCABULARY_WINDOW + completed)
  );
}
