import type { VocabularyWord } from "@/data/vocabulary";
import { getVocabularyWordById, vocabularyCategories } from "@/data/vocabulary";
import { AppError } from "@/lib/server/AppError";
import { getPrisma } from "@/lib/server/prisma";
import { withMetricCorrectCount } from "@/lib/points/completionSourceKey";
import { awardPoints } from "@/lib/server/points/service";
import {
  awardVocabularySectionIfComplete,
  releaseLearnSelections,
} from "@/lib/server/vocabulary/service";
import {
  ALLOW_EARLY_VOCABULARY_QUIZ,
  VOCABULARY_QUIZ_DUE_MS,
} from "@/lib/vocabularyLimits";
import type { VocabularyQuizType } from "@/lib/vocabulary/generateQuizQuestions";
import { vocabularyQuizTrueFalseAnswer } from "@/lib/vocabulary/vocabularyQuizTrueFalse";
import { serverT } from "@/lib/server/serverMessages";

export type { VocabularyQuizType };

export type VocabularyQuizTypeProgress = {
  multiple_choice: boolean;
  fill_blank: boolean;
  true_false: boolean;
  listening: boolean;
};

export type VocabularyQuizWord = {
  id: string;
  en: string;
  tr: string;
  passed: VocabularyQuizTypeProgress;
};

export type VocabularyQuizQuestion = {
  wordId: string;
  prompt: string;
  options: string[];
};

export type VocabularyQuizPayload = {
  dueCount: number;
  words: VocabularyQuizWord[];
  questions: VocabularyQuizQuestion[];
  nextDueAt: string | null;
  earlyAccess: boolean;
  typeCounts: Record<VocabularyQuizType, number>;
};

export type VocabularyQuizAnswerPayload = {
  correct: boolean;
  expected: string;
  status: "KNOWN" | "LEARNING";
  dueCount: number;
  newlyKnown: boolean;
  passed: VocabularyQuizTypeProgress;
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
  return new Date(now.getTime() - VOCABULARY_QUIZ_DUE_MS);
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

export function isVocabularyQuizAnswerCorrect(
  word: Pick<VocabularyWord, "id" | "en" | "tr">,
  answer: string,
  quizType: VocabularyQuizType,
): boolean {
  const normalized = normalizeComparable(answer);

  if (quizType === "true_false") {
    const expected = vocabularyQuizTrueFalseAnswer(word.id);
    return normalized === normalizeComparable(expected);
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
}): VocabularyQuizTypeProgress {
  return {
    multiple_choice: Boolean(row.passedMultipleChoice),
    fill_blank: Boolean(row.passedFillBlank),
    true_false: Boolean(row.passedTrueFalse),
    listening: Boolean(row.passedListening),
  };
}

function countRemainingByType(
  words: VocabularyQuizWord[],
): Record<VocabularyQuizType, number> {
  return {
    multiple_choice: words.filter((word) => !word.passed.multiple_choice)
      .length,
    fill_blank: words.filter((word) => !word.passed.fill_blank).length,
    true_false: words.filter((word) => !word.passed.true_false).length,
    listening: words.filter((word) => !word.passed.listening).length,
  };
}

export async function getVocabularyQuizForUser(
  userId: string,
): Promise<VocabularyQuizPayload> {
  const prisma = getPrisma();
  const threshold = dueThreshold();
  const earlyAccess = ALLOW_EARLY_VOCABULARY_QUIZ;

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
  const words: VocabularyQuizWord[] = [];
  const questions: VocabularyQuizQuestion[] = [];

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
      prompt: serverT("vocabulary.quizPrompt", { word: found.word.tr }),
      options,
    });
  }

  const nextDueAt =
    waiting?.studyStartedAt != null
      ? new Date(
          waiting.studyStartedAt.getTime() + VOCABULARY_QUIZ_DUE_MS,
        ).toISOString()
      : null;

  return {
    dueCount: words.length,
    words,
    questions,
    nextDueAt,
    earlyAccess,
    typeCounts: countRemainingByType(words),
  };
}

export async function answerVocabularyQuizQuestion(
  userId: string,
  wordId: string,
  answer: string,
  quizType: VocabularyQuizType,
): Promise<VocabularyQuizAnswerPayload> {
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
    },
  });

  if (!existing || existing.status !== "LEARNING") {
    throw new AppError(serverT("vocabulary.notInQuiz"), 400, "NOT_IN_QUIZ");
  }

  if (!ALLOW_EARLY_VOCABULARY_QUIZ) {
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

  const correct = isVocabularyQuizAnswerCorrect(found.word, answer, quizType);
  let passed = toPassed(existing);
  let newlyKnown = false;
  let status: "KNOWN" | "LEARNING" = "LEARNING";
  let xpAwarded: number | undefined;

  if (correct) {
    const newlyPassedType = !passed[quizType];
    passed = {
      ...passed,
      [quizType]: true,
    };

    newlyKnown = false;
    status = "LEARNING";

    await awardPoints(
      userId,
      "VOCABULARY_CORRECT_ANSWER",
      `vocab:answer:${wordId}:${quizType}`,
    );

    await prisma.userVocabularyWord.update({
      where: { id: existing.id },
      data: {
        status,
        passedMultipleChoice: passed.multiple_choice,
        passedFillBlank: passed.fill_blank,
        passedTrueFalse: passed.true_false,
        passedListening: passed.listening,
      },
    });
  }

  const quiz = await getVocabularyQuizForUser(userId);

  if (quiz.dueCount === 0 && quiz.words.length > 0) {
    const batchKey = `vocab:quiz-complete:${quiz.words
      .map((word) => word.id)
      .sort()
      .join(",")}`.slice(0, 191);
    const totalCorrectTypes = quiz.words.reduce((sum, word) => {
      const passedTypes = Object.values(word.passed).filter(Boolean).length;
      return sum + passedTypes;
    }, 0);
    const xpResult = await awardPoints(
      userId,
      "VOCABULARY_QUIZ_COMPLETE",
      withMetricCorrectCount(batchKey, totalCorrectTypes),
    );
    if (xpResult.awarded) {
      xpAwarded = xpResult.amount;
    }
  }

  return {
    correct,
    expected:
      quizType === "true_false"
        ? vocabularyQuizTrueFalseAnswer(wordId)
        : found.word.en,
    status,
    dueCount: quiz.dueCount,
    newlyKnown,
    passed,
    ...(xpAwarded !== undefined ? { xpAwarded } : {}),
  };
}

export async function completeVocabularyQuiz(
  userId: string,
  wordIds: string[],
): Promise<{ knownCount: number; xpAwarded?: number }> {
  const uniqueIds = [...new Set(wordIds)];
  if (uniqueIds.length === 0) {
    return { knownCount: 0 };
  }

  const prisma = getPrisma();
  const rows = await prisma.userVocabularyWord.findMany({
    where: {
      userId,
      status: "LEARNING",
      wordId: { in: uniqueIds },
    },
    select: { id: true },
  });

  if (rows.length === 0) {
    return { knownCount: 0 };
  }

  const now = new Date();
  await prisma.userVocabularyWord.updateMany({
    where: { id: { in: rows.map((row) => row.id) } },
    data: {
      status: "KNOWN",
      statusSetAt: now,
      passedMultipleChoice: true,
      passedFillBlank: true,
      passedTrueFalse: true,
      passedListening: true,
    },
  });
  await releaseLearnSelections(userId, rows.length);

  const batchKey = `vocab:quiz-complete:${uniqueIds.sort().join(",")}`.slice(
    0,
    191,
  );
  const xpResult = await awardPoints(
    userId,
    "VOCABULARY_QUIZ_COMPLETE",
    withMetricCorrectCount(batchKey, uniqueIds.length * 4),
  );

  const categoryIds = new Set<string>();
  for (const wordId of uniqueIds) {
    const found = getVocabularyWordById(wordId);
    if (found?.category.id) {
      categoryIds.add(found.category.id);
    }
  }
  let sectionXp = 0;
  for (const categoryId of categoryIds) {
    sectionXp += await awardVocabularySectionIfComplete(userId, categoryId);
  }
  const xpAwarded = (xpResult.awarded ? xpResult.amount : 0) + sectionXp;

  return {
    knownCount: rows.length,
    ...(xpAwarded > 0 ? { xpAwarded } : {}),
  };
}
