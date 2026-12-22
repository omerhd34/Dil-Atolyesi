"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { BookA } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { VocabularyCategoryCard } from "@/components/features/dashboard/VocabularyCategoryCard";
import { VocabularyLevelCard } from "@/components/features/dashboard/VocabularyLevelCard";
import { VocabularySectionSkeleton } from "@/components/features/dashboard/VocabularySectionSkeleton";
import { VocabularyWordClassCard } from "@/components/features/dashboard/VocabularyWordClassCard";
import { VocabularyLearnQuotaBanner } from "@/components/features/vocabulary/VocabularyLearnQuotaBanner";
import {
  VocabularyWordSearchInput,
  VocabularyWordSearchResults,
} from "@/components/features/vocabulary/VocabularyWordSearch";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelPicker";
import {
  VOCABULARY_LEVEL_ORDER,
  VOCABULARY_WORD_CLASS_ORDER,
  getVocabularyCategoriesByLevel,
  type VocabularyLevel,
  type VocabularyWordClass,
} from "@/data/vocabulary";
import { useRouter } from "@/i18n/navigation";
import {
  canAccessVocabularyCategory,
  canAccessVocabularyLevel,
  getRequiredVocabularyLevelToUnlock,
  getVocabularyLevelStats,
  getVocabularyWordClassStats,
} from "@/lib/vocabularyAccess";
import {
  vocabularyLevelPath,
  vocabularyWordClassPath,
} from "@/lib/vocabularyPaths";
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
  const [lockedLevel, setLockedLevel] = useState<VocabularyLevel | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const placementLevel = usePlacementLevel();
  const { data: knownWords, isLoading } = useKnownVocabularyWordsQuery();

  const knownWordIds = useMemo(
    () => new Set((knownWords?.words ?? []).map((word) => word.id)),
    [knownWords],
  );

  const levelsWithWords = useMemo(
    () =>
      activeWordClass
        ? VOCABULARY_LEVEL_ORDER.filter((level) =>
            getVocabularyCategoriesByLevel(level, activeWordClass).some(
              (category) => category.words.length > 0,
            ),
          )
        : VOCABULARY_LEVEL_ORDER,
    [activeWordClass],
  );

  const knownReady = Boolean(knownWords) || !isLoading;
  const levelOpen =
    activeWordClass !== null &&
    activeLevel !== null &&
    knownReady &&
    canAccessVocabularyLevel(activeLevel, knownWordIds, activeWordClass);

  useEffect(() => {
    if (!knownReady || !activeLevel || !activeWordClass) {
      return;
    }
    if (canAccessVocabularyLevel(activeLevel, knownWordIds, activeWordClass)) {
      setSelectedLevel(activeLevel);
      return;
    }
    router.replace(vocabularyWordClassPath(activeWordClass), { scroll: false });
  }, [
    activeLevel,
    activeWordClass,
    knownReady,
    knownWordIds,
    router,
    setSelectedLevel,
  ]);

  if (!knownReady) {
    return (
      <VocabularySectionSkeleton
        embedded
        variant={
          activeWordClass && activeLevel
            ? "categories"
            : activeWordClass
              ? "levels"
              : "classes"
        }
      />
    );
  }

  const requiredLevel = lockedLevel
    ? getRequiredVocabularyLevelToUnlock(lockedLevel)
    : null;

  const wordClassTitle = activeWordClass
    ? t(`vocabularyWordClasses.${activeWordClass}.title`)
    : "";
  const wordClassName = activeWordClass
    ? t(`vocabularyWordClasses.${activeWordClass}.name`)
    : "";

  const totalWordCount = VOCABULARY_WORD_CLASS_ORDER.reduce(
    (sum, wordClass) =>
      sum + getVocabularyWordClassStats(wordClass, knownWordIds).wordCount,
    0,
  );

  let subtitle = t("vocabularySubtitle");
  let backLink: ReactNode = (
    <Badge
      variant="secondary"
      className="px-3 py-1 text-sm tabular-nums text-brand-800 dark:text-brand-100"
    >
      <span>
        <BoldMessageText
          text={t("vocabularyTotalWordCount", { count: totalWordCount })}
        />
      </span>
    </Badge>
  );

  if (levelOpen && activeLevel && activeWordClass) {
    subtitle = t("vocabularyWordClassLevelSubtitle", {
      wordClass: wordClassName,
      level: activeLevel,
      name: t(`vocabularyLevels.${activeLevel}.name`),
    });
    backLink = (
      <SkillLevelBackLink href={vocabularyWordClassPath(activeWordClass)} />
    );
  } else if (activeWordClass) {
    subtitle = t("vocabularyWordClassViewSubtitle", {
      wordClass: wordClassTitle,
      name: wordClassName,
    });
    backLink = (
      <SkillLevelBackLink
        href="/vocabulary"
        label={t("vocabularyBackToWordClasses")}
      />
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
        title={activeWordClass ? wordClassName : t("vocabularyTitle")}
        titleEn={activeWordClass ? wordClassTitle : tSkills("vocabulary.en")}
        subtitle={subtitle}
        icon={BookA}
        iconClassName="border-teal-500/30 bg-teal-500/12 text-teal-800 dark:text-teal-200"
        action={backLink}
      />

      {levelOpen && activeLevel && activeWordClass ? (
        <>
          <VocabularyLevelCategories
            level={activeLevel}
            wordClass={activeWordClass}
            knownWordIds={knownWordIds}
          />
          <SkillLevelNextLink
            basePath="/vocabulary"
            level={activeLevel}
            order={levelsWithWords}
            isUnlocked={(level) =>
              canAccessVocabularyLevel(level, knownWordIds, activeWordClass)
            }
            onLocked={setLockedLevel}
            hrefForLevel={(level) =>
              vocabularyLevelPath(level, activeWordClass)
            }
          />
        </>
      ) : activeWordClass ? (
        <>
          <VocabularyLearnQuotaBanner />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {levelsWithWords.map((level) => {
              const stats = getVocabularyLevelStats(
                level,
                knownWordIds,
                activeWordClass,
              );
              const titles = getVocabularyCategoriesByLevel(
                level,
                activeWordClass,
              ).map((category) => category.title);
              return (
                <VocabularyLevelCard
                  key={level}
                  level={level}
                  wordClass={activeWordClass}
                  blurb={
                    titles.length > 0
                      ? titles.join(", ")
                      : t("vocabularyLevelEmpty")
                  }
                  unlocked={canAccessVocabularyLevel(
                    level,
                    knownWordIds,
                    activeWordClass,
                  )}
                  wordCount={stats.wordCount}
                  sectionCount={stats.sectionCount}
                  percent={stats.percent}
                  onLocked={setLockedLevel}
                />
              );
            })}
          </div>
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
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {VOCABULARY_WORD_CLASS_ORDER.map((wordClass) => {
                  const stats = getVocabularyWordClassStats(
                    wordClass,
                    knownWordIds,
                  );
                  return (
                    <VocabularyWordClassCard
                      key={wordClass}
                      wordClass={wordClass}
                      wordCount={stats.wordCount}
                      levelCount={stats.levelCount}
                      percent={stats.percent}
                    />
                  );
                })}
              </div>
            </>
          )}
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
  wordClass,
  knownWordIds,
}: {
  level: VocabularyLevel;
  wordClass: VocabularyWordClass;
  knownWordIds: ReadonlySet<string>;
}) {
  const t = useTranslations("Dashboard");
  const categories = getVocabularyCategoriesByLevel(level, wordClass);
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
