"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  VOCABULARY_WORDS_TIME_CHANGED_EVENT,
  canOpenVocabularyExercises,
} from "@/lib/vocabularyWordsTimeStorage";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(VOCABULARY_WORDS_TIME_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(VOCABULARY_WORDS_TIME_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getServerSnapshot(): null {
  return null;
}

export function useVocabularyWordsTimeDone(categoryId: string): boolean | null {
  const getSnapshot = useCallback(
    () => canOpenVocabularyExercises(categoryId),
    [categoryId],
  );
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
