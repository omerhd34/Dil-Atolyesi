export type VocabularyLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type VocabularyWordClass =
  | "verbs"
  | "nouns"
  | "adjectives"
  | "adverbs"
  | "pronouns"
  | "prepositions"
  | "conjunctions"
  | "determiners"
  | "exclamations"
  | "numbers"
  | "phrases";

export type VocabularyExample = {
  en: string;
  tr: string;
};

export type VocabularySimilarWord = {
  en: string;
  tr: string;
  example: VocabularyExample;
};

export type VocabularyMeaning = {
  partOfSpeech: string;
  tr: string;
};

export type VocabularyVerbType = "Main Verb" | "Phrasal Verb" | "Modal Verb";

export type VocabularyWord = {
  id: string;
  en: string;
  tr: string;
  verbType?: VocabularyVerbType;
  pronunciation?: string;
  partOfSpeech?: string[];
  meanings?: VocabularyMeaning[];
  image?: string;
  similar?: VocabularySimilarWord[];
  examples: [VocabularyExample, ...VocabularyExample[]];
};

export type VocabularyCategory = {
  id: string;
  title: string;
  titleEn?: string;
  wordClass: VocabularyWordClass;
  level?: VocabularyLevel;
  viewMinutes?: number;
  words: VocabularyWord[];
};
