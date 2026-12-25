import type { VocabularyWord } from "@/data/vocabulary";

export const KNOW_WORD_QUIZ_LENGTH = 3;
export const KNOW_WORD_QUIZ_MAX_TR_INPUTS = 2;

export type KnowWordQuizChoiceKind = "trToEn";
export type KnowWordQuizWriteKind = "enToTrWrite" | "trToEnWrite";

export type KnowWordQuizQuestion =
  | {
      id: string;
      mode: "choice";
      kind: KnowWordQuizChoiceKind;
      options: string[];
      correctIndex: number;
    }
  | {
      id: string;
      mode: "write";
      kind: KnowWordQuizWriteKind;
      inputCount: number;
      answer: string;
      accepted: string[][];
    };

const TURKISH_FOLD: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u",
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

export function normalizeKnowWordAnswer(value: string): string {
  return value
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşüâîû]/g, (char) => TURKISH_FOLD[char] ?? char)
    .replace(/[’`´]/g, "'")
    .replace(/[.!?,;:"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function variantsOf(text: string): string[] {
  const variants = new Set<string>();
  const add = (value: string) => {
    const normalized = normalizeKnowWordAnswer(value);
    if (normalized) {
      variants.add(normalized);
    }
  };
  for (const part of text.split(/[,;/]/)) {
    add(part.replace(/\([^)]*\)/g, ""));
    add(part.replace(/[()]/g, ""));
  }
  return [...variants];
}

function englishAnswers(en: string): string[] {
  return [...new Set([normalizeKnowWordAnswer(en), ...variantsOf(en)])].filter(
    Boolean,
  );
}

function turkishMeanings(word: VocabularyWord): string[] {
  const fromMeanings = (word.meanings ?? [])
    .map((meaning) => meaning.tr.trim())
    .filter(Boolean);
  const source =
    fromMeanings.length > 0
      ? fromMeanings
      : word.tr
          .split(word.tr.includes(";") ? ";" : ",")
          .map((part) => part.trim())
          .filter(Boolean);
  const seen = new Set<string>();
  const result: string[] = [];
  for (const meaning of source) {
    const key = normalizeKnowWordAnswer(meaning);
    if (key && !seen.has(key) && variantsOf(meaning).length > 0) {
      seen.add(key);
      result.push(meaning);
    }
  }
  return result;
}

function buildOptions(
  word: VocabularyWord,
  pool: VocabularyWord[],
): { options: string[]; correctIndex: number } {
  const correct = word.en;
  const seen = new Set([normalizeKnowWordAnswer(correct)]);
  const distractors: string[] = [];
  for (const candidate of shuffle(pool)) {
    if (distractors.length >= 3) {
      break;
    }
    if (candidate.id === word.id) {
      continue;
    }
    const key = normalizeKnowWordAnswer(candidate.en);
    if (!key || seen.has(key)) {
      continue;
    }
    seen.add(key);
    distractors.push(candidate.en);
  }
  const options = shuffle([correct, ...distractors]);
  return { options, correctIndex: options.indexOf(correct) };
}

export function generateKnowWordQuiz(
  word: VocabularyWord,
  pool: VocabularyWord[],
): KnowWordQuizQuestion[] {
  const meanings = turkishMeanings(word);
  const turkishAccepted =
    meanings.length > 0
      ? meanings.map(variantsOf)
      : [variantsOf(word.tr)].filter((list) => list.length > 0);

  const questions: KnowWordQuizQuestion[] = [];

  if (turkishAccepted.length > 0) {
    questions.push({
      id: `${word.id}:enToTrWrite`,
      mode: "write",
      kind: "enToTrWrite",
      inputCount: Math.min(turkishAccepted.length, KNOW_WORD_QUIZ_MAX_TR_INPUTS),
      answer: meanings.length > 0 ? meanings.join(" / ") : word.tr,
      accepted: turkishAccepted,
    });
  }

  questions.push({
    id: `${word.id}:trToEnWrite`,
    mode: "write",
    kind: "trToEnWrite",
    inputCount: 1,
    answer: word.en,
    accepted: [englishAnswers(word.en)],
  });

  questions.push({
    id: `${word.id}:trToEn`,
    mode: "choice",
    kind: "trToEn",
    ...buildOptions(word, pool),
  });

  return questions.slice(0, KNOW_WORD_QUIZ_LENGTH);
}

export function gradeKnowWordAnswer(
  question: Extract<KnowWordQuizQuestion, { mode: "write" }>,
  values: string[],
): boolean[] {
  const normalized = values.map(normalizeKnowWordAnswer);
  const candidates = normalized.map((value) =>
    question.accepted
      .map((list, index) => (value && list.includes(value) ? index : -1))
      .filter((index) => index >= 0),
  );

  let best: boolean[] = normalized.map(() => false);
  let bestCount = -1;
  const current: boolean[] = [];
  const used = new Set<number>();

  function search(position: number, count: number) {
    if (position === normalized.length) {
      if (count > bestCount) {
        bestCount = count;
        best = [...current];
      }
      return;
    }
    for (const meaning of candidates[position]!) {
      if (used.has(meaning)) {
        continue;
      }
      used.add(meaning);
      current.push(true);
      search(position + 1, count + 1);
      current.pop();
      used.delete(meaning);
    }
    current.push(false);
    search(position + 1, count);
    current.pop();
  }

  search(0, 0);
  return best;
}
