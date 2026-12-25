import type { VocabularyWord } from "@/data/vocabulary";
import { getVocabularyWordById, vocabularyCategories } from "@/data/vocabulary";
import { AppError } from "@/lib/server/AppError";
import { getPrisma } from "@/lib/server/prisma";
import { withMetricCorrectCount } from "@/lib/points/completionSourceKey";
import { awardPoints } from "@/lib/server/points/service";
import {
  awardVocabularySectionIfComplete,
  releaseLearnSelections,
  startPendingNotebookStudy,
} from "@/lib/server/vocabulary/service";
import {
  ALLOW_EARLY_VOCABULARY_TEST,
  VOCABULARY_PRACTICE_KNOWN_THRESHOLD,
  VOCABULARY_PRACTICE_MIN_WORDS,
  VOCABULARY_TEST_DUE_MS,
} from "@/lib/vocabularyLimits";
import type { VocabularyTestType } from "@/lib/vocabulary/generateTestQuestions";
import { vocabularyTestTrueFalseAnswer } from "@/lib/vocabulary/vocabularyTestTrueFalse";
import { routing } from "@/i18n/routing";
import { getRequestLocale } from "@/lib/server/requestLocale";
import { serverT } from "@/lib/server/serverMessages";

export type { VocabularyTestType };

export type VocabularyTestTypeProgress = {
  multiple_choice: boolean;
  fill_blank: boolean;
  true_false: boolean;
  listening: boolean;
};

export type VocabularyTestWord = {
  id: string;
  en: string;
  tr: string;
  passed: VocabularyTestTypeProgress;
  correctCount: number;
};

export type VocabularyTestQuestion = {
  wordId: string;
  prompt: string;
  options: string[];
};

export type VocabularyTestPayload = {
  dueCount: number;
  words: VocabularyTestWord[];
  questions: VocabularyTestQuestion[];
  nextDueAt: string | null;
  earlyAccess: boolean;
  typeCounts: Record<VocabularyTestType, number>;
  knownThreshold: number;
  practiceMinWords: number;
};

export type VocabularyTestAnswerPayload = {
  correct: boolean;
  expected: string;
  status: "KNOWN" | "LEARNING";
  dueCount: number;
  newlyKnown: boolean;
  passed: VocabularyTestTypeProgress;
  correctCount: number;
  knownThreshold: number;
  xpAwarded?: number;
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

function dueThreshold(now = new Date()): Date {
  return new Date(now.getTime() - VOCABULARY_TEST_DUE_MS);
}

function allEnglishPool(): string[] {
  return vocabularyCategories.flatMap((category) =>
    category.words.map((word) => word.en),
  );
}

function normalizeComparable(value: string): string {
  return value.trim().toLocaleLowerCase("tr-TR");
}

function normalizeEnglishAnswer(value: string): string {
  return value.replace(/[^a-zA-Z]/g, "").toLowerCase();
}

export function isVocabularyTestAnswerCorrect(
  word: Pick<VocabularyWord, "id" | "en" | "tr">,
  answer: string,
  testType: VocabularyTestType,
): boolean {
  const normalized = normalizeComparable(answer);

  if (testType === "true_false") {
    return routing.locales.some(
      (locale) =>
        normalized ===
        normalizeComparable(vocabularyTestTrueFalseAnswer(word.id, locale)),
    );
  }

  const normalizedEn = normalizeEnglishAnswer(answer);

  return (
    normalized === normalizeComparable(word.tr) ||
    normalized === normalizeComparable(word.en) ||
    normalizedEn === normalizeEnglishAnswer(word.en)
  );
}

function toPassed(row: {
  passedMultipleChoice?: boolean | null;
  passedFillBlank?: boolean | null;
  passedTrueFalse?: boolean | null;
  passedListening?: boolean | null;
}): VocabularyTestTypeProgress {
  return {
    multiple_choice: Boolean(row.passedMultipleChoice),
    fill_blank: Boolean(row.passedFillBlank),
    true_false: Boolean(row.passedTrueFalse),
    listening: Boolean(row.passedListening),
  };
}

function countRemainingByType(
  words: VocabularyTestWord[],
): Record<VocabularyTestType, number> {
  return {
    multiple_choice: words.filter((word) => !word.passed.multiple_choice)
      .length,
    fill_blank: words.filter((word) => !word.passed.fill_blank).length,
    true_false: words.filter((word) => !word.passed.true_false).length,
    listening: words.filter((word) => !word.passed.listening).length,
  };
}

export async function getVocabularyTestForUser(
  userId: string,
): Promise<VocabularyTestPayload> {
  await startPendingNotebookStudy(userId);
  const prisma = getPrisma();
  const threshold = dueThreshold();
  const earlyAccess = ALLOW_EARLY_VOCABULARY_TEST;

  const dueRows = await prisma.userVocabularyWord.findMany({
    where: {
      userId,
      status: "LEARNING",
      studyStartedAt: earlyAccess ? { not: null } : { lte: threshold },
    },
    orderBy: { studyStartedAt: "asc" },
    select: {
      wordId: true,
      studyStartedAt: true,
      passedMultipleChoice: true,
      passedFillBlank: true,
      passedTrueFalse: true,
      passedListening: true,
      practiceCorrectCount: true,
    },
  });

  const waiting = earlyAccess
    ? null
    : await prisma.userVocabularyWord.findFirst({
        where: {
          userId,
          status: "LEARNING",
          studyStartedAt: { gt: threshold },
        },
        orderBy: { studyStartedAt: "asc" },
        select: { studyStartedAt: true },
      });

  const pool = allEnglishPool();
  const words: VocabularyTestWord[] = [];
  const questions: VocabularyTestQuestion[] = [];

  for (const row of dueRows) {
    const found = getVocabularyWordById(row.wordId);
    if (!found) {
      continue;
    }

    const passed = toPassed(row);
    words.push({
      id: found.word.id,
      en: found.word.en,
      tr: found.word.tr,
      passed,
      correctCount: row.practiceCorrectCount,
    });

    const distractors = shuffle(
      pool.filter((item) => item !== found.word.en),
    ).slice(0, 3);

    while (distractors.length < 3) {
      distractors.push(`Option ${distractors.length + 1}`);
    }

    const options = shuffle([found.word.en, ...distractors.slice(0, 3)]);

    questions.push({
      wordId: found.word.id,
      prompt: serverT("vocabulary.testPrompt", { word: found.word.tr }),
      options,
    });
  }

  const nextDueAt =
    waiting?.studyStartedAt != null
      ? new Date(
          waiting.studyStartedAt.getTime() + VOCABULARY_TEST_DUE_MS,
        ).toISOString()
      : null;

  return {
    dueCount: words.length,
    words,
    questions,
    nextDueAt,
    earlyAccess,
    typeCounts: countRemainingByType(words),
    knownThreshold: VOCABULARY_PRACTICE_KNOWN_THRESHOLD,
    practiceMinWords: VOCABULARY_PRACTICE_MIN_WORDS,
  };
}

export async function answerVocabularyTestQuestion(
  userId: string,
  wordId: string,
  answer: string,
  testType: VocabularyTestType,
): Promise<VocabularyTestAnswerPayload> {
  const found = getVocabularyWordById(wordId);
  if (!found) {
    throw new AppError(serverT("vocabulary.wordNotFound"), 404, "NOT_FOUND");
  }

  const prisma = getPrisma();
  const existing = await prisma.userVocabularyWord.findUnique({
    where: {
      userId_wordId: { userId, wordId },
    },
    select: {
      id: true,
      status: true,
      studyStartedAt: true,
      passedMultipleChoice: true,
      passedFillBlank: true,
      passedTrueFalse: true,
      passedListening: true,
      practiceCorrectCount: true,
    },
  });

  if (!existing || existing.status !== "LEARNING") {
    throw new AppError(serverT("vocabulary.notInTest"), 400, "NOT_IN_TEST");
  }

  if (!ALLOW_EARLY_VOCABULARY_TEST) {
    const threshold = dueThreshold();
    if (
      !existing.studyStartedAt ||
      existing.studyStartedAt.getTime() > threshold.getTime()
    ) {
      throw new AppError(serverT("vocabulary.notDue"), 400, "NOT_DUE");
    }
  } else if (!existing.studyStartedAt) {
    throw new AppError(serverT("vocabulary.notDue"), 400, "NOT_DUE");
  }

  await prisma.user.update({
    where: { id: userId },
    data: { vocabularyTestLastAnsweredAt: new Date() },
  });

  const correct = isVocabularyTestAnswerCorrect(found.word, answer, testType);
  let passed = toPassed(existing);
  let newlyKnown = false;
  let status: "KNOWN" | "LEARNING" = "LEARNING";
  let xpAwarded: number | undefined;

  let correctCount = existing.practiceCorrectCount;

  if (correct) {
    passed = {
      ...passed,
      [testType]: true,
    };
    correctCount += 1;
    newlyKnown = correctCount >= VOCABULARY_PRACTICE_KNOWN_THRESHOLD;
    status = newlyKnown ? "KNOWN" : "LEARNING";

    await awardPoints(
      userId,
      "VOCABULARY_CORRECT_ANSWER",
      `vocab:answer:${wordId}:${testType}`,
    );

    await prisma.userVocabularyWord.update({
      where: { id: existing.id },
      data: {
        status,
        ...(newlyKnown ? { statusSetAt: new Date() } : {}),
        practiceCorrectCount: correctCount,
        passedMultipleChoice: passed.multiple_choice,
        passedFillBlank: passed.fill_blank,
        passedTrueFalse: passed.true_false,
        passedListening: passed.listening,
      },
    });

    if (newlyKnown) {
      xpAwarded = await promoteWordToKnown(userId, wordId, found.category.id);
    }
  }

  const test = await getVocabularyTestForUser(userId);

  if (test.dueCount === 0 && test.words.length > 0) {
    const batchKey = `vocab:test-complete:${test.words
      .map((word) => word.id)
      .sort()
      .join(",")}`.slice(0, 191);
    const totalCorrectTypes = test.words.reduce((sum, word) => {
      const passedTypes = Object.values(word.passed).filter(Boolean).length;
      return sum + passedTypes;
    }, 0);
    const xpResult = await awardPoints(
      userId,
      "VOCABULARY_TEST_COMPLETE",
      withMetricCorrectCount(batchKey, totalCorrectTypes),
    );
    if (xpResult.awarded) {
      xpAwarded = (xpAwarded ?? 0) + xpResult.amount;
    }
  }

  return {
    correct,
    expected:
      testType === "true_false"
        ? vocabularyTestTrueFalseAnswer(wordId, getRequestLocale())
        : found.word.en,
    status,
    dueCount: test.dueCount,
    newlyKnown,
    passed,
    correctCount,
    knownThreshold: VOCABULARY_PRACTICE_KNOWN_THRESHOLD,
    ...(xpAwarded ? { xpAwarded } : {}),
  };
}

/** Kelime bilinenlere geçince öğrenme hakkını geri verir ve XP dağıtır. */
async function promoteWordToKnown(
  userId: string,
  wordId: string,
  categoryId: string,
): Promise<number | undefined> {
  await releaseLearnSelections(userId, 1);

  let xp = 0;
  const learnResult = await awardPoints(
    userId,
    "VOCABULARY_LEARN",
    `vocab:learn:${wordId}`,
  );
  if (learnResult.awarded) {
    xp += learnResult.amount;
  }
  xp += await awardVocabularySectionIfComplete(userId, categoryId);
  return xp > 0 ? xp : undefined;
}
