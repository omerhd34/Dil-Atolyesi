import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";
import type { ExerciseType } from "@/data/grammar/types";
import type { ExerciseCompleteOutcome } from "@/lib/exerciseCompleteOutcome";
import { didPassExerciseScore } from "@/lib/examPassThreshold";
import type { ExerciseSessionResult } from "@/hooks/useExerciseCompletionPoints";
import { awardPointsActivityAsync } from "@/lib/points/award";
import {
  grammarTopicPercent,
  noteGrammarTopicCompletion,
} from "@/lib/points/sectionStudyAward";
import "@/lib/topicCardProgress";
import { withMetricCorrectCount } from "@/lib/points/completionSourceKey";
import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";

const STORAGE_SUFFIX = "topic-progress";
export const TOPIC_PROGRESS_CHANGED_EVENT = clientStorageEvent(
  "topic-progress-changed",
);

export type TopicProgressRecord = {
  completedTypes?: ExerciseType[];
  examPassed?: boolean;
};

type TopicProgressMap = Record<string, TopicProgressRecord>;

function canUseDom(): boolean {
  return typeof window !== "undefined";
}

function emitChanged(): void {
  if (!canUseDom()) {
    return;
  }
  window.dispatchEvent(new Event(TOPIC_PROGRESS_CHANGED_EVENT));
}

function readAll(): TopicProgressMap {
  if (!canUseDom()) {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as TopicProgressMap;
  } catch {
    return {};
  }
}

function writeAll(map: TopicProgressMap): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(STORAGE_SUFFIX),
    JSON.stringify(map),
  );
  emitChanged();
}

export function getTopicProgressRecord(topicId: string): TopicProgressRecord {
  return readAll()[topicId] ?? {};
}

export function markTopicExerciseTypeCompleted(
  topicId: string,
  type: ExerciseType,
  session: ExerciseSessionResult,
): void {
  void completeTopicExerciseTypeForPoints(topicId, type, session);
}

export async function completeTopicExerciseTypeForPoints(
  topicId: string,
  type: ExerciseType,
  session: ExerciseSessionResult,
): Promise<ExerciseCompleteOutcome> {
  if (!didPassExerciseScore(session.correct, session.total)) {
    return { pointsBelowPassThreshold: true };
  }

  const all = readAll();
  const current = all[topicId] ?? {};
  const completed = new Set(current.completedTypes ?? []);
  if (completed.has(type)) {
    return { pointsAlreadyCounted: true };
  }
  const wasTopicPercent = grammarTopicPercent(topicId);
  completed.add(type);
  writeAll({
    ...all,
    [topicId]: {
      ...current,
      completedTypes: Array.from(completed),
    },
  });

  const sourceKey = withMetricCorrectCount(
    `grammar:exercise-type:${topicId}:${type}`,
    session.correct,
  );
  const result = await awardPointsActivityAsync(
    "GRAMMAR_EXERCISE",
    sourceKey,
    undefined,
    type,
    { showXpOverlay: true },
  );
  noteGrammarTopicCompletion(topicId, wasTopicPercent);
  if (result?.awarded && result.amount > 0) {
    return { pointsEarned: result.amount };
  }
  if (result && !result.awarded) {
    return { pointsAlreadyCounted: true };
  }
  return {};
}

export function unmarkTopicExerciseTypeCompleted(
  topicId: string,
  type: ExerciseType,
): void {
  const all = readAll();
  const current = all[topicId];
  const completed = current?.completedTypes ?? [];
  if (!completed.includes(type)) {
    return;
  }

  writeAll({
    ...all,
    [topicId]: {
      ...current,
      completedTypes: completed.filter((item) => item !== type),
    },
  });
}

export function isTopicExerciseTypeCompleted(
  topicId: string,
  type: ExerciseType,
): boolean {
  const completed = getTopicProgressRecord(topicId).completedTypes ?? [];
  return completed.includes(type);
}

export function getCompletedTopicExerciseTypes(
  topicId: string,
): ExerciseType[] {
  return getTopicProgressRecord(topicId).completedTypes ?? [];
}

export async function markTopicExamPassed(
  topicId: string,
  examResult?: { correct: number; total: number },
): Promise<ExerciseCompleteOutcome> {
  const all = readAll();
  const current = all[topicId] ?? {};
  const alreadyPassed = current.examPassed === true;
  const wasTopicPercent = grammarTopicPercent(topicId);
  if (!alreadyPassed) {
    writeAll({
      ...all,
      [topicId]: {
        ...current,
        examPassed: true,
      },
    });
  }

  const correct = examResult?.correct ?? 0;

  if (!isLevelExamTopicId(topicId)) {
    noteGrammarTopicCompletion(topicId, wasTopicPercent);
  }

  if (isLevelExamTopicId(topicId)) {
    const result = await awardPointsActivityAsync(
      "GRAMMAR_LEVEL_EXAM",
      withMetricCorrectCount(`grammar:level-exam:${topicId}`, correct),
    );
    if (result?.awarded && result.amount > 0) {
      return { pointsEarned: result.amount };
    }
    if (result && !result.awarded) {
      return { pointsAlreadyCounted: true };
    }
    return {};
  }

  const result = await awardPointsActivityAsync(
    "GRAMMAR_TOPIC_EXAM",
    withMetricCorrectCount(`grammar:topic-exam:${topicId}`, correct),
  );
  if (result?.awarded && result.amount > 0) {
    return { pointsEarned: result.amount };
  }
  if (result && !result.awarded) {
    return { pointsAlreadyCounted: true };
  }
  return {};
}

export function isTopicExamPassed(topicId: string): boolean {
  return getTopicProgressRecord(topicId).examPassed === true;
}

export function clearTopicProgressStorage(): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.removeItem(migrateLocalStorageKey(STORAGE_SUFFIX));
  emitChanged();
}
