"use client";

import { useTranslations } from "next-intl";
import { PathProgressCard } from "@/components/features/path/PathProgressCard";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type {
  LearningPathData,
  LearningStepState,
} from "@/lib/grammar/learningPath";

type LearningPathSummaryProps = {
  level: CefrLevel;
  path: LearningPathData;
  states: Record<string, LearningStepState>;
  percent: number;
  currentState?: LearningStepState;
};

export function LearningPathSummary({
  level,
  path,
  states,
  percent,
  currentState,
}: LearningPathSummaryProps) {
  const t = useTranslations("Dashboard");
  const countable = path.steps.filter((step) => step.hasWork);
  const done = countable.filter((step) => states[step.key]?.done).length;
  const totalXp = path.steps.reduce((sum, step) => sum + step.xp, 0);
  const started = percent > 0 || (currentState?.percent ?? 0) > 0 || done > 0;

  return (
    <PathProgressCard
      tone={level.toLowerCase()}
      mark={level}
      percent={percent}
      progressAria={t("pathLevelProgressAria", { progress: percent })}
      title={t("pathStepsDone", { done, total: countable.length })}
      description={t("pathSummary", { units: path.units.length, xp: totalXp })}
      href={currentState?.nextHref}
      started={started}
    />
  );
}
