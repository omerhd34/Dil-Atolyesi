"use client";

import { useEffect } from "react";
import { useVocabularyLearnQuotaQuery } from "@/store/api";
import { useCountdown } from "@/hooks/useCountdown";
import {
  BYPASS_LEARN_WORD_LOCK,
  LEARN_WORD_PERIOD_LIMIT,
} from "@/lib/vocabularyLimits";

export function VocabularyLearnQuotaBanner() {
  const { data, refetch } = useVocabularyLearnQuotaQuery();

  const lockedUntil = data?.lockedUntil ?? null;
  const remainingMs = useCountdown(lockedUntil);

  useEffect(() => {
    if (lockedUntil && remainingMs === 0) {
      void refetch();
    }
  }, [lockedUntil, remainingMs, refetch]);

  return null;
}

export function useVocabularyLearnLimitReached(): boolean {
  const { data } = useVocabularyLearnQuotaQuery();
  const selected =
    data?.learningSelectedInPeriod ?? data?.learningSelectedToday ?? 0;
  const learnLimit =
    data?.learnLimit ?? data?.dailyLearnLimit ?? LEARN_WORD_PERIOD_LIMIT;
  const remainingMs = useCountdown(data?.lockedUntil);
  const isLocked =
    !BYPASS_LEARN_WORD_LOCK && Boolean(data?.lockedUntil) && remainingMs > 0;
  return isLocked || selected >= learnLimit;
}
