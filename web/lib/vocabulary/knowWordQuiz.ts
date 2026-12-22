import type { VocabularyExample, VocabularyWord } from "@/data/vocabulary";

export const KNOW_WORD_QUIZ_LENGTH = 3;

export type KnowWordQuizChoiceKind = "enToTr" | "listenToTr" | "trToEn";
export type KnowWordQuizWriteKind =
  | "clozeWrite"
  | "clozeWriteNoHint"
  | "listenSentence"
  | "listenWrite"
  | "trToEnWrite";

type KnowWordQuizBase = {
  id: string;
  sentence?: string;
  sentenceTr?: string;
  speak?: string;
};

export type KnowWordQuizQuestion =
  | (KnowWordQuizBase & {
      mode: "choice";
      kind: KnowWordQuizChoiceKind;
      options: string[];
      correctIndex: number;
    })
  | (KnowWordQuizBase & {
      mode: "write";
      kind: KnowWordQuizWriteKind;
      answer: string;
      accepted: string[];
    });

type ClozeExample = {
  sentence: string;
  sentenceTr: string;
  full: string;
  answer: string;
};

const INFLECTION_SUFFIX = "(?:s|es|ed|d|ing|'s)?";

const CLOZE_KINDS = [
  "clozeWrite",
  "listenSentence",
  "clozeWriteNoHint",
] as const;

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
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/[.!?,;:"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function acceptedAnswers(en: string): string[] {
  const variants = new Set<string>();
  const add = (value: string) => {
    const normalized = normalizeKnowWordAnswer(value);
    if (normalized) {
      variants.add(normalized);
    }
  };
  add(en);
  add(en.replace(/\([^)]*\)/g, ""));
  for (const part of en.split("/")) {
    add(part);
    add(part.replace(/\([^)]*\)/g, ""));
  }
  return [...variants];
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function clozePattern(word: VocabularyWord): RegExp | null {
  const base = word.en
    .replace(/\([^)]*\)/g, "")
    .split("/")[0]!
    .replace(/\.{2,}|…|\?|!/g, "")
    .trim();
  if (!base) {
    return null;
  }
  const isSingleWord = !/\s/.test(base);
  const body = escapeRegExp(base).replace(/\s+/g, "\\s+");
  return new RegExp(
    `(?<![A-Za-z'])${body}${isSingleWord ? INFLECTION_SUFFIX : ""}(?![A-Za-z])`,
    "i",
  );
}

function toClozeExample(
  example: VocabularyExample,
  pattern: RegExp,
): ClozeExample | null {
  const match = example.en.match(pattern);
  if (!match) {
    return null;
  }
  return {
    sentence: example.en.replace(pattern, "_____"),
    sentenceTr: example.tr,
    full: example.en,
    answer: match[0],
  };
}

function findClozeExamples(word: VocabularyWord): ClozeExample[] {
  const pattern = clozePattern(word);
  if (!pattern) {
    return [];
  }
  const result: ClozeExample[] = [];
  for (const example of shuffle(word.examples)) {
    const cloze = toClozeExample(example, pattern);
    if (cloze) {
      result.push(cloze);
    }
  }
  return result;
}

function buildOptions(
  word: VocabularyWord,
  pool: VocabularyWord[],
  field: "en" | "tr",
): { options: string[]; correctIndex: number } {
  const correct = word[field];
  const seen = new Set([normalizeKnowWordAnswer(correct)]);
  const distractors: string[] = [];
  for (const candidate of shuffle(pool)) {
    if (distractors.length >= 3) {
      break;
    }
    if (candidate.id === word.id) {
      continue;
    }
    const key = normalizeKnowWordAnswer(candidate[field]);
    if (!key || seen.has(key)) {
      continue;
    }
    seen.add(key);
    distractors.push(candidate[field]);
  }
  const options = shuffle([correct, ...distractors]);
  return { options, correctIndex: options.indexOf(correct) };
}

function clozeQuestion(
  word: VocabularyWord,
  cloze: ClozeExample,
  kind: (typeof CLOZE_KINDS)[number],
): KnowWordQuizQuestion {
  return {
    id: `${word.id}:${kind}:${cloze.full}`,
    mode: "write",
    kind,
    sentence: cloze.sentence,
    sentenceTr: kind === "clozeWrite" ? cloze.sentenceTr : undefined,
    speak: kind === "listenSentence" ? cloze.full : undefined,
    answer: cloze.answer,
    accepted: [normalizeKnowWordAnswer(cloze.answer)],
  };
}

export function generateKnowWordQuiz(
  word: VocabularyWord,
  pool: VocabularyWord[],
): KnowWordQuizQuestion[] {
  const accepted = acceptedAnswers(word.en);
  const clozeQuestions = findClozeExamples(word)
    .slice(0, Math.min(CLOZE_KINDS.length, KNOW_WORD_QUIZ_LENGTH - 1))
    .map((cloze, index) => clozeQuestion(word, cloze, CLOZE_KINDS[index]!));

  const fillers: KnowWordQuizQuestion[] = [
    {
      id: `${word.id}:listenWrite`,
      mode: "write",
      kind: "listenWrite",
      speak: word.en,
      answer: word.en,
      accepted,
    },
    {
      id: `${word.id}:trToEnWrite`,
      mode: "write",
      kind: "trToEnWrite",
      answer: word.en,
      accepted,
    },
    {
      id: `${word.id}:listenToTr`,
      mode: "choice",
      kind: "listenToTr",
      speak: word.en,
      ...buildOptions(word, pool, "tr"),
    },
    {
      id: `${word.id}:enToTr`,
      mode: "choice",
      kind: "enToTr",
      ...buildOptions(word, pool, "tr"),
    },
    {
      id: `${word.id}:trToEn`,
      mode: "choice",
      kind: "trToEn",
      ...buildOptions(word, pool, "en"),
    },
  ];

  const questions = [...clozeQuestions];
  for (const filler of fillers) {
    if (questions.length >= KNOW_WORD_QUIZ_LENGTH) {
      break;
    }
    questions.push(filler);
  }

  return shuffle(questions);
}

export function isKnowWordAnswerCorrect(
  question: Extract<KnowWordQuizQuestion, { mode: "write" }>,
  value: string,
): boolean {
  return question.accepted.includes(normalizeKnowWordAnswer(value));
}
