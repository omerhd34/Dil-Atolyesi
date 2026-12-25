"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { StopPath } from "@/components/features/path/StopPath";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { usePlacementLevel } from "@/hooks/usePlacementLevel";
import { skillLevelEntryPath } from "@/lib/cefrPaths";
import { CEFR_LEVEL_ORDER } from "@/lib/topicAccess";

export type SkillLevelPathItem = {
  level: CefrLevel;
  unlocked: boolean;
  sectionIds: readonly string[];
  percent: number;
};

type SkillLevelPathProps = {
  items: readonly SkillLevelPathItem[];
  basePath: string;
  description: string;
  formatCount?: (count: number) => string;
  tone: string;
  mark: ReactNode;
};

export function SkillLevelPath({
  items,
  basePath,
  description,
  formatCount,
  tone,
  mark,
}: SkillLevelPathProps) {
  const t = useTranslations("Dashboard");
  const placementLevel = usePlacementLevel();
  const placementIndex = placementLevel
    ? CEFR_LEVEL_ORDER.indexOf(placementLevel)
    : 0;
  const levels = items.map((item) => ({
    ...item,
    count: item.sectionIds.length,
    done: item.sectionIds.length > 0 && item.percent >= 100,
  }));
  const filled = levels.filter((item) => item.count > 0);
  const open = filled.filter((item) => item.unlocked && !item.done);
  const current =
    open.find(
      (item) => CEFR_LEVEL_ORDER.indexOf(item.level) >= placementIndex,
    ) ?? open[0];
  const overall =
    filled.length > 0
      ? Math.round(
          filled.reduce((sum, item) => sum + item.percent, 0) / filled.length,
        )
      : 0;

  return (
    <StopPath
      rowHeight={136}
      currentKey={current?.level}
      summary={{
        tone,
        mark,
        percent: overall,
        title: t("pathLevelsDone", {
          done: levels.filter((item) => item.done).length,
          total: levels.length,
        }),
        description,
      }}
      stops={levels.map((item) => ({
        key: item.level,
        tone: item.level.toLowerCase(),
        coin: item.level,
        title: t(`vocabularyLevels.${item.level}.name`),
        facts: [
          item.count > 0
            ? (formatCount?.(item.count) ??
              t("skillLevelSectionCount", { count: item.count }))
            : t("skillLevelSoon"),
        ],
        href: skillLevelEntryPath(basePath, item.level, item.sectionIds),
        percent: item.percent,
        started: item.percent > 0,
        done: item.done,
        locked: !item.unlocked,
      }))}
    />
  );
}
