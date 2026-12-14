export type LastVocabularyTestResult = {
  score: number;
  correct: number;
  total: number;
  finishedAt: string;
};

import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";

const STORAGE_SUFFIX = "last-vocabulary-test";
export const TEST_RESULT_CHANGED_EVENT = clientStorageEvent(
  "test-result-changed",
);

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function emitChanged(): void {
  if (!canUseStorage()) {
    return;
  }
  window.dispatchEvent(new Event(TEST_RESULT_CHANGED_EVENT));
}

function isLastVocabularyTestResult(
  value: unknown,
): value is LastVocabularyTestResult {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.score === "number" &&
    typeof item.correct === "number" &&
    typeof item.total === "number" &&
    typeof item.finishedAt === "string"
  );
}

export function readLastVocabularyTestResult(): LastVocabularyTestResult | null {
  if (!canUseStorage()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return isLastVocabularyTestResult(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeLastVocabularyTestResult(
  result: LastVocabularyTestResult,
): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(STORAGE_SUFFIX),
    JSON.stringify(result),
  );
  emitChanged();
}

export function clearLastVocabularyTestResult(): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.removeItem(migrateLocalStorageKey(STORAGE_SUFFIX));
  emitChanged();
}
