import type {
  CrosswordExercise,
  FillBlankExercise,
  ListeningExercise,
  MatchingExercise,
  MultipleChoiceExercise,
  TopicContent,
  TopicExercise,
  TopicLesson,
  TopicLessonPart,
  TopicQuizItem,
  TrueFalseExercise,
} from "@/data/grammar/types";
import { shuffleSeeded } from "@/lib/seededRandom";

export const PRACTICE_QUESTION_COUNT = 25;
export const PRACTICE_MATCHING_COUNT = 15;
export const PRACTICE_CROSSWORD_CLUE_COUNT = 15;
export const QUIZ_QUESTION_COUNT = 25;
export const MATCHING_PAIRS_PER_EXERCISE = 4;

const STOPWORDS = new Set([
  "THE",
  "AND",
  "FOR",
  "YOU",
  "ARE",
  "WAS",
  "WERE",
  "HIS",
  "HER",
  "ITS",
  "OUR",
  "YOUR",
  "THIS",
  "THAT",
  "WITH",
  "FROM",
  "HAVE",
  "HAS",
  "HAD",
  "NOT",
  "BUT",
  "CAN",
  "WILL",
  "SHE",
  "THEY",
  "THEM",
  "THEIR",
  "WHAT",
  "WHEN",
  "WHERE",
  "WHO",
  "HOW",
  "WHY",
  "WHICH",
  "A",
  "AN",
  "OF",
  "TO",
  "IN",
  "ON",
  "IS",
  "IT",
  "BE",
  "OR",
  "AS",
  "AT",
  "BY",
  "WE",
  "HE",
  "MY",
  "ME",
]);

type LessonPair = {
  en: string;
  tr: string;
  token: string;
};

type LessonBank = {
  subtopicId: string;
  pairs: LessonPair[];
  sentences: string[];
  words: Array<{ answer: string; text: string }>;
};

function plain(value: string): string {
  return value
    .replace(/\\/g, "")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sameText(left: string, right: string): boolean {
  return (
    left.trim().toLocaleLowerCase("tr") === right.trim().toLocaleLowerCase("tr")
  );
}

function highlighted(value: string): string {
  const match = value.match(/\\([^\\]+)\\/);
  return plain(match?.[1] ?? value);
}

function englishTokens(value: string): string[] {
  return plain(value).match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
}

function crosswordAnswer(value: string): string {
  return value.replace(/[^A-Za-z]/g, "").toUpperCase();
}

function walkLesson(
  node: TopicLesson | TopicLessonPart | undefined,
  visit: (part: TopicLesson | TopicLessonPart) => void,
) {
  if (!node) {
    return;
  }
  visit(node);
  for (const child of node.parts ?? []) {
    walkLesson(child, visit);
  }
}

function looksEnglish(value: string): boolean {
  const text = plain(value);
  return /[A-Za-z]/.test(text) && !/[ığşçİĞŞÇ]/.test(text);
}

function pushPair(
  target: LessonPair[],
  en: string,
  tr: string,
  token?: string,
) {
  const english = plain(en);
  const turkish = plain(tr).split("\\")[0]?.trim() ?? "";
  if (!looksEnglish(english) || english.length < 1 || turkish.length < 1) {
    return;
  }
  if (sameText(english, turkish)) {
    return;
  }
  if (target.some((item) => sameText(item.en, english))) {
    return;
  }
  target.push({
    en: english,
    tr: turkish,
    token: plain(token || highlighted(en) || english),
  });
}

function collectSentences(paragraph: string): string[] {
  const cleaned = paragraph.replace(/\*\*/g, "");
  const sentences: string[] = [];
  for (const match of cleaned.matchAll(/\\([^\\]+)\\/g)) {
    const text = plain(match[1] ?? "");
    if (!looksEnglish(text) || englishTokens(text).length < 2) {
      continue;
    }
    sentences.push(text);
  }
  return sentences;
}

function collectBank(content: TopicContent): LessonBank {
  const pairs: LessonPair[] = [];
  const sentences: string[] = [];
  let subtopicId = `${content.topicId}-1`;

  walkLesson(content.lesson, (part) => {
    if ("id" in part && part.id) {
      subtopicId = part.id;
    }
    for (const example of part.examples ?? []) {
      pushPair(pairs, example.en, example.tr, highlighted(example.en));
      if (example.exampleEn && example.exampleTr) {
        pushPair(
          pairs,
          example.exampleEn,
          example.exampleTr,
          example.exampleEn,
        );
      }
    }
    for (const paragraph of part.paragraphs ?? []) {
      sentences.push(...collectSentences(paragraph));
      const cleaned = paragraph.replace(/\*\*/g, "");
      const pattern = /\\([^\\]+)\\[^*\n]{0,12}(?:=|—|–|:)\s*([^.\n]{2,90})/g;
      for (const match of cleaned.matchAll(pattern)) {
        const gloss = plain(match[2] ?? "")
          .split("\\")[0]
          ?.split(/[,;]/)[0]
          ?.trim();
        pushPair(pairs, match[1] ?? "", gloss ?? "", match[1]);
      }
    }
  });

  if (pairs.length === 0) {
    pushPair(pairs, content.titleEng, content.title, content.titleEng);
  }

  const words: Array<{ answer: string; text: string }> = [];
  const seenWords = new Set<string>();

  function addWord(raw: string, clue: string, allowStopword: boolean) {
    const answer = crosswordAnswer(raw);
    if (answer.length < 2 || answer.length > 14 || seenWords.has(answer)) {
      return;
    }
    if (!allowStopword && STOPWORDS.has(answer)) {
      return;
    }
    seenWords.add(answer);
    words.push({ answer, text: clue });
  }

  for (const pair of pairs) {
    const clue = `"${pair.tr}" karşılığındaki kelime`;
    for (const token of englishTokens(pair.en)) {
      addWord(token, clue, false);
    }
    addWord(pair.token, clue, false);
    addWord(pair.en, `"${pair.tr}"`, false);
  }

  walkLesson(content.lesson, (part) => {
    for (const paragraph of part.paragraphs ?? []) {
      for (const token of englishTokens(paragraph)) {
        addWord(token, `${content.title} bölümünde geçen kelime`, false);
      }
    }
  });

  for (const token of englishTokens(`${content.titleEng} ${content.titleEx}`)) {
    addWord(token, `${content.titleEng} başlığındaki kelime`, false);
  }

  if (words.length < PRACTICE_CROSSWORD_CLUE_COUNT) {
    for (const pair of pairs) {
      for (const token of englishTokens(pair.en)) {
        addWord(token, `"${pair.tr}" karşılığındaki kelime`, true);
      }
    }
  }

  const uniqueSentences = uniqueStrings([
    ...sentences,
    ...pairs
      .map((pair) => pair.en)
      .filter((en) => englishTokens(en).length >= 2),
  ]);

  return { subtopicId, pairs, sentences: uniqueSentences, words };
}

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]!;
}

function uniqueStrings(values: string[]): string[] {
  const result: string[] = [];
  for (const value of values) {
    const trimmed = value.trim();
    if (!trimmed) {
      continue;
    }
    if (result.some((item) => sameText(item, trimmed))) {
      continue;
    }
    result.push(trimmed);
  }
  return result;
}

function corruptEnglish(value: string, variant: number): string {
  const words = value.split(" ").filter(Boolean);
  if (words.length >= 2 && variant % 3 === 0) {
    return [...words].reverse().join(" ");
  }
  if (words.length >= 2 && variant % 3 === 1) {
    return words
      .slice(1)
      .concat(words[0] ?? "")
      .join(" ");
  }
  return `not ${value}`;
}

function optionsFor(
  correct: string,
  pool: string[],
  seed: string,
): {
  options: string[];
  correctIndex: number;
} {
  const wrongs: string[] = [];
  for (const item of pool) {
    if (wrongs.length >= 3) {
      break;
    }
    if (!sameText(item, correct)) {
      wrongs.push(item);
    }
  }
  let variant = 0;
  while (wrongs.length < 3 && variant < 8) {
    const next = corruptEnglish(correct, variant);
    variant += 1;
    if (
      !sameText(next, correct) &&
      !wrongs.some((item) => sameText(item, next))
    ) {
      wrongs.push(next);
    }
  }
  const options = shuffleSeeded(
    uniqueStrings([correct, ...wrongs]).slice(0, 4),
    seed,
  );
  const correctIndex = options.findIndex((item) => sameText(item, correct));
  return { options, correctIndex: correctIndex < 0 ? 0 : correctIndex };
}

function blankSentence(
  sentence: string,
  offset: number,
  preferred?: string,
): { prompt: string; answer: string } | null {
  const tokens = sentence.match(/[A-Za-z][A-Za-z'-]*|[^A-Za-z]+/g);
  if (!tokens) {
    return null;
  }
  const wordIndexes = tokens
    .map((token, index) => ({ token, index }))
    .filter(
      (item) =>
        /^[A-Za-z]/.test(item.token) && crosswordAnswer(item.token).length >= 2,
    );
  if (wordIndexes.length === 0) {
    return null;
  }
  const contentWords = wordIndexes.filter(
    (item) => !STOPWORDS.has(crosswordAnswer(item.token)),
  );
  const pool = contentWords.length > 0 ? contentWords : wordIndexes;
  const preferredWord = pool.find(
    (item) =>
      preferred !== undefined &&
      (sameText(item.token, preferred) ||
        crosswordAnswer(item.token) === crosswordAnswer(preferred)),
  );
  const chosen = preferredWord ?? pick(pool, offset);
  const answer = chosen.token.replace(/[^A-Za-z'-]/g, "");
  const next = [...tokens];
  next[chosen.index] = "_____";
  return { prompt: next.join("").replace(/\s+/g, " ").trim(), answer };
}

function buildMultipleChoice(
  bank: LessonBank,
  topicId: string,
  count: number,
  idPrefix: string,
): MultipleChoiceExercise[] {
  const english = bank.pairs.map((pair) => pair.en);
  const turkish = bank.pairs.map((pair) => pair.tr);
  return Array.from({ length: count }, (_, index) => {
    const pair = pick(bank.pairs, index);
    const frame = Math.floor(index / bank.pairs.length);
    const askTurkish = frame % 2 === 0;
    const correct = askTurkish ? pair.en : pair.tr;
    const pool = askTurkish ? english : turkish;
    const { options, correctIndex } = optionsFor(
      correct,
      pool,
      `${topicId}:${idPrefix}:mc:${index}`,
    );
    const prompt = askTurkish
      ? [
          `"${pair.tr}" ifadesinin İngilizcesi hangisidir?`,
          `Hangisi "${pair.tr}" anlamına gelir?`,
          `"${pair.tr}" için doğru İngilizce hangisi?`,
          `"${pair.tr}" çevirisini seç.`,
        ][frame % 4]!
      : [
          `"${pair.en}" ifadesinin Türkçesi hangisidir?`,
          `"${pair.en}" ne demektir?`,
          `Hangisi "${pair.en}" cümlesinin çevirisidir?`,
          `"${pair.en}" için Türkçesi hangisidir?`,
        ][frame % 4]!;
    return {
      id: `${idPrefix}-mc-${index + 1}`,
      subtopicId: bank.subtopicId,
      type: "multiple_choice" as const,
      prompt,
      options,
      correctIndex,
      explanation: askTurkish
        ? `Doğru İngilizce: ${pair.en}.`
        : `Doğru Türkçe: ${pair.tr}.`,
    };
  });
}

function sentenceFor(
  bank: LessonBank,
  pair: LessonPair,
  index: number,
): string | null {
  const token = (pair.token || pair.en).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const containing = bank.sentences.filter((sentence) =>
    new RegExp(`\\b${token}\\b`, "i").test(sentence),
  );
  if (containing.length > 0) {
    return pick(containing, index);
  }
  if (englishTokens(pair.en).length >= 2) {
    return pair.en;
  }
  return bank.sentences.length > 0 ? pick(bank.sentences, index) : null;
}

function buildFillBlank(
  bank: LessonBank,
  count: number,
  idPrefix: string,
): FillBlankExercise[] {
  return Array.from({ length: count }, (_, index) => {
    const pair = pick(bank.pairs, index);
    const sentence = sentenceFor(bank, pair, index);
    const blank = sentence
      ? blankSentence(sentence, index, pair.token || pair.en)
      : null;
    const visible =
      blank && blank.prompt.replace(/_+/g, "").trim().length > 0 ? blank : null;
    const prompt = visible
      ? `Cümledeki boşluğu tamamla: ${visible.prompt}`
      : `"${pair.tr}" karşılığı: _____`;
    const answer = visible?.answer || pair.token || pair.en;
    return {
      id: `${idPrefix}-fb-${index + 1}`,
      subtopicId: bank.subtopicId,
      type: "fill_blank" as const,
      prompt,
      answer,
      acceptedAnswers: uniqueStrings([
        answer,
        answer.toLowerCase(),
        answer.toUpperCase(),
      ]),
      explanation: visible
        ? `Tam cümle: ${sentence}.`
        : `Tam ifade: ${pair.en} (${pair.tr}).`,
    };
  });
}

function buildTrueFalse(
  bank: LessonBank,
  count: number,
  idPrefix: string,
): TrueFalseExercise[] {
  return Array.from({ length: count }, (_, index) => {
    const pair = pick(bank.pairs, index);
    const truthful = index % 2 === 0;
    const other = bank.pairs.find((item) => !sameText(item.tr, pair.tr));
    const shown = truthful ? pair.tr : (other?.tr ?? `yanlış: ${pair.tr}`);
    const actuallyTrue = truthful || sameText(shown, pair.tr);
    return {
      id: `${idPrefix}-tf-${index + 1}`,
      subtopicId: bank.subtopicId,
      type: "true_false" as const,
      prompt: `"${pair.en}" ifadesinin Türkçesi "${shown}".`,
      options: ["Doğru", "Yanlış"],
      correctIndex: actuallyTrue ? 0 : 1,
      explanation: actuallyTrue
        ? `Bu eşleşme doğru: ${pair.tr}.`
        : `Doğru Türkçe "${pair.tr}".`,
    };
  });
}

function buildListening(
  bank: LessonBank,
  count: number,
  idPrefix: string,
): ListeningExercise[] {
  const prompts = [
    "Dinlediğini İngilizce yaz.",
    "Duyduğun ifadeyi yaz.",
    "Ses kaydındaki İngilizceyi yaz.",
  ];
  return Array.from({ length: count }, (_, index) => {
    const pair = pick(bank.pairs, index);
    const speakText = index % 3 === 2 ? pair.token || pair.en : pair.en;
    return {
      id: `${idPrefix}-listen-${index + 1}`,
      subtopicId: bank.subtopicId,
      type: "listening" as const,
      prompt: pick(prompts, index),
      speakText,
      answer: speakText,
      acceptedAnswers: uniqueStrings([
        speakText,
        speakText.toLowerCase(),
        speakText.replace(/[.?!]+$/g, ""),
      ]),
      explanation: `Duyulan ifade: ${speakText}.`,
    };
  });
}

function buildMatching(bank: LessonBank, topicId: string): MatchingExercise[] {
  const prompts = [
    "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
    "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
    "Örnekleri doğru çevirileriyle eşleştir.",
  ];
  return Array.from({ length: PRACTICE_MATCHING_COUNT }, (_, index) => {
    const pairs: Array<{ left: string; right: string }> = [];
    const usedLeft = new Set<string>();
    const usedRight = new Set<string>();
    let cursor = 0;
    while (
      pairs.length < MATCHING_PAIRS_PER_EXERCISE &&
      cursor < bank.pairs.length * 3
    ) {
      const pair = pick(bank.pairs, index + cursor);
      cursor += 1;
      const left = pairs.length % 2 === 0 ? pair.en : pair.token || pair.en;
      const right = pair.tr;
      const leftKey = left.toLocaleLowerCase("tr");
      const rightKey = right.toLocaleLowerCase("tr");
      if (
        usedLeft.has(leftKey) ||
        usedRight.has(rightKey) ||
        sameText(left, right)
      ) {
        continue;
      }
      usedLeft.add(leftKey);
      usedRight.add(rightKey);
      pairs.push({ left, right });
    }
    while (pairs.length < 2 && bank.pairs[0]) {
      const pair = bank.pairs[0];
      pairs.push({
        left: `${pair.en} (${pairs.length + 1})`,
        right: pair.tr,
      });
    }
    return {
      id: `${topicId}-match-${index + 1}`,
      subtopicId: bank.subtopicId,
      type: "matching" as const,
      prompt: pick(prompts, index),
      pairs,
    };
  });
}

function buildCrossword(bank: LessonBank, topicId: string): CrosswordExercise {
  const clues = bank.words
    .slice(0, PRACTICE_CROSSWORD_CLUE_COUNT)
    .map((word, index) => ({
      number: index + 1,
      direction: "across" as const,
      text: word.text,
      answer: word.answer,
      row: index,
      col: 0,
    }));
  const cols = Math.max(5, ...clues.map((clue) => clue.answer.length));
  return {
    id: `${topicId}-cw-1`,
    subtopicId: bank.subtopicId,
    type: "crossword",
    rows: Math.max(clues.length, 1),
    cols,
    clues,
  };
}

function buildQuiz(bank: LessonBank, topicId: string): TopicQuizItem[] {
  const prefix = `quiz-${topicId}`;
  const shifted: LessonBank = {
    ...bank,
    pairs: bank.pairs.map((_, index) => pick(bank.pairs, index + 3)),
  };
  return [
    ...buildMultipleChoice(shifted, topicId, 7, prefix),
    ...buildFillBlank(shifted, 6, prefix),
    ...buildTrueFalse(shifted, 6, prefix),
    ...buildListening(shifted, 6, prefix),
  ];
}

export function buildLessonPractice(content: TopicContent): {
  exercises: TopicExercise[];
  exercisesListening: ListeningExercise[];
  quiz: TopicQuizItem[];
  crosswordClues: number;
} {
  const bank = collectBank(content);
  const prefix = content.topicId;
  const exercises: TopicExercise[] = [
    ...buildMultipleChoice(
      bank,
      content.topicId,
      PRACTICE_QUESTION_COUNT,
      prefix,
    ),
    ...buildFillBlank(bank, PRACTICE_QUESTION_COUNT, prefix),
    ...buildTrueFalse(bank, PRACTICE_QUESTION_COUNT, prefix),
    ...buildMatching(bank, content.topicId),
    buildCrossword(bank, content.topicId),
  ];
  const exercisesListening = buildListening(
    bank,
    PRACTICE_QUESTION_COUNT,
    prefix,
  );
  return {
    exercises,
    exercisesListening,
    quiz: buildQuiz(bank, content.topicId),
    crosswordClues: bank.words.length,
  };
}
