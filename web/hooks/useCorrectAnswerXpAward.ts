"use client";

import { useEffect, useRef, useState } from "react";
import type { ExerciseType } from "@/data/grammar/types";
import {
  awardExerciseCorrectAnswer,
  type ExercisePointsScope,
} from "@/lib/points/exerciseAnswerAward";

type UseCorrectAnswerXpAwardParams = {
  scope: ExercisePointsScope | undefined;
  exerciseId: string;
  isCorrect: boolean;
  /** Doğru cevap diyalogu açık ve XP denenecek. */
  active: boolean;
};

/**
 * Doğru cevap başına sunucuya XP yazar (soru başına bir kez).
 * Dönen değer: verilen XP miktarı; 0 = daha önce verilmiş veya kayıt yok.
 */
export function useCorrectAnswerXpAward({
  scope,
  exerciseId,
  isCorrect,
  active,
}: UseCorrectAnswerXpAwardParams): number | null {
  const [earnedAmount, setEarnedAmount] = useState<number | null>(null);
  const inflightKeyRef = useRef<string | null>(null);

  useEffect(() => {
    setEarnedAmount(null);
    inflightKeyRef.current = null;
  }, [exerciseId]);

  useEffect(() => {
    if (!scope || !active || !isCorrect) {
      return;
    }

    const inflightKey = `${scope.topicId ?? ""}:${scope.vocabularyCategoryId ?? ""}:${scope.topicQuizPart ?? ""}:${scope.exerciseType}:${exerciseId}`;
    if (inflightKeyRef.current === inflightKey) {
      return;
    }
    inflightKeyRef.current = inflightKey;

    let cancelled = false;
    void (async () => {
      const result = await awardExerciseCorrectAnswer(scope, exerciseId);
      if (cancelled) {
        return;
      }
      if (result?.awarded && result.amount > 0) {
        setEarnedAmount(result.amount);
      } else {
        setEarnedAmount(0);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [active, exerciseId, isCorrect, scope]);

  return earnedAmount;
}

export type ExercisePointsContextProps = {
  pointsScope?: ExercisePointsScope;
  resolveExerciseType?: (exerciseType: ExerciseType) => ExerciseType;
};

export function scopeForExercise(
  base: ExercisePointsScope | undefined,
  itemType: ExerciseType,
): ExercisePointsScope | undefined {
  if (!base) {
    return undefined;
  }
  return { ...base, exerciseType: itemType };
}
export { ExercisePointsScope };
