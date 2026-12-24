import {
  vocabularyTestTrueFalseAnswer,
  vocabularyTestTrueFalseUsesCorrectMeaning,
} from "@/lib/vocabulary/vocabularyTestTrueFalse";
import { testT } from "@/lib/i18n/testTranslator";
import { routing, type AppLocale } from "@/i18n/routing";
import { vocabularyCategories } from "@/data/vocabulary";

export type VocabularyTestWordInput = {
  id: string;
  en: string;
  tr: string;
  passed?: {
    multiple_choice: boolean;
    fill_blank: boolean;
    true_false: boolean;
    listening: boolean;
  };
};

export type VocabularyTestType =
  | "multiple_choice"
  | "fill_blank"
  | "true_false"
  | "listening";

export type VocabularyTestItem = {
  id: string;
  type: VocabularyTestType;
  wordId: string;
  prompt: string;
  speakText?: string;
  options?: string[];
  inputMode?: "choice" | "text";
  answerValue: string;
  expectedDisplay: string;
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j]!;
    copy[j] = tmp!;
  }
  return copy;
}

let globalWordPool: { id: string; en: string; tr: string }[] | null = null;

function allVocabularyWords(): { id: string; en: string; tr: string }[] {
  if (!globalWordPool) {
    globalWordPool = vocabularyCategories.flatMap((category) =>
      category.words.map((word) => ({ id: word.id, en: word.en, tr: word.tr })),
    );
  }
  return globalWordPool;
}

function distractors(
  words: VocabularyTestWordInput[],
  excludeId: string,
  field: "en" | "tr",
  count: number,
  locale: AppLocale,
): string[] {
  const exclude = words.find((word) => word.id === excludeId)?.[field];
  const seen = new Set<string>(exclude ? [exclude.toLowerCase()] : []);
  const picked: string[] = [];

  function take(candidates: string[]) {
    for (const value of shuffle(candidates)) {
      if (picked.length >= count) {
        return;
      }
      const key = value.toLowerCase();
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      picked.push(value);
    }
  }

  take(
    words.filter((word) => word.id !== excludeId).map((word) => word[field]),
  );
  if (picked.length < count) {
    take(
      allVocabularyWords()
        .filter((word) => word.id !== excludeId)
        .map((word) => word[field]),
    );
  }
  while (picked.length < count) {
    picked.push(testT(locale, "optionN", { n: picked.length + 1 }));
  }
  return picked;
}

export function generateMixedTestItems(
  words: VocabularyTestWordInput[],
  locale: AppLocale = routing.defaultLocale,
): VocabularyTestItem[] {
  if (words.length === 0) {
    return [];
  }

  const pool = [
    ...generateTestItemsByType(words, "multiple_choice", locale),
    ...generateTestItemsByType(words, "fill_blank", locale),
    ...generateTestItemsByType(words, "true_false", locale),
    ...generateTestItemsByType(words, "listening", locale),
  ];

  return shuffle(pool);
}

export function generateTestItemsByType(
  words: VocabularyTestWordInput[],
  type: VocabularyTestType,
  locale: AppLocale = routing.defaultLocale,
): VocabularyTestItem[] {
  if (words.length === 0) {
    return [];
  }

  if (type === "multiple_choice") {
    return words.map((word) => {
      const options = shuffle([
        word.en,
        ...distractors(words, word.id, "en", 3, locale),
      ]);
      return {
        id: `mc-${word.id}`,
        type,
        wordId: word.id,
        prompt: testT(locale, "translateWord", { word: word.tr }),
        options,
        inputMode: "choice" as const,
        answerValue: word.en,
        expectedDisplay: word.en,
      };
    });
  }

  if (type === "fill_blank") {
    return words.map((word) => ({
      id: `fb-${word.id}`,
      type,
      wordId: word.id,
      prompt: testT(locale, "translateWord", { word: word.tr }),
      inputMode: "text" as const,
      answerValue: word.en,
      expectedDisplay: word.en,
    }));
  }

  if (type === "true_false") {
    return words.map((word) => {
      const wrongTr =
        distractors(words, word.id, "tr", 1, locale)[0] ??
        testT(locale, "notMeaning", { word: word.tr });
      const statementCorrect = vocabularyTestTrueFalseUsesCorrectMeaning(
        word.id,
      );
      const displayedTr = statementCorrect ? word.tr : wrongTr;
      const answerValue = vocabularyTestTrueFalseAnswer(word.id, locale);

      return {
        id: `tf-${word.id}`,
        type,
        wordId: word.id,
        prompt: testT(locale, "meaningStatement", { en: word.en, tr: displayedTr }),
        options: [testT(locale, "true"), testT(locale, "false")],
        inputMode: "choice" as const,
        answerValue,
        expectedDisplay: answerValue,
      };
    });
  }

  return words.map((word) => ({
    id: `listen-${word.id}`,
    type,
    wordId: word.id,
    prompt: testT(locale, "listenWord"),
    speakText: word.en,
    inputMode: "text" as const,
    answerValue: word.en,
    expectedDisplay: word.en,
  }));
}

export function countTestTypes(words: VocabularyTestWordInput[]) {
  return {
    multiple_choice: words.filter(
      (word) => !word.passed || !word.passed.multiple_choice,
    ).length,
    fill_blank: words.filter((word) => !word.passed || !word.passed.fill_blank)
      .length,
    true_false: words.filter((word) => !word.passed || !word.passed.true_false)
      .length,
    listening: words.filter((word) => !word.passed || !word.passed.listening)
      .length,
  };
}

export function wordsForTestType(
  words: VocabularyTestWordInput[],
  type: VocabularyTestType,
): VocabularyTestWordInput[] {
  return words.filter((word) => !word.passed || !word.passed[type]);
}
