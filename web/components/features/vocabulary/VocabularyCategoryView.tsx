"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { resolveAppLocale } from "@/lib/i18n/appLocale";
import { ArrowLeft, Lock } from "lucide-react";
import type { VocabularyWord, VocabularyWordClass } from "@/data/vocabulary";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  VocabularyGroupGrid,
  getVocabularyGroupTitle,
} from "@/components/features/vocabulary/VocabularyGroupGrid";
import {
  groupVocabularyWords,
  isVocabularyGroupUnlocked,
  vocabularyKnownIdsFromStatuses,
} from "@/lib/vocabulary/wordGroups";
import { useRouter } from "@/i18n/navigation";
import {
  VocabularyCategoryTabs,
  type VocabularyCategoryTab,
} from "@/components/features/vocabulary/VocabularyCategoryTabs";
import { VocabularyCategoryLocked } from "@/components/features/vocabulary/VocabularyCategoryLocked";
import { VocabularyCategoryViewSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import { getVocabularyCategoryViewSkeletonVariant } from "@/lib/vocabulary/categoryViewSkeletonVariant";
import { VocabularyWordList } from "@/components/features/vocabulary/VocabularyWordList";
import { TopicExercisesView } from "@/components/features/topics/TopicExercisesView";
import {
  canAccessVocabularyCategory,
  canAccessVocabularyCategoryLevel,
  getRequiredVocabularyLevelToUnlock,
  getVocabularyCategoryDisplayIndex,
  getVocabularyCategoryLevel,
} from "@/lib/vocabularyAccess";
import {
  generateVocabularyGroupExercises,
  vocabularyExerciseProgressKey,
  vocabularyGroupExerciseScopeId,
  vocabularyGroupExerciseWords,
} from "@/lib/vocabularySectionProgress";
import {
  useKnownVocabularyWordsQuery,
  useVocabularyStatusQuery,
} from "@/store/api";
import { useVocabularyUiStore } from "@/store/vocabularyUiStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  vocabularyCategoryPath,
  vocabularyGroupExercisesPath,
  vocabularyGroupPath,
} from "@/lib/vocabularyPaths";

type VocabularyCategoryViewProps = {
  categoryId: string;
  words: VocabularyWord[];
  wordClass?: VocabularyWordClass;
  priority?: string[];
  groupNumber: number | null;
  tab: VocabularyCategoryTab;
  footer?: ReactNode;
};

export function VocabularyCategoryView({
  categoryId,
  words,
  wordClass = "verbs",
  priority,
  groupNumber,
  tab,
  footer,
}: VocabularyCategoryViewProps) {
  const t = useTranslations("Vocabulary");
  const locale = resolveAppLocale(useLocale());
  const router = useRouter();
  const groups = useMemo(
    () => groupVocabularyWords(words, priority),
    [words, priority],
  );
  const activeGroup =
    groupNumber !== null
      ? groups.find((group) => group.number === groupNumber)
      : groups.length === 1
        ? groups[0]
        : undefined;
  const categoryPath = vocabularyCategoryPath(categoryId);

  function handleTabChange(next: VocabularyCategoryTab) {
    if (next === tab || !activeGroup) {
      return;
    }

    router.replace(
      next === "exercises"
        ? vocabularyGroupExercisesPath(categoryId, activeGroup.number)
        : vocabularyGroupPath(categoryId, activeGroup.number),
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
  const { data: vocabularyStatus } = useVocabularyStatusQuery({ categoryId });
  const groupKnownWordIds = useMemo(() => {
    return (
      vocabularyKnownIdsFromStatuses(vocabularyStatus?.statuses) ?? knownWordIds
    );
  }, [vocabularyStatus, knownWordIds]);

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

  const exerciseScopeId = activeGroup
    ? vocabularyGroupExerciseScopeId(categoryId, activeGroup.number)
    : null;
  const exercises = useMemo(
    () =>
      activeGroup && exerciseScopeId
        ? generateVocabularyGroupExercises(
            activeGroup.words,
            exerciseScopeId,
            groupKnownWordIds,
            locale,
          )
        : [],
    [activeGroup, exerciseScopeId, groupKnownWordIds, locale],
  );
  const allGroupWordsKnown = activeGroup
    ? vocabularyGroupExerciseWords(activeGroup.words, groupKnownWordIds)
        .length === 0
    : false;

  if (isLoading && !knownWords) {
    return (
      <VocabularyCategoryViewSkeleton
        label={t("statusLoading")}
        variant={getVocabularyCategoryViewSkeletonVariant(
          tab,
          groupNumber === null ? null : String(groupNumber),
        )}
      />
    );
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

  if (
    activeGroup &&
    !isVocabularyGroupUnlocked(groups, activeGroup.number, groupKnownWordIds)
  ) {
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
          <Lock className="size-5" aria-hidden />
        </span>
        <h2 className="section-title">
          {t("groupLockedTitle", {
            title: getVocabularyGroupTitle(
              t,
              wordClass,
              activeGroup.number,
              activeGroup.words.length,
            ),
          })}
        </h2>
        <p className="page-subtitle mt-0">{t("groupLockedBody")}</p>
        <ButtonLink href={categoryPath} variant="outline">
          {t("backToGroups")}
        </ButtonLink>
      </div>
    );
  }

  if (!activeGroup || !exerciseScopeId) {
    return (
      <div className="space-y-8">
        <VocabularyGroupGrid
          categoryId={categoryId}
          wordClass={wordClass}
          groups={groups}
          knownWordIds={groupKnownWordIds}
        />
        {footer}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groups.length > 1 ? (
        <div className="flex flex-col items-start gap-3">
          <ButtonLink
            href={categoryPath}
            variant="outline"
            size="sm"
            className="gap-1.5"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {t("backToGroups")}
          </ButtonLink>
          <h2 className="font-display text-lg font-semibold text-brand-950 dark:text-brand-50">
            {getVocabularyGroupTitle(
              t,
              wordClass,
              activeGroup.number,
              activeGroup.words.length,
            )}
          </h2>
        </div>
      ) : null}
      <VocabularyCategoryTabs activeTab={tab} onChange={handleTabChange} />
      {tab === "words" ? (
        <VocabularyWordList
          key={activeGroup.number}
          categoryId={categoryId}
          words={activeGroup.words}
        />
      ) : allGroupWordsKnown ? (
        <div className="rounded-2xl border border-dashed border-emerald-500/30 px-4 py-8 text-center">
          <p className="page-subtitle mt-0">
            <BoldMessageText text={t("exercisesAllKnown")} />
          </p>
        </div>
      ) : (
        <TopicExercisesView
          key={exerciseScopeId}
          progressKey={vocabularyExerciseProgressKey(exerciseScopeId)}
          exercises={exercises}
        />
      )}
    </div>
  );
}
