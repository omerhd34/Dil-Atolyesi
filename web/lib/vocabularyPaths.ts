import {
  VOCABULARY_LEVEL_ORDER,
  VOCABULARY_WORD_CLASS_ORDER,
  getVocabularyCategoryById,
  type VocabularyLevel,
  type VocabularyWordClass,
} from "@/data/vocabulary";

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
  return isVocabularyLevel(raw) ? raw : null;
}

export function parseVocabularyWordClassParam(
  value: string | string[] | undefined,
): VocabularyWordClass | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return isVocabularyWordClass(raw) ? raw : null;
}

export function vocabularyWordClassPath(wordClass: VocabularyWordClass): string {
  return `/vocabulary?class=${wordClass}`;
}

export function vocabularyLevelPath(
  level: VocabularyLevel,
  wordClass?: VocabularyWordClass | null,
): string {
  if (!wordClass) {
    return `/vocabulary?level=${level}`;
  }
  return `/vocabulary?class=${wordClass}&level=${level}`;
}

export function vocabularyCategoryParentPath(categoryId: string): string {
  const category = getVocabularyCategoryById(categoryId);
  if (!category?.level) {
    return "/vocabulary";
  }
  return vocabularyLevelPath(category.level, category.wordClass);
}
