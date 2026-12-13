import type { ExerciseCompleteOutcome } from "@/lib/exerciseCompleteOutcome";
import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";
import { getVocabularyCategoryById } from "@/data/vocabulary";
import { UNLOCK_ALL_CONTENT } from "@/lib/contentLocks";
import { awardPointsActivityAsync } from "@/lib/points/award";
import {
  minutesToMs,
  resolveStudyMinutes,
  VOCABULARY_WORDS_TIME_MINUTES,
} from "@/lib/points/xpAmounts";

export function getVocabularyWordsRequiredMs(categoryId: string): number {
  const minutes = resolveStudyMinutes(
    getVocabularyCategoryById(categoryId)?.viewMinutes,
    VOCABULARY_WORDS_TIME_MINUTES,
  );
  return minutesToMs(minutes);
}

const STORAGE_SUFFIX = "vocabulary-words-time";
export const VOCABULARY_WORDS_TIME_CHANGED_EVENT = clientStorageEvent(
  "vocabulary-words-time-changed",
);

type WordsTimeMap = Record<string, { viewMs?: number }>;

function canUseDom(): boolean {
  return typeof window !== "undefined";
}

function emitChanged(): void {
  if (!canUseDom()) {
    return;
  }
  window.dispatchEvent(new Event(VOCABULARY_WORDS_TIME_CHANGED_EVENT));
}

function readAll(): WordsTimeMap {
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
    return parsed as WordsTimeMap;
  } catch {
    return {};
  }
}

function writeAll(map: WordsTimeMap): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(STORAGE_SUFFIX),
    JSON.stringify(map),
  );
  emitChanged();
}

export function getVocabularyWordsViewMs(categoryId: string): number {
  const requiredMs = getVocabularyWordsRequiredMs(categoryId);
  const viewMs = readAll()[categoryId]?.viewMs ?? 0;
  return Math.min(requiredMs, Math.max(0, viewMs));
}

export function getVocabularyWordsViewRemainingMs(categoryId: string): number {
  const requiredMs = getVocabularyWordsRequiredMs(categoryId);
  return Math.max(0, requiredMs - getVocabularyWordsViewMs(categoryId));
}

export function isVocabularyWordsTimeEarned(categoryId: string): boolean {
  return getVocabularyWordsViewRemainingMs(categoryId) <= 0;
}

export function canOpenVocabularyExercises(categoryId: string): boolean {
  return UNLOCK_ALL_CONTENT || isVocabularyWordsTimeEarned(categoryId);
}

export type VocabularyWordsTimeTickResult = {
  complete: boolean;
  newlyCompleted: boolean;
};

export function addVocabularyWordsViewMs(
  categoryId: string,
  deltaMs: number,
): VocabularyWordsTimeTickResult {
  const requiredMs = getVocabularyWordsRequiredMs(categoryId);
  if (deltaMs <= 0) {
    return {
      complete: isVocabularyWordsTimeEarned(categoryId),
      newlyCompleted: false,
    };
  }

  const all = readAll();
  const current = all[categoryId] ?? {};
  const wasComplete = isVocabularyWordsTimeEarned(categoryId);
  if (wasComplete) {
    return { complete: true, newlyCompleted: false };
  }

  const nextMs = Math.min(requiredMs, (current.viewMs ?? 0) + deltaMs);
  const complete = nextMs >= requiredMs;
  const newlyCompleted = !wasComplete && complete;

  writeAll({
    ...all,
    [categoryId]: { viewMs: nextMs },
  });

  return { complete, newlyCompleted };
}

export async function awardVocabularyWordsTimePoints(
  categoryId: string,
): Promise<ExerciseCompleteOutcome> {
  const result = await awardPointsActivityAsync(
    "VOCABULARY_WORDS_TIME",
    `vocab:words-time:${categoryId}`,
  );
  if (result?.awarded && result.amount > 0) {
    return { pointsEarned: result.amount };
  }
  if (result && !result.awarded) {
    return { pointsAlreadyCounted: true };
  }
  return {};
}
