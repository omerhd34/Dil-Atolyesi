import type {
  CrosswordExercise,
  FillBlankExercise,
  ListeningExercise,
  MatchingExercise,
  MultipleChoiceExercise,
  TopicContent,
  TopicLesson,
  TopicLessonPart,
  TopicTestItem,
  TrueFalseExercise,
} from "@/data/grammar/types";
import {
  contractionAlternatives,
  lookupVerb,
  segmentLemmaClue,
  segmentVariants,
  sentenceWithSegment,
} from "@/lib/grammar/formVariants";
import { shuffleSeeded } from "@/lib/seededRandom";

export const PRACTICE_QUESTION_COUNT = 25;
export const PRACTICE_MATCHING_COUNT = 15;
export const PRACTICE_CROSSWORD_CLUE_COUNT = 15;
export const MATCHING_PAIRS_PER_EXERCISE = 4;
const MAX_PER_ANSWER = 3;
const MIN_NON_GRAMMAR = 6;

const TEST_TARGET = {
  multiple_choice: 7,
  fill_blank: 6,
  true_false: 6,
  listening: 6,
} as const;

const NON_TRANSLATION_HEADERS = new Set([
  "çoğul",
  "kısaltma",
  "örnek cümle",
  "s / v / o",
  "okunuş",
  "v2",
]);

type Segment = {
  start: number;
  end: number;
  text: string;
  variants: string[];
  clue: string | null;
};

type LessonItem = {
  key: string;
  subtopicId: string;
  en: string;
  tr: string;
  note: string;
  sentence: boolean;
  segments: Segment[];
};

type Candidate<T> = {
  key: string;
  answer: string;
  grammar: boolean;
  build: (id: string) => T;
};

function stripMarks(value: string): string {
  return value.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
}

function plain(value: string): string {
  return stripMarks(value).replace(/\\/g, "").replace(/\s+/g, " ").trim();
}

function sameText(left: string, right: string): boolean {
  return (
    left.trim().toLocaleLowerCase("tr") === right.trim().toLocaleLowerCase("tr")
  );
}

function looksTurkish(value: string): boolean {
  if (/[çğıöşüÇĞİÖŞÜ]/.test(value)) {
    return true;
  }
  if (
    /\b(the|is|are|was|were|have|has|you|she|he|they|to|of|will|would|said)\b/i.test(
      value,
    )
  ) {
    return false;
  }
  return /[a-z]/i.test(value);
}

function isSentence(value: string): boolean {
  if (/[→=+≈…]|\.\.\.|\s\/\s/.test(value)) {
    return false;
  }
  const words = value.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
  return words.length >= 2 && /^[A-ZÇĞİÖŞÜ0-9"]/.test(value);
}

function parseSegments(raw: string): {
  text: string;
  spans: Array<{ start: number; end: number }>;
} {
  const source = stripMarks(raw);
  let text = "";
  const spans: Array<{ start: number; end: number }> = [];
  let open: number | null = null;
  for (const char of source) {
    if (char === "\\") {
      if (open === null) {
        open = text.length;
      } else {
        if (text.length > open) {
          spans.push({ start: open, end: text.length });
        }
        open = null;
      }
      continue;
    }
    text += char;
  }
  const trimmedStart = text.length - text.trimStart().length;
  const cleaned = text.trim().replace(/\s+/g, " ");
  if (cleaned !== text.slice(trimmedStart).trimEnd()) {
    return { text: plain(raw), spans: [] };
  }
  return {
    text: cleaned,
    spans: spans
      .map((span) => ({
        start: span.start - trimmedStart,
        end: span.end - trimmedStart,
      }))
      .map((span) => {
        let { start, end } = span;
        while (start < end && /\s/.test(cleaned[start] ?? "")) start += 1;
        while (end > start && /[\s.,!?;:]/.test(cleaned[end - 1] ?? ""))
          end -= 1;
        return { start, end };
      })
      .filter((span) => span.end > span.start && span.start >= 0),
  };
}

function autoSegment(sentence: string): Array<{ start: number; end: number }> {
  const regex = /[A-Za-z][A-Za-z'-]*/g;
  for (const match of sentence.matchAll(regex)) {
    const word = match[0].toLowerCase();
    const index = match.index ?? 0;
    if (index === 0) {
      continue;
    }
    if (
      /^(am|is|are|was|were|do|does|did|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|have|has|had|can|will|would|should|must|could)$/.test(
        word,
      ) ||
      lookupVerb(word)
    ) {
      return [{ start: index, end: index + match[0].length }];
    }
  }
  return [];
}

function buildSegments(
  text: string,
  spans: Array<{ start: number; end: number }>,
): Segment[] {
  const usable = spans.length > 0 ? spans : autoSegment(text);
  return usable
    .map((span) => {
      const segText = text.slice(span.start, span.end);
      return {
        start: span.start,
        end: span.end,
        text: segText,
        variants: segmentVariants(
          { sentence: text, start: span.start, end: span.end },
          3,
        ),
        clue: segmentLemmaClue(segText),
      };
    })
    .filter((segment) => {
      const words = segment.text.split(/\s+/).length;
      return words <= 4 && !sameText(segment.text, text);
    });
}

function walkLesson(
  node: TopicLesson | TopicLessonPart | undefined,
  visit: (part: TopicLesson | TopicLessonPart, id: string | null) => void,
) {
  if (!node) {
    return;
  }
  visit(node, "id" in node ? node.id : null);
  for (const child of node.parts ?? []) {
    walkLesson(child, visit);
  }
}

function collectItems(content: TopicContent): LessonItem[] {
  const items: LessonItem[] = [];
  let subtopicId = `${content.topicId}-1`;
  walkLesson(content.lesson, (part, id) => {
    if (id) {
      subtopicId = id;
    }
    const header = part.exampleHeaders?.tr?.trim().toLocaleLowerCase("tr");
    if (header && NON_TRANSLATION_HEADERS.has(header)) {
      return;
    }
    for (const example of part.examples ?? []) {
      const pairs: Array<[string, string]> = [[example.en, example.tr]];
      if (example.exampleEn && example.exampleTr) {
        pairs.push([example.exampleEn, example.exampleTr]);
      }
      for (const [rawEn, rawTr] of pairs) {
        const { text, spans } = parseSegments(rawEn);
        const tr = plain(rawTr);
        if (!text || !tr || sameText(text, tr) || !looksTurkish(tr)) {
          continue;
        }
        if (items.some((item) => sameText(item.en, text))) {
          continue;
        }
        const sentence = isSentence(text);
        items.push({
          key: `${items.length}`,
          subtopicId,
          en: text,
          tr,
          note: plain(example.note ?? ""),
          sentence,
          segments: sentence ? buildSegments(text, spans) : [],
        });
      }
    }
  });
  return items;
}

function blankOut(
  item: LessonItem,
  segment: Segment,
  withClue: boolean,
): string {
  const clue = withClue && segment.clue ? ` (${segment.clue})` : "";
  return sentenceWithSegment(
    item.en,
    segment.start,
    segment.end,
    `_____${clue}`,
  ).replace(/^_____/, "_____");
}

function noteSuffix(item: LessonItem): string {
  return item.note ? ` (${item.note})` : "";
}

function asciiFold(value: string): string {
  return value
    .replace(/Ö/g, "O")
    .replace(/ö/g, "o")
    .replace(/Ü/g, "U")
    .replace(/ü/g, "u")
    .replace(/Ş/g, "S")
    .replace(/ş/g, "s")
    .replace(/Ç/g, "C")
    .replace(/ç/g, "c")
    .replace(/Ğ/g, "G")
    .replace(/ğ/g, "g")
    .replace(/İ/g, "I")
    .replace(/ı/g, "i");
}

function acceptedFor(answer: string, extraLoose = false): string[] {
  const set = new Set<string>();
  for (const variant of contractionAlternatives(answer)) {
    set.add(variant);
    set.add(asciiFold(variant));
    if (extraLoose) {
      const loose = variant
        .replace(/[,;:"]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      set.add(loose);
      set.add(asciiFold(loose));
      set.add(variant.replace(/[.!?]+$/, ""));
    }
  }
  return [...set].filter(Boolean);
}

function meaningTokens(value: string): Set<string> {
  return new Set(
    value
      .toLocaleLowerCase("tr")
      .replace(/[^a-zçğıöşü0-9\s]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length > 2)
      .map((word) => word.slice(0, 5)),
  );
}

function similarMeaning(left: string, right: string): boolean {
  const a = meaningTokens(left);
  const b = meaningTokens(right);
  if (a.size === 0 || b.size === 0) {
    return false;
  }
  const shared = [...a].filter((word) => b.has(word)).length;
  return shared / Math.min(a.size, b.size) >= 0.5;
}

function makeOptions(
  correct: string,
  wrongs: string[],
  fallback: string[],
  seed: string,
  min = 3,
): { options: string[]; correctIndex: number } | null {
  const picked: string[] = [];
  for (const item of [...wrongs, ...fallback]) {
    if (picked.length >= 3) {
      break;
    }
    if (
      sameText(item, correct) ||
      picked.some((value) => sameText(value, item))
    ) {
      continue;
    }
    picked.push(item);
  }
  if (picked.length + 1 < min) {
    return null;
  }
  const options = shuffleSeeded([correct, ...picked], seed);
  return {
    options,
    correctIndex: options.findIndex((item) => item === correct),
  };
}

function mcCandidates(
  items: LessonItem[],
  topicId: string,
): Candidate<MultipleChoiceExercise>[] {
  const out: Candidate<MultipleChoiceExercise>[] = [];
  const sentences = items.filter((item) => item.sentence);
  for (const item of sentences) {
    for (const segment of item.segments) {
      if (segment.variants.length === 0) {
        continue;
      }
      const blanked = blankOut(item, segment, false);
      const seed = `${topicId}:mcb:${item.key}:${segment.start}`;
      const result = makeOptions(segment.text, segment.variants, [], seed, 2);
      if (!result) {
        continue;
      }
      out.push({
        key: `mcb:${blanked}`,
        answer: segment.text,
        grammar: true,
        build: (id) => ({
          id,
          subtopicId: item.subtopicId,
          type: "multiple_choice",
          prompt: `Boşluğa hangisi gelmelidir? **${blanked}** ("${item.tr}")`,
          options: result.options,
          correctIndex: result.correctIndex,
          explanation: `Doğru cevap **${segment.text}**: ${item.en}${noteSuffix(item)}`,
          speakText: item.en,
        }),
      });
    }
    const wrongSentences = item.segments.flatMap((segment) =>
      segment.variants
        .slice(0, 2)
        .map((variant) =>
          sentenceWithSegment(item.en, segment.start, segment.end, variant),
        ),
    );
    if (wrongSentences.length > 0) {
      const others = sentences
        .filter((other) => other !== item && !similarMeaning(other.tr, item.tr))
        .map((other) => other.en);
      const seed = `${topicId}:mct:${item.key}`;
      const result = makeOptions(
        item.en,
        shuffleSeeded(wrongSentences, seed),
        shuffleSeeded(others, `${seed}:f`),
        seed,
      );
      if (result) {
        out.push({
          key: `mct:${item.en}`,
          answer: item.en,
          grammar: true,
          build: (id) => ({
            id,
            subtopicId: item.subtopicId,
            type: "multiple_choice",
            prompt: `"${item.tr}" cümlesinin doğru İngilizcesi hangisidir?`,
            options: result.options,
            correctIndex: result.correctIndex,
            explanation: `Doğru cümle: **${item.en}**${noteSuffix(item)}`,
          }),
        });
      }
    }
  }
  for (const group of [
    items.filter((item) => item.sentence),
    items.filter((item) => !item.sentence),
  ]) {
    if (group.length < 4) {
      continue;
    }
    for (const item of group) {
      const sameMeaning = group.filter((other) => sameText(other.tr, item.tr));
      if (sameMeaning.length > 1) {
        continue;
      }
      const others = group
        .filter((other) => other !== item && !similarMeaning(other.tr, item.tr))
        .map((other) => other.tr);
      const seed = `${topicId}:mcm:${item.key}`;
      const result = makeOptions(
        item.tr,
        [],
        shuffleSeeded(others, seed),
        seed,
      );
      if (!result) {
        continue;
      }
      out.push({
        key: `mcm:${item.en}`,
        answer: item.tr,
        grammar: false,
        build: (id) => ({
          id,
          subtopicId: item.subtopicId,
          type: "multiple_choice",
          prompt: `"${item.en}" ifadesinin Türkçesi hangisidir?`,
          options: result.options,
          correctIndex: result.correctIndex,
          explanation: `Doğru çeviri: **${item.tr}**`,
          speakText: item.en,
        }),
      });
    }
  }
  return out;
}

function fbCandidates(items: LessonItem[]): Candidate<FillBlankExercise>[] {
  const out: Candidate<FillBlankExercise>[] = [];
  for (const item of items.filter((value) => value.sentence)) {
    for (const segment of item.segments) {
      if (segment.text.split(/\s+/).length > 3) {
        continue;
      }
      const blanked = blankOut(item, segment, true);
      out.push({
        key: `fb:${blanked}`,
        answer: segment.text,
        grammar: true,
        build: (id) => ({
          id,
          subtopicId: item.subtopicId,
          type: "fill_blank",
          prompt: `Boşluğu doldur: **${blanked}** ("${item.tr}")`,
          answer: segment.text,
          acceptedAnswers: acceptedFor(segment.text),
          explanation: `Doğru cevap **${segment.text}**: ${item.en}${noteSuffix(item)}`,
          speakText: item.en,
        }),
      });
    }
  }
  return out;
}

function tfCandidates(
  items: LessonItem[],
  topicId: string,
): Candidate<TrueFalseExercise>[] {
  const out: Candidate<TrueFalseExercise>[] = [];
  for (const item of items.filter((value) => value.sentence)) {
    out.push({
      key: `tf+:${item.en}`,
      answer: item.en,
      grammar: true,
      build: (id) => ({
        id,
        subtopicId: item.subtopicId,
        type: "true_false",
        prompt: `"${item.en}" cümlesi ("${item.tr}") dilbilgisi açısından doğrudur.`,
        options: ["Doğru", "Yanlış"],
        correctIndex: 0,
        explanation: `Doğru: **${item.en}**${noteSuffix(item)}`,
        speakText: item.en,
      }),
    });
    const segments = shuffleSeeded(
      item.segments.filter((segment) => segment.variants.length > 0),
      `${topicId}:tf:${item.key}`,
    );
    const segment = segments[0];
    if (!segment) {
      continue;
    }
    const wrong = sentenceWithSegment(
      item.en,
      segment.start,
      segment.end,
      segment.variants[0]!,
    );
    out.push({
      key: `tf-:${wrong}`,
      answer: `${item.en}:wrong`,
      grammar: true,
      build: (id) => ({
        id,
        subtopicId: item.subtopicId,
        type: "true_false",
        prompt: `"${wrong}" cümlesi ("${item.tr}") dilbilgisi açısından doğrudur.`,
        options: ["Doğru", "Yanlış"],
        correctIndex: 1,
        explanation: `Yanlış. **${segment.variants[0]}** yerine **${segment.text}** gelmeli: ${item.en}`,
      }),
    });
  }
  return out;
}

function listeningCandidates(
  items: LessonItem[],
): Candidate<ListeningExercise>[] {
  const prompts = [
    "Dinlediğin cümleyi yaz.",
    "Duyduğun İngilizce cümleyi yaz.",
    "Ses kaydındaki cümleyi yaz.",
  ];
  return items
    .filter((item) => item.sentence)
    .map((item, index) => ({
      key: `ls:${item.en}`,
      answer: item.en,
      grammar: false,
      build: (id) => ({
        id,
        subtopicId: item.subtopicId,
        type: "listening",
        prompt: prompts[index % prompts.length]!,
        speakText: item.en,
        answer: item.en,
        acceptedAnswers: acceptedFor(item.en, true),
        explanation: `Duyulan cümle: **${item.en}** ("${item.tr}")`,
      }),
    }));
}

function allocate<T>(
  candidates: Candidate<T>[],
  testTarget: number,
  seed: string,
  idPrefix: string,
  testPrefix: string,
): { practice: T[]; test: T[] } {
  const seen = new Set<string>();
  const perAnswer = new Map<string, number>();
  const unique: Candidate<T>[] = [];
  for (const candidate of shuffleSeeded(candidates, `${seed}:pre`)) {
    const key = candidate.key.toLocaleLowerCase("tr");
    const answerKey = candidate.answer.toLocaleLowerCase("tr");
    const used = perAnswer.get(answerKey) ?? 0;
    if (seen.has(key) || used >= MAX_PER_ANSWER) {
      continue;
    }
    seen.add(key);
    perAnswer.set(answerKey, used + 1);
    unique.push(candidate);
  }
  const shuffled = shuffleSeeded(unique, seed);
  const testCount = Math.min(
    testTarget,
    Math.max(unique.length >= 4 ? 2 : 0, Math.floor(unique.length * 0.35)),
  );
  const testPicks = [
    ...shuffled.filter((item) => item.grammar),
    ...shuffled.filter((item) => !item.grammar),
  ].slice(0, testCount);
  const testSet = new Set(testPicks);
  const rest = shuffled.filter((item) => !testSet.has(item));
  const restGrammar = rest.filter((item) => item.grammar);
  const restOther = rest.filter((item) => !item.grammar);
  const reservedOther = Math.min(MIN_NON_GRAMMAR, restOther.length);
  const grammarTake = Math.min(
    restGrammar.length,
    PRACTICE_QUESTION_COUNT - reservedOther,
  );
  const otherTake = Math.min(
    restOther.length,
    PRACTICE_QUESTION_COUNT - grammarTake,
  );
  const practicePicks = shuffleSeeded(
    [...restGrammar.slice(0, grammarTake), ...restOther.slice(0, otherTake)],
    `${seed}:practice`,
  );
  return {
    test: testPicks.map((item, index) =>
      item.build(`${testPrefix}-${index + 1}`),
    ),
    practice: practicePicks.map((item, index) =>
      item.build(`${idPrefix}-${index + 1}`),
    ),
  };
}

function buildMatching(
  items: LessonItem[],
  topicId: string,
): MatchingExercise[] {
  if (items.length < 2) {
    return [];
  }
  const prompts = [
    "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
    "Cümleleri anlamlarıyla eşleştir.",
    "Örnekleri doğru çevirileriyle eşleştir.",
  ];
  const size = Math.min(MATCHING_PAIRS_PER_EXERCISE, items.length);
  const sets: LessonItem[][] = [];
  const seen = new Set<string>();
  for (
    let attempt = 0;
    attempt < 200 && sets.length < PRACTICE_MATCHING_COUNT;
    attempt += 1
  ) {
    const picked = shuffleSeeded(items, `${topicId}:match:${attempt}`).slice(
      0,
      size,
    );
    const trs = new Set(picked.map((item) => item.tr.toLocaleLowerCase("tr")));
    if (trs.size < picked.length) {
      continue;
    }
    const key = picked
      .map((item) => item.key)
      .sort()
      .join(",");
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    sets.push(picked);
  }
  return sets.map((set, index) => ({
    id: `${topicId}-match-${index + 1}`,
    subtopicId: set[0]!.subtopicId,
    type: "matching",
    prompt: prompts[index % prompts.length]!,
    pairs: set.map((item) => ({ left: item.en, right: item.tr })),
  }));
}

function buildCrossword(
  items: LessonItem[],
  topicId: string,
): CrosswordExercise[] {
  const clues: Array<{ answer: string; text: string; subtopicId: string }> = [];
  const used = new Set<string>();
  for (const item of items.filter((value) => value.sentence)) {
    for (const segment of item.segments) {
      if (!/^[A-Za-z]{2,14}$/.test(segment.text)) {
        continue;
      }
      const answer = segment.text.toUpperCase();
      if (used.has(answer)) {
        continue;
      }
      used.add(answer);
      clues.push({
        answer,
        text: `${blankOut(item, segment, true)} ("${item.tr}")`,
        subtopicId: item.subtopicId,
      });
    }
  }
  const picked = shuffleSeeded(clues, `${topicId}:cw`).slice(
    0,
    PRACTICE_CROSSWORD_CLUE_COUNT,
  );
  if (picked.length < 3) {
    return [];
  }
  return [
    {
      id: `${topicId}-cw-1`,
      subtopicId: picked[0]!.subtopicId,
      type: "crossword",
      rows: picked.length,
      cols: Math.max(5, ...picked.map((clue) => clue.answer.length)),
      clues: picked.map((clue, index) => ({
        number: index + 1,
        direction: "across",
        text: clue.text,
        answer: clue.answer,
        row: index,
        col: 0,
      })),
    },
  ];
}

export type GeneratedPractice = {
  exercisesMultipleChoice: MultipleChoiceExercise[];
  exercisesFillBlank: FillBlankExercise[];
  exercisesTrueFalse: TrueFalseExercise[];
  exercisesMatching: MatchingExercise[];
  exercisesCrossword: CrosswordExercise[];
  exercisesListening: ListeningExercise[];
  test: TopicTestItem[];
};

export function buildLessonPractice(content: TopicContent): GeneratedPractice {
  const id = content.topicId;
  const items = collectItems(content);
  const mc = allocate(
    mcCandidates(items, id),
    TEST_TARGET.multiple_choice,
    `${id}:mc`,
    `${id}-mc`,
    `test-${id}-mc`,
  );
  const fb = allocate(
    fbCandidates(items),
    TEST_TARGET.fill_blank,
    `${id}:fb`,
    `${id}-fb`,
    `test-${id}-fb`,
  );
  const tf = allocate(
    tfCandidates(items, id),
    TEST_TARGET.true_false,
    `${id}:tf`,
    `${id}-tf`,
    `test-${id}-tf`,
  );
  const ls = allocate(
    listeningCandidates(items),
    TEST_TARGET.listening,
    `${id}:ls`,
    `${id}-listen`,
    `test-${id}-listen`,
  );
  return {
    exercisesMultipleChoice: mc.practice,
    exercisesFillBlank: fb.practice,
    exercisesTrueFalse: tf.practice,
    exercisesMatching: buildMatching(items, id),
    exercisesCrossword: buildCrossword(items, id),
    exercisesListening: ls.practice,
    test: [...mc.test, ...fb.test, ...tf.test, ...ls.test],
  };
}
