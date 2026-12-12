"use client";

import { useTranslations } from "next-intl";
import { CefrLevelCard } from "@/components/features/dashboard/CefrLevelCard";
import type { VocabularyLevel } from "@/data/vocabulary";
import { vocabularyLevelPath } from "@/lib/vocabularyPaths";

type VocabularyLevelCardProps = {
  level: VocabularyLevel;
  unlocked: boolean;
  wordCount: number;
  sectionCount: number;
  percent: number;
  onLocked: (level: VocabularyLevel) => void;
};

export function VocabularyLevelCard({
  level,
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
      blurb={t(`vocabularyLevels.${level}.blurb`)}
      badge={t("vocabularyLevelSectionCount", { count: sectionCount })}
      meta={t("vocabularyLevelWordCount", { count: wordCount })}
      percent={percent}
      unlocked={unlocked}
      href={vocabularyLevelPath(level)}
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
