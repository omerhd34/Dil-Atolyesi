import { vocabularyCategory1 } from "./a1/1";
import { vocabularyCategory2 } from "./a1/2";
import { vocabularyCategory3 } from "./a1/3";
import { vocabularyCategory1 as a2Category1 } from "./a2/1";
import { vocabularyCategory2 as a2Category2 } from "./a2/2";
import { vocabularyCategory3 as a2Category3 } from "./a2/3";
import { vocabularyCategory1 as b1Category1 } from "./b1/1";
import { vocabularyCategory2 as b1Category2 } from "./b1/2";
import { vocabularyCategory3 as b1Category3 } from "./b1/3";
import { vocabularyCategory1 as b2Category1 } from "./b2/1";
import { vocabularyCategory2 as b2Category2 } from "./b2/2";
import { vocabularyCategory3 as b2Category3 } from "./b2/3";
import { vocabularyCategory1 as c1Category1 } from "./c1/1";
import { vocabularyCategory2 as c1Category2 } from "./c1/2";
import { vocabularyCategory1 as c2Category1 } from "./c2/1";
import { getVocabularyTitleEn } from "@/data/vocabulary/titlesEn";
import type {
  VocabularyCategory,
  VocabularyLevel,
  VocabularyWordClass,
} from "@/data/vocabulary/types";

export type {
  VocabularyCategory,
  VocabularyExample,
  VocabularyLevel,
  VocabularyMeaning,
  VocabularySimilarWord,
  VocabularyVerbType,
  VocabularyWord,
  VocabularyWordClass,
} from "@/data/vocabulary/types";

export const VOCABULARY_LEVEL_ORDER: VocabularyLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const VOCABULARY_WORD_CLASS_ORDER: VocabularyWordClass[] = [
  "verbs",
  "nouns",
  "adjectives",
  "adverbs",
  "pronouns",
  "prepositions",
  "conjunctions",
  "determiners",
  "exclamations",
  "numbers",
  "phrases",
];

function withLevel(
  category: VocabularyCategory,
  level: VocabularyLevel,
  options?: { prefixIds?: boolean },
): VocabularyCategory {
  const titleEn =
    category.titleEn ??
    getVocabularyTitleEn(level, category.id) ??
    category.title;

  if (!options?.prefixIds) {
    return { ...category, level, titleEn };
  }

  const prefix = level.toLowerCase();
  return {
    ...category,
    level,
    titleEn,
    id: `${prefix}-${category.id}`,
    words: category.words.map((word) => ({
      ...word,
      id: `${prefix}-${word.id}`,
    })),
  };
}

const a1Categories: VocabularyCategory[] = [
  vocabularyCategory1,
  vocabularyCategory2,
  vocabularyCategory3,
].map((category) => withLevel(category, "A1"));

const a2Categories: VocabularyCategory[] = [
  a2Category1,
  a2Category2,
  a2Category3,
].map((category) => withLevel(category, "A2", { prefixIds: true }));

const b1Categories: VocabularyCategory[] = [
  b1Category1,
  b1Category2,
  b1Category3,
].map((category) => withLevel(category, "B1", { prefixIds: true }));

const b2Categories: VocabularyCategory[] = [
  b2Category1,
  b2Category2,
  b2Category3,
].map((category) => withLevel(category, "B2", { prefixIds: true }));

const c1Categories: VocabularyCategory[] = [
  c1Category1,
  c1Category2,
].map((category) => withLevel(category, "C1", { prefixIds: true }));

const c2Categories: VocabularyCategory[] = [
  c2Category1,
].map((category) => withLevel(category, "C2", { prefixIds: true }));

export const vocabularyByLevel: Record<VocabularyLevel, VocabularyCategory[]> =
  {
    A1: a1Categories,
    A2: a2Categories,
    B1: b1Categories,
    B2: b2Categories,
    C1: c1Categories,
    C2: c2Categories,
  };

export const vocabularyCategories: VocabularyCategory[] =
  VOCABULARY_LEVEL_ORDER.flatMap((level) => vocabularyByLevel[level]);

export function getVocabularyCategoriesByLevel(
  level: VocabularyLevel,
  wordClass?: VocabularyWordClass,
): VocabularyCategory[] {
  const categories = vocabularyByLevel[level];
  if (!wordClass) {
    return categories;
  }
  return categories.filter((category) => category.wordClass === wordClass);
}

export function getVocabularyCategoriesByWordClass(
  wordClass: VocabularyWordClass,
): VocabularyCategory[] {
  return vocabularyCategories.filter(
    (category) => category.wordClass === wordClass,
  );
}

export function getVocabularyCategoryById(
  categoryId: string,
): VocabularyCategory | undefined {
  return vocabularyCategories.find((category) => category.id === categoryId);
}

export function getVocabularyWordById(wordId: string) {
  for (const category of vocabularyCategories) {
    const word = category.words.find((item) => item.id === wordId);
    if (word) {
      return { category, word };
    }
  }
  return undefined;
}
