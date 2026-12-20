"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  ArrowDownLeft,
  ArrowDownRight,
  BookOpen,
  Clock,
  Lock,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { vocabularyCategoryParentPath } from "@/lib/vocabularyPaths";
import { Button } from "@/components/ui/Button";
import { useVocabularyWordsTimeDone } from "@/hooks/useVocabularyWordsTimeDone";
import { getVocabularyWordsRequiredMs } from "@/lib/vocabularyWordsTimeStorage";
import type { VocabularyWord } from "@/data/vocabulary";
import { useRouter } from "@/i18n/navigation";
import {
  VocabularyCategoryTabs,
  type VocabularyCategoryTab,
} from "@/components/features/vocabulary/VocabularyCategoryTabs";
import { VocabularyCategoryLocked } from "@/components/features/vocabulary/VocabularyCategoryLocked";
import { VocabularyCategoryViewSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import { VocabularyWordList } from "@/components/features/vocabulary/VocabularyWordList";
import { VocabularyWordsTimeTracker } from "@/components/features/vocabulary/VocabularyWordsTimeTracker";
import { TopicExercisesView } from "@/components/features/topics/TopicExercisesView";
import {
  canAccessVocabularyCategory,
  canAccessVocabularyCategoryLevel,
  getRequiredVocabularyLevelToUnlock,
  getVocabularyCategoryDisplayIndex,
  getVocabularyCategoryLevel,
} from "@/lib/vocabularyAccess";
import { generateVocabularyExercises } from "@/lib/vocabulary/generateExercises";
import { vocabularyExerciseProgressKey } from "@/lib/vocabularySectionProgress";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { useVocabularyUiStore } from "@/store/vocabularyUiStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyCategoryViewProps = {
  categoryId: string;
  words: VocabularyWord[];
  exercisesFooter?: ReactNode;
};

export function VocabularyCategoryView({
  categoryId,
  words,
  exercisesFooter,
}: VocabularyCategoryViewProps) {
  const t = useTranslations("Vocabulary");
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab: VocabularyCategoryTab =
    searchParams.get("tab") === "exercises" ? "exercises" : "words";

  function handleTabChange(next: VocabularyCategoryTab) {
    if (next === tab) {
      return;
    }

    router.replace(
      next === "exercises"
        ? `/vocabulary/${categoryId}?tab=exercises`
        : `/vocabulary/${categoryId}`,
      { scroll: false },
    );
  }
  const {
    data: knownWords,
    isLoading,
    isError,
  } = useKnownVocabularyWordsQuery();

  const knownWordIds = useMemo(
    () => new Set((knownWords?.words ?? []).map((word) => word.id)),
    [knownWords],
  );

  const level = getVocabularyCategoryLevel(categoryId);
  const setSelectedLevel = useVocabularyUiStore((s) => s.setSelectedLevel);

  useEffect(() => {
    if (level) {
      setSelectedLevel(level);
    }
  }, [level, setSelectedLevel]);

  const levelUnlocked = canAccessVocabularyCategoryLevel(
    categoryId,
    knownWordIds,
  );
  const unlocked = canAccessVocabularyCategory(categoryId, knownWordIds);
  const requiredLevel = level
    ? getRequiredVocabularyLevelToUnlock(level)
    : null;

  const wordsTimeDone = useVocabularyWordsTimeDone(categoryId);

  const exercises = useMemo(
    () => generateVocabularyExercises(words, categoryId),
    [words, categoryId],
  );

  if (isLoading && !knownWords) {
    return <VocabularyCategoryViewSkeleton label={t("statusLoading")} />;
  }

  if (isError && !knownWords) {
    return (
      <p className="text-sm text-red-600 dark:text-red-400" role="alert">
        {<BoldMessageText text={t("statusError")} />}
      </p>
    );
  }

  if (!unlocked) {
    return (
      <VocabularyCategoryLocked
        index={getVocabularyCategoryDisplayIndex(categoryId)}
        reason={!levelUnlocked ? "level" : "window"}
        level={level}
        categoryId={categoryId}
        requiredLevel={requiredLevel}
      />
    );
  }

  return (
    <div className="space-y-8">
      <VocabularyCategoryTabs
        activeTab={tab}
        onChange={handleTabChange}
        exercisesLocked={wordsTimeDone === false}
      />

      {tab === "words" ? (
        <div className="space-y-4">
          <VocabularyWordsTimeTracker categoryId={categoryId} />
          <VocabularyWordList categoryId={categoryId} words={words} />
          <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
            <ButtonLink
              href={vocabularyCategoryParentPath(categoryId)}
              variant="outline"
              size="sm"
              className="gap-1.5"
            >
              <ArrowDownLeft className="size-4" aria-hidden />
              {<BoldMessageText text={t("backToVocabulary")} />}
            </ButtonLink>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5"
              disabled={wordsTimeDone === false}
              title={
                wordsTimeDone === false ? t("exercisesLockedTitle") : undefined
              }
              onClick={() =>
                router.push(`/vocabulary/${categoryId}?tab=exercises`)
              }
            >
              {wordsTimeDone === false ? (
                <Lock className="size-4" aria-hidden />
              ) : null}
              {<BoldMessageText text={t("backToExercises")} />}
              <ArrowDownRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      ) : wordsTimeDone === null ? null : !wordsTimeDone ? (
        <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
            <Clock className="size-5" aria-hidden />
          </span>
          <h2 className="section-title">{t("exercisesLockedTitle")}</h2>
          <p className="page-subtitle mt-0">
            <BoldMessageText
              text={t("exercisesLockedBody", {
                minutes: Math.ceil(
                  getVocabularyWordsRequiredMs(categoryId) / 60_000,
                ),
              })}
            />
          </p>
          <Button type="button" onClick={() => handleTabChange("words")}>
            <BookOpen className="size-4" aria-hidden />
            {t("exercisesLockedCta")}
          </Button>
        </div>
      ) : (
        <TopicExercisesView
          progressKey={vocabularyExerciseProgressKey(categoryId)}
          exercises={exercises}
        />
      )}
      {tab === "exercises" ? exercisesFooter : null}
    </div>
  );
}
