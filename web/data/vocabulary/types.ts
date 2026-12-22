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

export type VocabularyNounType =
  | "Countable Noun"
  | "Uncountable Noun"
  | "Countable/Uncountable Noun"
  | "Plural Noun"
  | "Proper Noun";

export type VocabularyAdjectiveType =
  | "Quality Adjective"
  | "Size/Shape Adjective"
  | "Age Adjective"
  | "Color Adjective"
  | "Feeling Adjective"
  | "Time Adjective"
  | "Origin/Place Adjective"
  | "Material Adjective"
  | "Other Adjective";

export type VocabularyAdverbType =
  | "Manner Adverb"
  | "Time Adverb"
  | "Place Adverb"
  | "Frequency Adverb"
  | "Degree Adverb"
  | "Linking Adverb"
  | "Comment Adverb"
  | "Other Adverb";

export type VocabularyPhraseType =
  | "Social Expression"
  | "Fixed Expression"
  | "Collocation"
  | "Grammar Pattern"
  | "Linking Phrase"
  | "Idiom";

export type VocabularyWord = {
  id: string;
  en: string;
  tr: string;
  verbType?: VocabularyVerbType;
  nounType?: VocabularyNounType;
  adjectiveType?: VocabularyAdjectiveType;
  adverbType?: VocabularyAdverbType;
  phraseType?: VocabularyPhraseType;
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
  priority?: string[];
  words: VocabularyWord[];
};
