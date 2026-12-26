"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { resolveAppLocale } from "@/lib/i18n/appLocale";
import type { VocabularyWord, VocabularyWordClass } from "@/data/vocabulary";
import {
  VocabularyGroupGrid,
  getVocabularyGroupTitle,
} from "@/components/features/vocabulary/VocabularyGroupGrid";
import {
  groupVocabularyWords,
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
  canAccessVocabularyCategoryLevel,
  getRequiredVocabularyLevelToUnlock,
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
import { NrgSession } from "@/components/features/nrg/NrgSession";
import { SectionEntryGate } from "@/components/features/entry/SectionEntryGate";
import { getVocabularyGroupXp } from "@/lib/points/vocabularyXp";
import { vocabularyGroupEntry } from "@/lib/sectionEntry/vocabulary";
import {
  vocabularyCategoryParentPath,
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
  const { data: vocabularyStatus, isError: statusFailed } =
    useVocabularyStatusQuery({ categoryId });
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
  const exerciseXp = useMemo(
    () =>
      activeGroup && exerciseScopeId
        ? getVocabularyGroupXp(activeGroup.words, exerciseScopeId).exercises
        : undefined,
    [activeGroup, exerciseScopeId],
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
        groupCount={groups.length}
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

  if (!levelUnlocked) {
    return (
      <VocabularyCategoryLocked
        categoryId={categoryId}
        requiredLevel={requiredLevel}
      />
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

  if (!vocabularyStatus && !statusFailed) {
    return (
      <VocabularyCategoryViewSkeleton
        label={t("statusLoading")}
        variant={getVocabularyCategoryViewSkeletonVariant(
          tab,
          String(activeGroup.number),
        )}
        groupCount={groups.length}
      />
    );
  }

  const groupStarted = activeGroup.words.some(
    (word) =>
      groupKnownWordIds.has(word.id) || vocabularyStatus?.statuses[word.id],
  );

  return (
    <SectionEntryGate
      key={exerciseScopeId}
      entry={vocabularyGroupEntry(categoryId, activeGroup.number, groupStarted)}
      parentHref={
        groups.length > 1
          ? vocabularyCategoryPath(categoryId)
          : vocabularyCategoryParentPath(categoryId)
      }
    >
      <div className="space-y-6">
        <VocabularyCategoryTabs
          activeTab={tab}
          onChange={handleTabChange}
          title={
            groups.length > 1
              ? getVocabularyGroupTitle(
                  t,
                  wordClass,
                  activeGroup.number,
                  activeGroup.words.length,
                )
              : undefined
          }
        />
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
          <NrgSession kind="exercise">
            <TopicExercisesView
              key={exerciseScopeId}
              progressKey={vocabularyExerciseProgressKey(exerciseScopeId)}
              exercises={exercises}
              xpByType={exerciseXp}
            />
          </NrgSession>
        )}
      </div>
    </SectionEntryGate>
  );
}
