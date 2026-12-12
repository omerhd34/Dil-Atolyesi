import {
  VOCABULARY_LEVEL_ORDER,
  type VocabularyLevel,
} from "@/data/vocabulary";

export function isVocabularyLevel(
  value: string | null | undefined,
): value is VocabularyLevel {
  if (!value) {
    return false;
  }
  return (VOCABULARY_LEVEL_ORDER as readonly string[]).includes(value);
}

export function parseVocabularyLevelParam(
  value: string | string[] | undefined,
): VocabularyLevel | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return isVocabularyLevel(raw) ? raw : null;
}

export function vocabularyLevelPath(level: VocabularyLevel): string {
  return `/vocabulary?level=${level}`;
}
