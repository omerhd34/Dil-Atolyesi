"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import {
  areTopicExercisesComplete,
  getTopicProgressWeights,
} from "@/lib/topicCardProgress";
import { areGrammarTopicExercisesDone } from "@/lib/topicItemAccess";
import {
  isTopicExamPassed,
  TOPIC_PROGRESS_CHANGED_EVENT,
} from "@/lib/topicProgressStorage";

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

export function useGrammarExercisesDone(topicId: string): boolean | null {
  return useTopicCheck(topicId, areGrammarTopicExercisesDone);
}

function hasPendingExercises(topicId: string): boolean {
  return !areTopicExercisesComplete(topicId);
}

function hasPendingTest(topicId: string): boolean {
  return (
    getTopicProgressWeights(topicId).testPartCount > 0 &&
    !isTopicExamPassed(topicId)
  );
}

export function useGrammarPendingWork(topicId: string) {
  return {
    exercisesPending: useTopicCheck(topicId, hasPendingExercises) === true,
    testPending: useTopicCheck(topicId, hasPendingTest) === true,
  };
}
