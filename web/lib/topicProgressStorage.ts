import { getTopicContent } from "@/data/grammar";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";
import type { ExerciseType } from "@/data/grammar/types";
import type { ExerciseCompleteOutcome } from "@/lib/exerciseCompleteOutcome";
import { didPassExerciseScore } from "@/lib/examPassThreshold";
import type { ExerciseSessionResult } from "@/hooks/useExerciseCompletionPoints";
import { awardPointsActivityAsync } from "@/lib/points/award";
import {
  GRAMMAR_LESSON_TIME_MINUTES,
  minutesToMs,
  resolveStudyMinutes,
} from "@/lib/points/xpAmounts";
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

export function getLessonViewRequiredMs(topicId: string): number {
  const minutes = resolveStudyMinutes(
    getTopicContent(topicId)?.viewMinutes,
    GRAMMAR_LESSON_TIME_MINUTES,
  );
  return minutesToMs(minutes);
}

export type TopicProgressRecord = {
  lessonViewed?: boolean;
  lessonViewMs?: number;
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

function normalizeRecord(record: TopicProgressRecord): TopicProgressRecord {
  if (record.lessonViewed && record.lessonViewMs === undefined) {
    return {
      ...record,
      lessonViewed: false,
      lessonViewMs: 0,
    };
  }
  return record;
}

export function getTopicProgressRecord(topicId: string): TopicProgressRecord {
  return normalizeRecord(readAll()[topicId] ?? {});
}

export function getTopicLessonViewMs(topicId: string): number {
  const requiredMs = getLessonViewRequiredMs(topicId);
  const record = getTopicProgressRecord(topicId);
  if (isLessonProgressEarned(record, requiredMs)) {
    return requiredMs;
  }
  return Math.max(0, record.lessonViewMs ?? 0);
}

export function getTopicLessonViewRemainingMs(topicId: string): number {
  const requiredMs = getLessonViewRequiredMs(topicId);
  return Math.max(0, requiredMs - getTopicLessonViewMs(topicId));
}

export type LessonViewTickResult = {
  complete: boolean;
  newlyCompleted: boolean;
};

export function addTopicLessonViewMs(
  topicId: string,
  deltaMs: number,
): LessonViewTickResult {
  const requiredMs = getLessonViewRequiredMs(topicId);
  if (deltaMs <= 0) {
    const complete = isLessonProgressEarned(
      getTopicProgressRecord(topicId),
      requiredMs,
    );
    return { complete, newlyCompleted: false };
  }

  const all = readAll();
  const current = normalizeRecord(all[topicId] ?? {});
  const wasEarned = isLessonProgressEarned(current, requiredMs);
  if (wasEarned) {
    return { complete: true, newlyCompleted: false };
  }

  const wasTopicPercent = grammarTopicPercent(topicId);
  const nextMs = Math.min(requiredMs, (current.lessonViewMs ?? 0) + deltaMs);
  const lessonViewed = requiredMs <= 0 || nextMs >= requiredMs;
  const newlyCompleted = !wasEarned && lessonViewed;

  writeAll({
    ...all,
    [topicId]: {
      ...current,
      lessonViewMs: nextMs,
      lessonViewed,
    },
  });

  if (newlyCompleted) {
    noteGrammarTopicCompletion(topicId, wasTopicPercent);
  }

  return { complete: lessonViewed, newlyCompleted };
}

export function markTopicLessonViewed(topicId: string): boolean {
  const requiredMs = getLessonViewRequiredMs(topicId);
  const all = readAll();
  const current = normalizeRecord(all[topicId] ?? {});
  if (isLessonProgressEarned(current, requiredMs)) {
    return false;
  }
  const wasTopicPercent = grammarTopicPercent(topicId);
  writeAll({
    ...all,
    [topicId]: {
      ...current,
      lessonViewed: true,
      lessonViewMs: requiredMs,
    },
  });
  noteGrammarTopicCompletion(topicId, wasTopicPercent);
  return true;
}

export async function awardGrammarLessonTimePoints(
  topicId: string,
): Promise<ExerciseCompleteOutcome> {
  const result = await awardPointsActivityAsync(
    "GRAMMAR_LESSON_TIME",
    `grammar:lesson:${topicId}`,
  );
  if (result?.awarded && result.amount > 0) {
    return { pointsEarned: result.amount };
  }
  if (result && !result.awarded) {
    return { pointsAlreadyCounted: true };
  }
  return {};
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

function hasLessonViewTime(
  record: TopicProgressRecord,
  requiredMs: number,
): boolean {
  if (requiredMs <= 0) {
    return record.lessonViewed === true;
  }
  return (record.lessonViewMs ?? 0) >= requiredMs;
}

function isLessonProgressEarned(
  record: TopicProgressRecord,
  requiredMs: number,
): boolean {
  return hasLessonViewTime(record, requiredMs);
}

export function isLessonWaitWaivedByExam(topicId: string): boolean {
  const record = getTopicProgressRecord(topicId);
  if (record.examPassed !== true) {
    return false;
  }
  return !hasLessonViewTime(record, getLessonViewRequiredMs(topicId));
}

export function clearTopicProgressStorage(): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.removeItem(migrateLocalStorageKey(STORAGE_SUFFIX));
  emitChanged();
}
