"use client";

import { useEffect, useRef } from "react";
import type { ExercisePointsScope } from "@/hooks/useCorrectAnswerXpAward";
import { recordGrammarScopeCorrectAnswer } from "@/lib/points/correctAnswerMetricAward";

type UseCorrectAnswerMetricAwardParams = {
  scope?: ExercisePointsScope;
  exerciseId: string;
  isCorrect: boolean;
  active: boolean;
};

export function useCorrectAnswerMetricAward({
  scope,
  exerciseId,
  isCorrect,
  active,
}: UseCorrectAnswerMetricAwardParams): void {
  const inflightRef = useRef<string | null>(null);

  useEffect(() => {
    if (!active || !isCorrect || !scope || !exerciseId) {
      return;
    }
    const key = `${scope.topicId ?? ""}:${scope.vocabularyCategoryId ?? ""}:${scope.exerciseType}:${scope.topicQuizPart ?? ""}:${exerciseId}`;
    if (inflightRef.current === key) {
      return;
    }
    inflightRef.current = key;
    void recordGrammarScopeCorrectAnswer(scope, exerciseId);
  }, [active, exerciseId, isCorrect, scope]);
}
