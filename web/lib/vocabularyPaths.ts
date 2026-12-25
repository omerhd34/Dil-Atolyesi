import {
  VOCABULARY_LEVEL_ORDER,
  VOCABULARY_WORD_CLASS_ORDER,
  getVocabularyCategoriesByLevel,
  getVocabularyCategoryById,
  type VocabularyCategory,
  type VocabularyLevel,
  type VocabularyWordClass,
} from "@/data/vocabulary";

export const VOCABULARY_BASE_PATH = "/vocabulary";
export const VOCABULARY_EXERCISES_SEGMENT = "exercises";

export function isVocabularyLevel(
  value: string | null | undefined,
): value is VocabularyLevel {
  if (!value) {
    return false;
  }
  return (VOCABULARY_LEVEL_ORDER as readonly string[]).includes(value);
}

export function isVocabularyWordClass(
  value: string | null | undefined,
): value is VocabularyWordClass {
  if (!value) {
    return false;
  }
  return (VOCABULARY_WORD_CLASS_ORDER as readonly string[]).includes(value);
}

export function parseVocabularyLevelParam(
  value: string | string[] | undefined,
): VocabularyLevel | null {
  const raw = Array.isArray(value) ? value[0] : value;
  const normalized = raw?.toUpperCase();
  return isVocabularyLevel(normalized) ? normalized : null;
}

export function parseVocabularyWordClassParam(
  value: string | string[] | undefined,
): VocabularyWordClass | null {
  const raw = Array.isArray(value) ? value[0] : value;
  const normalized = raw?.toLowerCase();
  return isVocabularyWordClass(normalized) ? normalized : null;
}

export function parseVocabularyGroupParam(
  value: string | string[] | undefined,
): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^\d+$/.test(raw)) {
    return null;
  }
  const parsed = Number(raw);
  return parsed > 0 ? parsed : null;
}

export function vocabularySectionSlug(category: VocabularyCategory): string {
  const source = category.titleEn ?? category.title;
  return source
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "");
}

export function getOnlyVocabularyCategory(
  level: VocabularyLevel,
  wordClass: VocabularyWordClass,
): VocabularyCategory | null {
  const categories = getVocabularyCategoriesByLevel(level, wordClass);
  return categories.length === 1 ? categories[0] : null;
}

export function isOnlyVocabularyCategory(categoryId: string): boolean {
  const category = getVocabularyCategoryById(categoryId);
  return Boolean(
    category?.level &&
    category.wordClass &&
    getOnlyVocabularyCategory(category.level, category.wordClass),
  );
}

export function vocabularyLevelPath(
  level: VocabularyLevel,
  wordClass?: VocabularyWordClass | null,
): string {
  const levelPath = `${VOCABULARY_BASE_PATH}/${level}`;
  if (!wordClass) {
    return levelPath;
  }
  const only = getOnlyVocabularyCategory(level, wordClass);
  return only
    ? `${levelPath}/${wordClass}/${vocabularySectionSlug(only)}`
    : `${levelPath}/${wordClass}`;
}

function categoryBasePath(category: VocabularyCategory): string | null {
  if (!category.level || !category.wordClass) {
    return null;
  }
  return `${VOCABULARY_BASE_PATH}/${category.level}/${category.wordClass}/${vocabularySectionSlug(category)}`;
}

export function vocabularyCategoryPath(categoryId: string): string {
  const category = getVocabularyCategoryById(categoryId);
  return (category && categoryBasePath(category)) ?? VOCABULARY_BASE_PATH;
}

export function vocabularyGroupPath(
  categoryId: string,
  groupNumber: number,
): string {
  return `${vocabularyCategoryPath(categoryId)}/${groupNumber}`;
}

export function vocabularyGroupExercisesPath(
  categoryId: string,
  groupNumber: number,
): string {
  return `${vocabularyGroupPath(categoryId, groupNumber)}/${VOCABULARY_EXERCISES_SEGMENT}`;
}

export function vocabularyCategoryParentPath(categoryId: string): string {
  const category = getVocabularyCategoryById(categoryId);
  if (!category?.level) {
    return VOCABULARY_BASE_PATH;
  }
  return vocabularyLevelPath(
    category.level,
    isOnlyVocabularyCategory(categoryId) ? null : category.wordClass,
  );
}

export function findVocabularyCategoryBySlug(
  wordClass: VocabularyWordClass,
  level: VocabularyLevel,
  slug: string,
): VocabularyCategory | undefined {
  const target = slug.toLowerCase();
  return getVocabularyCategoriesByLevel(level, wordClass).find(
    (category) => vocabularySectionSlug(category).toLowerCase() === target,
  );
}

export function legacyVocabularyCategoryPath(
  categoryId: string,
  search: { group?: string | string[]; tab?: string | string[] },
): string | null {
  const category = getVocabularyCategoryById(categoryId);
  if (!category || !categoryBasePath(category)) {
    return null;
  }
  const group = parseVocabularyGroupParam(search.group);
  const tab = Array.isArray(search.tab) ? search.tab[0] : search.tab;
  if (!group) {
    return vocabularyCategoryPath(categoryId);
  }
  return tab === "exercises"
    ? vocabularyGroupExercisesPath(categoryId, group)
    : vocabularyGroupPath(categoryId, group);
}
