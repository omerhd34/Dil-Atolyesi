"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { SpellCheck2 } from "lucide-react";
import { StopPath } from "@/components/features/path/StopPath";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { skillLevelPath } from "@/lib/cefrPaths";
import { buildLearningPath } from "@/lib/grammar/learningPath";
import {
  canAccessLevel,
  CEFR_LEVEL_ORDER,
  isLevelExamPassed,
} from "@/lib/topicAccess";

type GrammarLevelPathProps = {
  percents: Partial<Record<CefrLevel, number>>;
  passedExams: readonly CefrLevel[];
  placementLevel: CefrLevel | null;
};

export function GrammarLevelPath({
  percents,
  passedExams,
  placementLevel,
}: GrammarLevelPathProps) {
  const t = useTranslations("Dashboard");
  const totals = useMemo(
    () =>
      CEFR_LEVEL_ORDER.map((level) => {
        const path = buildLearningPath(level);
        return {
          level,
          units: path.units.length,
          xp: path.steps.reduce((sum, step) => sum + step.xp, 0),
        };
      }),
    [],
  );

  const levels = totals.map((item) => ({
    ...item,
    percent: percents[item.level] ?? 0,
    passed: isLevelExamPassed(item.level, passedExams),
    unlocked: canAccessLevel(item.level, passedExams),
  }));
  const placementIndex = placementLevel
    ? Math.max(0, CEFR_LEVEL_ORDER.indexOf(placementLevel))
    : 0;
  const openLevels = levels.filter((item) => item.unlocked && !item.passed);
  const current =
    openLevels.find(
      (item) => CEFR_LEVEL_ORDER.indexOf(item.level) >= placementIndex,
    ) ?? openLevels[0];
  const overall = Math.round(
    levels.reduce((sum, item) => sum + item.percent, 0) / levels.length,
  );

  return (
    <StopPath
      currentKey={current?.level}
      summary={{
        tone: "topic",
        mark: <SpellCheck2 />,
        percent: overall,
        title: t("pathLevelsDone", {
          done: levels.filter((item) => item.passed).length,
          total: levels.length,
        }),
        description: t("pathSummary", {
          units: levels.reduce((sum, item) => sum + item.units, 0),
          xp: levels.reduce((sum, item) => sum + item.xp, 0),
        }),
      }}
      stops={levels.map((item) => ({
        key: item.level,
        tone: item.level.toLowerCase(),
        coin: item.level,
        title: t(`vocabularyLevels.${item.level}.name`),
        blurb: t(`grammarLevels.${item.level}.blurb`),
        facts: [],
        sideFacts: [t("pathUnitCount", { count: item.units })],
        href: skillLevelPath("/grammar", item.level),
        percent: item.percent,
        started: item.percent > 0 || item.passed,
        done: item.passed,
        locked: !item.unlocked,
      }))}
    />
  );
}
