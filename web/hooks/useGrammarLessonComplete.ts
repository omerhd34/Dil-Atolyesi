"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import {
  areGrammarTopicExercisesDone,
  isGrammarLessonTimeComplete,
} from "@/lib/topicItemAccess";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(TOPIC_PROGRESS_CHANGED_EVENT, onChange);
  window.addEventListener(EXERCISE_DRAFT_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(TOPIC_PROGRESS_CHANGED_EVENT, onChange);
    window.removeEventListener(EXERCISE_DRAFT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getServerSnapshot(): null {
  return null;
}

function useTopicCheck(
  topicId: string,
  check: (topicId: string) => boolean,
): boolean | null {
  const getSnapshot = useCallback(() => check(topicId), [check, topicId]);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useGrammarLessonComplete(topicId: string): boolean | null {
  return useTopicCheck(topicId, isGrammarLessonTimeComplete);
}

export function useGrammarExercisesDone(topicId: string): boolean | null {
  return useTopicCheck(topicId, areGrammarTopicExercisesDone);
}
