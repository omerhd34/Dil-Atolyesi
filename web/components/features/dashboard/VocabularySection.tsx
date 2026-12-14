"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { BookA } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { VocabularyCategoryCard } from "@/components/features/dashboard/VocabularyCategoryCard";
import { VocabularyLevelCard } from "@/components/features/dashboard/VocabularyLevelCard";
import { VocabularySectionSkeleton } from "@/components/features/dashboard/VocabularySectionSkeleton";
import { VocabularyLearnQuotaBanner } from "@/components/features/vocabulary/VocabularyLearnQuotaBanner";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelPicker";
import {
  VOCABULARY_LEVEL_ORDER,
  getVocabularyCategoriesByLevel,
  type VocabularyLevel,
} from "@/data/vocabulary";
import { useRouter } from "@/i18n/navigation";
import {
  canAccessVocabularyCategory,
  canAccessVocabularyLevel,
  getRequiredVocabularyLevelToUnlock,
  getVocabularyLevelStats,
} from "@/lib/vocabularyAccess";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { usePlacementLevel } from "@/hooks/usePlacementLevel";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { useVocabularyUiStore } from "@/store/vocabularyUiStore";

type VocabularySectionProps = {
  activeLevel: VocabularyLevel | null;
};

export function VocabularySection({ activeLevel }: VocabularySectionProps) {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const setSelectedLevel = useVocabularyUiStore((s) => s.setSelectedLevel);
  const [lockedLevel, setLockedLevel] = useState<VocabularyLevel | null>(null);
  const placementLevel = usePlacementLevel();
  const { data: knownWords, isLoading } = useKnownVocabularyWordsQuery();

  const knownWordIds = useMemo(
    () => new Set((knownWords?.words ?? []).map((word) => word.id)),
    [knownWords],
  );

  const knownReady = Boolean(knownWords) || !isLoading;
  const levelOpen =
    activeLevel !== null &&
    knownReady &&
    canAccessVocabularyLevel(activeLevel, knownWordIds);

  useEffect(() => {
    if (!knownReady || !activeLevel) {
      return;
    }
    if (canAccessVocabularyLevel(activeLevel, knownWordIds)) {
      setSelectedLevel(activeLevel);
      return;
    }
    router.replace("/vocabulary", { scroll: false });
  }, [activeLevel, knownReady, knownWordIds, router, setSelectedLevel]);

  if (!knownReady) {
    return (
      <VocabularySectionSkeleton
        variant={activeLevel ? "categories" : "levels"}
      />
    );
  }

  const requiredLevel = lockedLevel
    ? getRequiredVocabularyLevelToUnlock(lockedLevel)
    : null;

  return (
    <section
      aria-labelledby="vocabulary-heading"
      data-placement={placementLevel ?? ""}
      className="space-y-4"
    >
      <SectionPageHeading
        id="vocabulary-heading"
        title={t("vocabularyTitle")}
        titleEn={tSkills("vocabulary.en")}
        subtitle={
          levelOpen && activeLevel
            ? t("vocabularyLevelViewSubtitle", {
                level: activeLevel,
                name: t(`vocabularyLevels.${activeLevel}.name`),
              })
            : t("vocabularySubtitle")
        }
        icon={BookA}
        iconClassName="border-teal-500/30 bg-teal-500/12 text-teal-800 dark:text-teal-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/vocabulary" />
          ) : null
        }
      />

      {levelOpen && activeLevel ? (
        <>
          <VocabularyLevelCategories
            level={activeLevel}
            knownWordIds={knownWordIds}
          />
          <SkillLevelNextLink
            basePath="/vocabulary"
            level={activeLevel}
            order={VOCABULARY_LEVEL_ORDER}
            isUnlocked={(level) =>
              canAccessVocabularyLevel(level, knownWordIds)
            }
            onLocked={setLockedLevel}
          />
        </>
      ) : (
        <>
          <VocabularyLearnQuotaBanner />
          <div className="grid gap-4 md:grid-cols-2">
            {VOCABULARY_LEVEL_ORDER.map((level) => {
              const stats = getVocabularyLevelStats(level, knownWordIds);
              return (
                <VocabularyLevelCard
                  key={level}
                  level={level}
                  unlocked={canAccessVocabularyLevel(level, knownWordIds)}
                  wordCount={stats.wordCount}
                  sectionCount={stats.sectionCount}
                  percent={stats.percent}
                  onLocked={setLockedLevel}
                />
              );
            })}
          </div>
        </>
      )}

      <LevelLockedDialog
        open={lockedLevel !== null}
        onOpenChange={(open) => {
          if (!open) {
            setLockedLevel(null);
          }
        }}
        title={
          lockedLevel
            ? t("vocabularyLevelLockedTitle", { level: lockedLevel })
            : ""
        }
        description={
          lockedLevel && requiredLevel
            ? t("vocabularyLevelLockedHint", {
                level: lockedLevel,
                requiredLevel,
              })
            : null
        }
        ctaLabel={t("vocabularyLevelLockedCta")}
      />
    </section>
  );
}

function VocabularyLevelCategories({
  level,
  knownWordIds,
}: {
  level: VocabularyLevel;
  knownWordIds: ReadonlySet<string>;
}) {
  const t = useTranslations("Dashboard");
  const categories = getVocabularyCategoriesByLevel(level);
  const levelUnlocked = canAccessVocabularyLevel(level, knownWordIds);

  return (
    <>
      <VocabularyLearnQuotaBanner />

      {categories.length === 0 ? (
        <p className="page-subtitle mt-0">
          <BoldMessageText text={t("vocabularyLevelEmpty")} />
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <VocabularyCategoryCard
              key={category.id}
              category={category}
              index={index + 1}
              knownWordIds={knownWordIds}
              locked={
                !levelUnlocked ||
                !canAccessVocabularyCategory(category.id, knownWordIds)
              }
            />
          ))}
        </div>
      )}
    </>
  );
}
