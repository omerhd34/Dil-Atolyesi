"use client";

import { useEffect, useState } from "react";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import {
  computeLearningStepState,
  type LearningStep,
  type LearningStepState,
} from "@/lib/grammar/learningPath";
import { LEVEL_EXAM_PROGRESS_EVENT } from "@/lib/levelExamProgressStorage";
import { TOPIC_EXAM_DRAFT_EVENT } from "@/lib/topicExamDraftStorage";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";

const REFRESH_EVENTS = [
  TOPIC_PROGRESS_CHANGED_EVENT,
  TOPIC_EXAM_DRAFT_EVENT,
  EXERCISE_DRAFT_EVENT,
  LEVEL_EXAM_PROGRESS_EVENT,
  "storage",
] as const;

const EMPTY_STATES: Record<string, LearningStepState> = {};

export function useLearningPathProgress(
  steps: readonly LearningStep[],
  levelExamPassed: boolean,
): Record<string, LearningStepState> {
  const [states, setStates] = useState(EMPTY_STATES);

  useEffect(() => {
    function refresh() {
      setStates(
        Object.fromEntries(
          steps.map((step) => [
            step.key,
            computeLearningStepState(step, levelExamPassed),
          ]),
        ),
      );
    }

    refresh();
    for (const event of REFRESH_EVENTS) {
      window.addEventListener(event, refresh);
    }

    return () => {
      for (const event of REFRESH_EVENTS) {
        window.removeEventListener(event, refresh);
      }
    };
  }, [steps, levelExamPassed]);

  return states;
}
