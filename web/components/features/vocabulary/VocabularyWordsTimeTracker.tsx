/* eslint-disable react-hooks/refs */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Clock, Sparkles } from "lucide-react";
import { PointsOnceEarnedHint } from "@/components/features/points/PointsOnceEarnedHint";
import { XpRewardAside } from "@/components/features/points/XpRewardAside";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { VOCABULARY_WORDS_TIME_XP } from "@/lib/points/xpAmounts";
import {
  VOCABULARY_WORDS_TIME_CHANGED_EVENT,
  getVocabularyWordsRequiredMs,
  addVocabularyWordsViewMs,
  awardVocabularyWordsTimePoints,
  getVocabularyWordsViewMs,
  getVocabularyWordsViewRemainingMs,
  isVocabularyWordsTimeEarned,
} from "@/lib/vocabularyWordsTimeStorage";
import { useAuthStore } from "@/store/authStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyWordsTimeTrackerProps = {
  categoryId: string;
};

const TICK_MS = 1000;
const MAX_TICK_DELTA_MS = TICK_MS;

function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function VocabularyWordsTimeTracker({
  categoryId,
}: VocabularyWordsTimeTrackerProps) {
  const t = useTranslations("Vocabulary");
  const requiredMs = getVocabularyWordsRequiredMs(categoryId);
  const [earned, setEarned] = useState(() =>
    isVocabularyWordsTimeEarned(categoryId),
  );
  const [spentMs, setSpentMs] = useState(() =>
    getVocabularyWordsViewMs(categoryId),
  );
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const [pointsAlreadyCounted, setPointsAlreadyCounted] = useState(false);
  const pointsRequestedRef = useRef(false);
  const completedThisSessionRef = useRef(false);
  const accessToken = useAuthStore((state) => state.accessToken);
  const remainingMs = earned
    ? 0
    : Math.max(0, getVocabularyWordsViewRemainingMs(categoryId));

  const requestWordsTimePoints = useCallback(async () => {
    if (pointsRequestedRef.current) {
      return;
    }
    if (!useAuthStore.getState().accessToken) {
      return;
    }
    pointsRequestedRef.current = true;
    const outcome = await awardVocabularyWordsTimePoints(categoryId);
    if (outcome.pointsEarned && outcome.pointsEarned > 0) {
      setPointsEarned(outcome.pointsEarned);
      return;
    }
    if (outcome.pointsAlreadyCounted) {
      setPointsAlreadyCounted(true);
      return;
    }
    pointsRequestedRef.current = false;
  }, [categoryId]);

  useEffect(() => {
    if (!earned) {
      return;
    }
    if (pointsEarned != null || pointsAlreadyCounted) {
      return;
    }
    void requestWordsTimePoints();
  }, [
    earned,
    accessToken,
    pointsEarned,
    pointsAlreadyCounted,
    requestWordsTimePoints,
  ]);

  useEffect(() => {
    if (isVocabularyWordsTimeEarned(categoryId)) {
      setEarned(true);
      setSpentMs(getVocabularyWordsViewMs(categoryId));
      void requestWordsTimePoints();
      return;
    }

    setEarned(false);
    pointsRequestedRef.current = false;
    completedThisSessionRef.current = false;
    setPointsEarned(null);
    setPointsAlreadyCounted(false);
    setSpentMs(getVocabularyWordsViewMs(categoryId));

    let lastTick = Date.now();

    function flush(now: number, maxDeltaMs = MAX_TICK_DELTA_MS) {
      if (document.visibilityState !== "visible") {
        lastTick = now;
        return;
      }

      const delta = Math.min(Math.max(0, now - lastTick), maxDeltaMs);
      lastTick = now;
      if (delta <= 0) {
        return;
      }

      const { complete, newlyCompleted } = addVocabularyWordsViewMs(
        categoryId,
        delta,
      );
      setSpentMs(getVocabularyWordsViewMs(categoryId));
      if (complete) {
        setEarned(true);
      }
      if (newlyCompleted) {
        completedThisSessionRef.current = true;
        void requestWordsTimePoints();
      }
    }

    const intervalId = window.setInterval(() => {
      flush(Date.now());
    }, TICK_MS);

    function onVisibility() {
      const now = Date.now();
      if (document.visibilityState === "visible") {
        lastTick = now;
        return;
      }
      flush(now, MAX_TICK_DELTA_MS);
    }

    function onProgressEvent() {
      setSpentMs(getVocabularyWordsViewMs(categoryId));
      if (!isVocabularyWordsTimeEarned(categoryId)) {
        return;
      }
      setEarned(true);
      void requestWordsTimePoints();
    }

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener(
      VOCABULARY_WORDS_TIME_CHANGED_EVENT,
      onProgressEvent,
    );

    return () => {
      flush(Date.now(), MAX_TICK_DELTA_MS);
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(
        VOCABULARY_WORDS_TIME_CHANGED_EVENT,
        onProgressEvent,
      );
    };
  }, [categoryId, requestWordsTimePoints]);

  if (earned) {
    return (
      <Alert className="border-emerald-500/30 bg-emerald-500/10">
        <Clock aria-hidden />
        <AlertTitle>
          {<BoldMessageText text={t("wordsTimerDoneTitle")} />}
        </AlertTitle>
        <AlertDescription className="space-y-2">
          <p>
            {completedThisSessionRef.current
              ? t("wordsTimerDoneBody")
              : t("wordsTimerAlreadyDoneBody")}
          </p>
          {pointsEarned != null && pointsEarned > 0 ? (
            <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-800 dark:text-amber-200">
              <Sparkles className="size-4 shrink-0" aria-hidden />
              {
                <BoldMessageText
                  text={t("wordsTimerPointsEarned", { count: pointsEarned })}
                />
              }
            </p>
          ) : pointsAlreadyCounted ? (
            <PointsOnceEarnedHint text={t("wordsTimerPointsOnceEarned")} />
          ) : null}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert variant="warning" className="pr-28">
      <Clock aria-hidden />
      <AlertTitle>{<BoldMessageText text={t("wordsTimerTitle")} />}</AlertTitle>
      <AlertDescription>
        {
          <BoldMessageText
            text={t("wordsTimerBody", {
              minutes: requiredMs / 60_000,
            })}
          />
        }
      </AlertDescription>
      <AlertAction className="top-1/2 right-4 -translate-y-1/2">
        <XpRewardAside
          remainingTime={formatRemaining(remainingMs)}
          remainingLabel={t("remainingTime", {
            time: formatRemaining(remainingMs),
          })}
          xpLabel={t("wordsTimerXp", { count: VOCABULARY_WORDS_TIME_XP })}
        />
      </AlertAction>
    </Alert>
  );
}
