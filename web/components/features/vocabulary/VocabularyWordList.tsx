"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTranslations } from "next-intl";
import type { VocabularyWord } from "@/data/vocabulary";
import { useVocabularyStatusQuery } from "@/store/api";
import { useVocabularyStore } from "@/store/vocabularyStore";
import type { VocabularyWordStatusValue } from "@/types/api";
import { VocabularyWordCard } from "@/components/features/vocabulary/VocabularyWordCard";
import { VocabularyWordListSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import {
  useVocabularyLearnLimitReached,
  VocabularyLearnQuotaBanner,
} from "@/components/features/vocabulary/VocabularyLearnQuotaBanner";
import { VocabularyWordJumpNav } from "@/components/features/vocabulary/VocabularyWordJumpNav";
import { getApiErrorCode } from "@/lib/apiClient";
import { vocabularyStatusActivityId } from "@/lib/vocabularyActivity";
import { markVocabularyActivities } from "@/lib/vocabularyActivityStorage";
import { LEARN_WORD_PERIOD_LIMIT } from "@/lib/vocabularyLimits";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyWordListProps = {
  categoryId: string;
  words: VocabularyWord[];
};

export function VocabularyWordList({
  categoryId,
  words,
}: VocabularyWordListProps) {
  const t = useTranslations("Vocabulary");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingWordId, setPendingWordId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const safeIndex = Math.min(activeIndex, Math.max(words.length - 1, 0));
  const activeWord = words[safeIndex];

  const { data, isLoading, isError } = useVocabularyStatusQuery({
    categoryId,
  });
  const setStatus = useVocabularyStore((state) => state.setWordStatus);
  const learnLimitReached = useVocabularyLearnLimitReached();
  const learnLimit =
    data?.learnLimit ?? data?.dailyLearnLimit ?? LEARN_WORD_PERIOD_LIMIT;

  useEffect(() => {
    if (!data?.statuses) {
      return;
    }

    const actionIds: string[] = [];
    for (const [wordId, status] of Object.entries(data.statuses)) {
      if (status === "KNOWN") {
        actionIds.push(vocabularyStatusActivityId(wordId, "known"));
      }
    }
    markVocabularyActivities(categoryId, actionIds);
  }, [categoryId, data?.statuses]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const wordId = url.searchParams.get("word");
    if (!wordId) {
      return;
    }
    const index = words.findIndex((word) => word.id === wordId);
    if (index >= 0) {
      setActiveIndex(index);
    }
    url.searchParams.delete("word");
    window.history.replaceState(window.history.state, "", url);
  }, [words]);

  function goTo(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= words.length) {
      return;
    }
    setActiveIndex(nextIndex);
    const node = cardRef.current;
    if (node && node.getBoundingClientRect().top < 0) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function goToWord(wordId: string) {
    const nextIndex = words.findIndex((word) => word.id === wordId);
    goTo(nextIndex);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }
      if (event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => Math.min(current + 1, words.length - 1));
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) => Math.max(current - 1, 0));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [words.length]);

  async function handleSetStatus(
    wordId: string,
    status: VocabularyWordStatusValue | null,
    activity?: "known" | "learn" | "relearn",
  ) {
    setErrorMessage(null);
    setPendingWordId(wordId);

    try {
      await setStatus({ categoryId, wordId, status });
      if (activity && activity !== "learn") {
        markVocabularyActivities(categoryId, [
          vocabularyStatusActivityId(wordId, activity),
        ]);
      }
    } catch (error) {
      const code = getApiErrorCode(error) ?? undefined;
      if (code === "LEARN_PERIOD_LOCKED" || code === "DAILY_LEARN_LIMIT") {
        setErrorMessage(t("learnPeriodLocked", { limit: learnLimit }));
      } else {
        setErrorMessage(t("statusError"));
      }
    } finally {
      setPendingWordId(null);
    }
  }

  if (words.length === 0) {
    return (
      <p className="page-subtitle mt-0">
        {<BoldMessageText text={t("emptyWords")} />}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <VocabularyLearnQuotaBanner />
      {activeWord ? (
        <VocabularyWordJumpNav
          words={words}
          activeWordId={activeWord.id}
          onSelect={goToWord}
        />
      ) : null}

      {isError || errorMessage ? (
        <p className="text-sm text-destructive" role="alert">
          {errorMessage ?? t("statusError")}
        </p>
      ) : null}

      {isLoading ? (
        <VocabularyWordListSkeleton label={t("statusLoading")} />
      ) : (
        <div ref={cardRef} className="scroll-mt-24 space-y-4">
          <VocabularyWordCard
            key={activeWord.id}
            word={activeWord}
            categoryId={categoryId}
            categoryWords={words}
            index={safeIndex + 1}
            status={data?.statuses[activeWord.id]}
            learnDisabled={learnLimitReached}
            isUpdating={pendingWordId === activeWord.id}
            onSetStatus={(nextStatus, activity) => {
              void handleSetStatus(activeWord.id, nextStatus, activity);
            }}
            onNavigateToWord={goToWord}
          />

          <div className="flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              disabled={safeIndex === 0}
              onClick={() => goTo(safeIndex - 1)}
            >
              <ChevronLeft className="size-4" aria-hidden />
              {t("prevWord")}
            </Button>
            <span className="text-sm font-medium tabular-nums text-brand-600 dark:text-brand-300">
              {safeIndex + 1} / {words.length}
            </span>
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              disabled={safeIndex === words.length - 1}
              onClick={() => goTo(safeIndex + 1)}
            >
              {t("nextWord")}
              <ChevronRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
