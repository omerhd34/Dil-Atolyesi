import type { GameSentenceRepairRound } from "@/data/games/types";

export const SENTENCE_REPAIR_MAX_ATTEMPTS = 3;
export const SENTENCE_REPAIR_MAX_LENGTH = 200;

const FIXED_EXPANSIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "can not"],
  [/\bcannot\b/g, "can not"],
  [/\bwon't\b/g, "will not"],
  [/n't\b/g, " not"],
  [/\bi'm\b/g, "i am"],
  [/'re\b/g, " are"],
  [/'ve\b/g, " have"],
  [/'ll\b/g, " will"],
  [/\b(apologi|reali)s(e|ed|es|ing)\b/g, "$1z$2"],
  [/\banalys(e|ed|ing)\b/g, "analyz$1"],
  [/\bpractise\b/g, "practice"],
];

const AMBIGUOUS_CONTRACTIONS: [RegExp, string[]][] = [
  [/\b(he|she|it|that|there|what|where|who)'s\b/, ["is", "has"]],
  [/\b(i|you|he|she|it|we|they)'d\b/, ["would", "had"]],
];

function normalizeSentence(value: string): string {
  const base = value
    .toLocaleLowerCase("en-US")
    .replace(/[’‘`´]/g, "'")
    .replace(/[.,!?;:"“”]/g, " ");
  return FIXED_EXPANSIONS.reduce(
    (text, [pattern, replacement]) => text.replace(pattern, replacement),
    base,
  )
    .replace(/\s+/g, " ")
    .trim();
}

function expandReadings(sentence: string): string[] {
  for (const [pattern, expansions] of AMBIGUOUS_CONTRACTIONS) {
    if (pattern.test(sentence)) {
      return expansions.flatMap((expansion) =>
        expandReadings(sentence.replace(pattern, `$1 ${expansion}`)),
      );
    }
  }
  return [sentence];
}

function sentenceReadings(value: string): string[] {
  return expandReadings(normalizeSentence(value));
}

export function isSentenceRepairCorrect(
  round: GameSentenceRepairRound,
  value: string,
): boolean {
  const accepted = new Set(
    [round.answer, ...(round.acceptedAnswers ?? [])].map(
      (sentence) => sentenceReadings(sentence)[0],
    ),
  );
  return sentenceReadings(value).some((reading) => accepted.has(reading));
}

export type SentenceRepairFix =
  | { kind: "replace"; wrong: string; right: string }
  | { kind: "insert"; after: string; right: string }
  | { kind: "remove"; wrong: string };

function sentenceWords(sentence: string): string[] {
  return sentence
    .replace(/[.,!?;:"“”]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function sentenceRepairFix(
  round: GameSentenceRepairRound,
): SentenceRepairFix {
  const wrong = sentenceWords(round.prompt);
  const right = sentenceWords(round.answer);
  const same = (a?: string, b?: string) =>
    a?.toLocaleLowerCase("en-US") === b?.toLocaleLowerCase("en-US");
  const shortest = Math.min(wrong.length, right.length);

  let start = 0;
  while (start < shortest && same(wrong[start], right[start])) {
    start += 1;
  }
  let end = 0;
  while (
    end < shortest - start &&
    same(wrong.at(-1 - end), right.at(-1 - end))
  ) {
    end += 1;
  }

  const wrongPart = wrong.slice(start, wrong.length - end).join(" ");
  const rightPart = right.slice(start, right.length - end).join(" ");

  if (!rightPart) {
    return { kind: "remove", wrong: wrongPart };
  }
  if (!wrongPart && start > 0) {
    return { kind: "insert", after: right[start - 1]!, right: rightPart };
  }
  return { kind: "replace", wrong: wrongPart, right: rightPart };
}
