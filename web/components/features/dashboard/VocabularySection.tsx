"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { BookA } from "lucide-react";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import {
  VocabularyCategoryPath,
  VocabularyLevelPath,
  VocabularyWordClassPath,
} from "@/components/features/vocabulary/VocabularyPaths";
import { VocabularySectionSkeleton } from "@/components/features/dashboard/VocabularySectionSkeleton";
import { VocabularyLearnQuotaBanner } from "@/components/features/vocabulary/VocabularyLearnQuotaBanner";
import {
  VocabularyWordSearchInput,
  VocabularyWordSearchResults,
} from "@/components/features/vocabulary/VocabularyWordSearch";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelLinks";
import {
  VOCABULARY_LEVEL_ORDER,
  getVocabularyCategoriesByLevel,
  type VocabularyLevel,
  type VocabularyWordClass,
} from "@/data/vocabulary";
import { useRouter } from "@/i18n/navigation";
import {
  canAccessVocabularyLevel,
  canEnterVocabularyLevel,
  getVocabularyWordClassesForLevel,
} from "@/lib/vocabularyAccess";
import {
  VOCABULARY_BASE_PATH,
  vocabularyLevelPath,
} from "@/lib/vocabularyPaths";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { VOCABULARY_GROUP_XP } from "@/lib/points/vocabularyXp";
import { VOCABULARY_GROUP_SIZE } from "@/lib/vocabulary/wordGroups";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { usePlacementLevel } from "@/hooks/usePlacementLevel";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { useVocabularyUiStore } from "@/store/vocabularyUiStore";

type VocabularySectionProps = {
  activeWordClass: VocabularyWordClass | null;
  activeLevel: VocabularyLevel | null;
};

export function VocabularySection({
  activeWordClass,
  activeLevel,
}: VocabularySectionProps) {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const setSelectedLevel = useVocabularyUiStore((s) => s.setSelectedLevel);
  const [searchQuery, setSearchQuery] = useState("");
  const placementLevel = usePlacementLevel();
  const { data: knownWords, isLoading } = useKnownVocabularyWordsQuery();

  const knownWordIds = useMemo(
    () => new Set((knownWords?.words ?? []).map((word) => word.id)),
    [knownWords],
  );

  const knownReady = Boolean(knownWords) || !isLoading;
  const activeOpen = activeLevel
    ? activeWordClass
      ? canAccessVocabularyLevel(activeLevel, knownWordIds, activeWordClass)
      : canEnterVocabularyLevel(activeLevel, knownWordIds)
    : true;

  useEffect(() => {
    if (!knownReady || !activeLevel) {
      return;
    }
    if (activeOpen) {
      setSelectedLevel(activeLevel);
      return;
    }
    router.replace(
      activeWordClass ? vocabularyLevelPath(activeLevel) : VOCABULARY_BASE_PATH,
      { scroll: false },
    );
  }, [
    activeLevel,
    activeOpen,
    activeWordClass,
    knownReady,
    router,
    setSelectedLevel,
  ]);

  if (!knownReady || !activeOpen) {
    return (
      <VocabularySectionSkeleton
        embedded
        variant={
          activeWordClass ? "categories" : activeLevel ? "classes" : "levels"
        }
        sectionCount={
          activeLevel && activeWordClass
            ? getVocabularyCategoriesByLevel(activeLevel, activeWordClass)
                .length
            : activeLevel
              ? getVocabularyWordClassesForLevel(activeLevel).length
              : undefined
        }
      />
    );
  }

  let backLink: ReactNode = null;

  if (activeLevel) {
    backLink = activeWordClass ? (
      <SkillLevelBackLink
        href={vocabularyLevelPath(activeLevel)}
        label={t("vocabularyBackToWordClasses")}
      />
    ) : (
      <SkillLevelBackLink href={VOCABULARY_BASE_PATH} />
    );
  }

  return (
    <section
      aria-labelledby="vocabulary-heading"
      data-placement={placementLevel ?? ""}
      className="space-y-4"
    >
      <SectionPageHeading
        id="vocabulary-heading"
        title={
          activeWordClass
            ? t(`vocabularyWordClasses.${activeWordClass}.name`)
            : t("vocabularyTitle")
        }
        titleEn={
          activeWordClass
            ? t(`vocabularyWordClasses.${activeWordClass}.title`)
            : tSkills("vocabulary.en")
        }
        icon={BookA}
        iconClassName="border-teal-500/30 bg-teal-500/12 text-teal-800 dark:text-teal-200"
        action={backLink}
        description={
          activeLevel
            ? t("vocabularyLevelIntro", {
                size: VOCABULARY_GROUP_SIZE,
                nrg: NRG_SPEND_COSTS.skillSection,
                exerciseNrg: NRG_SPEND_COSTS.exercise,
                xp: VOCABULARY_GROUP_XP,
              })
            : undefined
        }
      />

      {activeLevel && activeWordClass ? (
        <>
          <VocabularyLevelCategories
            level={activeLevel}
            wordClass={activeWordClass}
            knownWordIds={knownWordIds}
          />
          <SkillLevelNextLink
            basePath={VOCABULARY_BASE_PATH}
            level={activeLevel}
            order={VOCABULARY_LEVEL_ORDER.filter((level) =>
              getVocabularyWordClassesForLevel(level).includes(activeWordClass),
            )}
            isUnlocked={(level) =>
              canAccessVocabularyLevel(level, knownWordIds, activeWordClass)
            }
            hrefForLevel={(level) =>
              vocabularyLevelPath(level, activeWordClass)
            }
          />
        </>
      ) : activeLevel ? (
        <>
          <VocabularyLearnQuotaBanner />
          <VocabularyWordClassPath
            level={activeLevel}
            knownWordIds={knownWordIds}
          />
          <SkillLevelNextLink
            basePath={VOCABULARY_BASE_PATH}
            level={activeLevel}
            order={VOCABULARY_LEVEL_ORDER}
            isUnlocked={(level) => canEnterVocabularyLevel(level, knownWordIds)}
            hrefForLevel={(level) => vocabularyLevelPath(level)}
          />
        </>
      ) : (
        <>
          <VocabularyWordSearchInput
            value={searchQuery}
            onChange={setSearchQuery}
          />
          {searchQuery.trim() ? (
            <VocabularyWordSearchResults
              query={searchQuery}
              knownWordIds={knownWordIds}
            />
          ) : (
            <>
              <VocabularyLearnQuotaBanner />
              <VocabularyLevelPath
                knownWordIds={knownWordIds}
                placementLevel={placementLevel}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}

function VocabularyLevelCategories({
  level,
  wordClass,
  knownWordIds,
}: {
  level: VocabularyLevel;
  wordClass: VocabularyWordClass;
  knownWordIds: ReadonlySet<string>;
}) {
  const t = useTranslations("Dashboard");
  const categories = useMemo(
    () => getVocabularyCategoriesByLevel(level, wordClass),
    [level, wordClass],
  );
  const levelUnlocked = canAccessVocabularyLevel(
    level,
    knownWordIds,
    wordClass,
  );

  return (
    <>
      <VocabularyLearnQuotaBanner />

      {categories.length === 0 ? (
        <p className="page-subtitle mt-0">
          <BoldMessageText text={t("vocabularyLevelEmpty")} />
        </p>
      ) : (
        <VocabularyCategoryPath
          categories={categories}
          wordClass={wordClass}
          knownWordIds={knownWordIds}
          levelUnlocked={levelUnlocked}
        />
      )}
    </>
  );
}
