import type { VocabularyWord } from "@/data/vocabulary";
import type {
  CrosswordClue,
  CrosswordExercise,
  FillBlankExercise,
  ListeningExercise,
  MatchingExercise,
  MultipleChoiceExercise,
  TopicExercise,
  TrueFalseExercise,
} from "@/data/grammar/types";
import { shuffleSeeded } from "@/lib/seededRandom";
import { testT } from "@/lib/i18n/testTranslator";
import { routing, type AppLocale } from "@/i18n/routing";

function pickDistractors(
  words: VocabularyWord[],
  excludeId: string,
  count: number,
  field: "en" | "tr",
  seed: string,
): string[] {
  const pool = shuffleSeeded(
    words.filter((word) => word.id !== excludeId).map((word) => word[field]),
    seed,
  );
  return pool.slice(0, count);
}

export function generateMultipleChoiceExercises(
  words: VocabularyWord[],
  categoryId: string,
  pool: VocabularyWord[] = words,
  locale: AppLocale = routing.defaultLocale,
): MultipleChoiceExercise[] {
  if (pool.length < 2 || words.length === 0) {
    return [];
  }

  return words.map((word) => {
    const distractors = pickDistractors(
      pool,
      word.id,
      3,
      "en",
      `${categoryId}:${word.id}:mc-en`,
    );
    while (distractors.length < 3) {
      distractors.push(`Option ${distractors.length + 1}`);
    }

    const options = shuffleSeeded(
      [word.en, ...distractors.slice(0, 3)],
      `${categoryId}:${word.id}:mc-options`,
    );
    const correctIndex = options.indexOf(word.en);

    return {
      id: `vocab-mc-${categoryId}-${word.id}`,
      subtopicId: categoryId,
      type: "multiple_choice",
      prompt: testT(locale, "translateWord", { word: word.tr }),
      options,
      correctIndex,
    };
  });
}

export function generateFillBlankExercises(
  words: VocabularyWord[],
  categoryId: string,
  locale: AppLocale = routing.defaultLocale,
): FillBlankExercise[] {
  return words.map((word) => ({
    id: `vocab-fb-${categoryId}-${word.id}`,
    subtopicId: categoryId,
    type: "fill_blank",
    prompt: testT(locale, "translateWord", { word: word.tr }),
    answer: word.en,
    acceptedAnswers: [word.en.toLowerCase()],
  }));
}

export function generateListeningExercises(
  words: VocabularyWord[],
  categoryId: string,
  locale: AppLocale = routing.defaultLocale,
): ListeningExercise[] {
  if (words.length === 0) {
    return [];
  }

  return words.map((word) => ({
    id: `vocab-listen-${categoryId}-${word.id}`,
    subtopicId: categoryId,
    type: "listening",
    prompt: testT(locale, "listenWord"),
    speakText: word.en,
    answer: word.en,
    acceptedAnswers: [word.en.toLowerCase()],
  }));
}

type PlacedWord = {
  word: VocabularyWord;
  row: number;
  col: number;
  direction: "across" | "down";
  number: number;
};

function normalizeCrosswordAnswer(value: string): string {
  return value.replace(/[^a-zA-Z]/g, "").toUpperCase();
}

function canPlace(
  grid: Array<Array<string | null>>,
  answer: string,
  row: number,
  col: number,
  direction: "across" | "down",
  requireOverlap: boolean,
): boolean {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  let overlaps = 0;

  for (let i = 0; i < answer.length; i += 1) {
    const r = direction === "across" ? row : row + i;
    const c = direction === "across" ? col + i : col;
    if (r < 0 || c < 0 || r >= rows || c >= cols) {
      return false;
    }

    const existing = grid[r]?.[c];
    const letter = answer[i]!;
    if (existing && existing !== letter) {
      return false;
    }
    if (existing === letter) {
      overlaps += 1;
    }
  }

  return requireOverlap ? overlaps > 0 : true;
}

function placeWord(
  grid: Array<Array<string | null>>,
  answer: string,
  row: number,
  col: number,
  direction: "across" | "down",
) {
  for (let i = 0; i < answer.length; i += 1) {
    const r = direction === "across" ? row : row + i;
    const c = direction === "across" ? col + i : col;
    grid[r]![c] = answer[i]!;
  }
}

export type CrosswordGenerateOptions = {
  maxWords?: number;
  minGridSize?: number;
  maxGridSize?: number;
  gridPadding?: number;
};

export function generateCrosswordExercise(
  words: VocabularyWord[],
  categoryId: string,
  options?: CrosswordGenerateOptions,
): CrosswordExercise | null {
  const maxWords = options?.maxWords ?? 8;
  const minGridSize = options?.minGridSize ?? 10;
  const maxGridSize = options?.maxGridSize ?? 16;
  const gridPadding = options?.gridPadding ?? 4;

  const candidates = words
    .map((word) => ({
      word,
      answer: normalizeCrosswordAnswer(word.en),
    }))
    .filter((item) => item.answer.length >= 3)
    .sort((a, b) => b.answer.length - a.answer.length)
    .slice(0, maxWords);

  if (candidates.length < 3) {
    return null;
  }

  const size = Math.min(
    maxGridSize,
    Math.max(
      minGridSize,
      Math.max(...candidates.map((item) => item.answer.length)) + gridPadding,
    ),
  );
  const grid: Array<Array<string | null>> = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null),
  );

  const placed: PlacedWord[] = [];
  const first = candidates[0]!;
  const startCol = Math.max(0, Math.floor((size - first.answer.length) / 2));
  const startRow = Math.floor(size / 2);
  placeWord(grid, first.answer, startRow, startCol, "across");
  placed.push({
    word: first.word,
    row: startRow,
    col: startCol,
    direction: "across",
    number: 1,
  });

  let nextNumber = 2;

  for (const candidate of candidates.slice(1)) {
    let placedWord: PlacedWord | null = null;

    outer: for (
      let letterIndex = 0;
      letterIndex < candidate.answer.length;
      letterIndex += 1
    ) {
      const letter = candidate.answer[letterIndex]!;

      for (let row = 0; row < size; row += 1) {
        for (let col = 0; col < size; col += 1) {
          if (grid[row]?.[col] !== letter) {
            continue;
          }

          for (const direction of ["down", "across"] as const) {
            const startRowPos =
              direction === "across" ? row : row - letterIndex;
            const startColPos =
              direction === "across" ? col - letterIndex : col;

            if (
              !canPlace(
                grid,
                candidate.answer,
                startRowPos,
                startColPos,
                direction,
                true,
              )
            ) {
              continue;
            }

            placeWord(
              grid,
              candidate.answer,
              startRowPos,
              startColPos,
              direction,
            );
            placedWord = {
              word: candidate.word,
              row: startRowPos,
              col: startColPos,
              direction,
              number: nextNumber,
            };
            nextNumber += 1;
            break outer;
          }
        }
      }
    }

    if (placedWord) {
      placed.push(placedWord);
    }
  }

  if (placed.length < 3) {
    return null;
  }

  let minRow = size;
  let maxRow = 0;
  let minCol = size;
  let maxCol = 0;
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (grid[row]?.[col]) {
        minRow = Math.min(minRow, row);
        maxRow = Math.max(maxRow, row);
        minCol = Math.min(minCol, col);
        maxCol = Math.max(maxCol, col);
      }
    }
  }

  const clues: CrosswordClue[] = placed.map((item) => ({
    number: item.number,
    direction: item.direction,
    text: item.word.tr,
    answer: normalizeCrosswordAnswer(item.word.en),
    row: item.row - minRow,
    col: item.col - minCol,
  }));

  return {
    id: `vocab-cw-${categoryId}`,
    subtopicId: categoryId,
    type: "crossword",
    rows: maxRow - minRow + 1,
    cols: maxCol - minCol + 1,
    clues,
  };
}

export function generateVocabularyMatchingExercise(
  words: VocabularyWord[],
  categoryId: string,
  locale: AppLocale = routing.defaultLocale,
): MatchingExercise | null {
  if (words.length < 3) {
    return null;
  }

  const selected = shuffleSeeded(
    words,
    `${categoryId}:vocab-match-pairs`,
  ).slice(0, Math.min(10, words.length));

  return {
    id: `vocab-match-${categoryId}`,
    subtopicId: categoryId,
    type: "matching",
    prompt: testT(locale, "matchWords"),
    pairs: selected.map((word) => ({ left: word.en, right: word.tr })),
  };
}

export function generateVocabularyTrueFalseExercises(
  words: VocabularyWord[],
  categoryId: string,
  pool: VocabularyWord[] = words,
  locale: AppLocale = routing.defaultLocale,
): TrueFalseExercise[] {
  if (words.length === 0) {
    return [];
  }

  return words.map((word) => {
    const distractor = pickDistractors(
      pool,
      word.id,
      1,
      "tr",
      `${categoryId}:${word.id}:tf-tr`,
    )[0];
    const incorrectTr = distractor ?? testT(locale, "notMeaning", { word: word.tr });
    const useCorrectMeaning = word.id.length % 2 === 0;
    const displayedTr = useCorrectMeaning ? word.tr : incorrectTr;

    return {
      id: `vocab-tf-${categoryId}-${word.id}`,
      subtopicId: categoryId,
      type: "true_false",
      prompt: testT(locale, "meaningStatement", { en: word.en, tr: displayedTr }),
      options: [testT(locale, "true"), testT(locale, "false")],
      correctIndex: useCorrectMeaning ? 0 : 1,
    };
  });
}

export function generateVocabularyExercises(
  words: VocabularyWord[],
  categoryId: string,
  pool: VocabularyWord[] = words,
  locale: AppLocale = routing.defaultLocale,
): TopicExercise[] {
  const exercises: TopicExercise[] = [
    ...generateMultipleChoiceExercises(words, categoryId, pool, locale),
    ...generateFillBlankExercises(words, categoryId, locale),
    ...generateListeningExercises(words, categoryId, locale),
    ...generateVocabularyTrueFalseExercises(words, categoryId, pool, locale),
  ];

  const matching = generateVocabularyMatchingExercise(
    words,
    categoryId,
    locale,
  );
  if (matching) {
    exercises.push(matching);
  }

  const crossword = generateCrosswordExercise(words, categoryId);
  if (crossword) {
    exercises.push(crossword);
  }

  return exercises;
}
