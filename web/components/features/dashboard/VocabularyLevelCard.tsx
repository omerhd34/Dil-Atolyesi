"use client";

import { useTranslations } from "next-intl";
import { CefrLevelCard } from "@/components/features/dashboard/CefrLevelCard";
import type { VocabularyLevel, VocabularyWordClass } from "@/data/vocabulary";
import { vocabularyLevelPath } from "@/lib/vocabularyPaths";

type VocabularyLevelCardProps = {
  level: VocabularyLevel;
  wordClass?: VocabularyWordClass;
  blurb?: string;
  unlocked: boolean;
  wordCount: number;
  sectionCount: number;
  percent: number;
  onLocked: (level: VocabularyLevel) => void;
};

export function VocabularyLevelCard({
  level,
  wordClass,
  blurb,
  unlocked,
  wordCount,
  sectionCount,
  percent,
  onLocked,
}: VocabularyLevelCardProps) {
  const t = useTranslations("Dashboard");
  const name = t(`vocabularyLevels.${level}.name`);

  return (
    <CefrLevelCard
      level={level}
      name={name}
      blurb={blurb ?? t(`vocabularyLevels.${level}.blurb`)}
      badge={t("vocabularyLevelSectionCount", { count: sectionCount })}
      meta={t("vocabularyLevelWordCount", { count: wordCount })}
      percent={percent}
      unlocked={unlocked}
      href={vocabularyLevelPath(level, wordClass)}
      openAria={t("vocabularyLevelOpenAria", { level, name })}
      lockedAria={t("vocabularyLevelLockedTitle", { level })}
      progressAria={
        unlocked
          ? t("vocabularyLevelProgressAria", { level, progress: percent })
          : t("vocabularyLevelLockedTitle", { level })
      }
      onLocked={() => onLocked(level)}
    />
  );
}
