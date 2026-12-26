"use client";

import { useTranslations } from "next-intl";
import { PathProgressCard } from "@/components/features/path/PathProgressCard";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type {
  LearningPathData,
  LearningStepState,
} from "@/lib/grammar/learningPath";
import { learningStepEntry } from "@/lib/grammar/learningStepEntry";

type LearningPathSummaryProps = {
  level: CefrLevel;
  path: LearningPathData;
  states: Record<string, LearningStepState>;
  percent: number;
  currentKey: string | null;
};

export function LearningPathSummary({
  level,
  path,
  states,
  percent,
  currentKey,
}: LearningPathSummaryProps) {
  const t = useTranslations("Dashboard");
  const currentStep = path.steps.find((step) => step.key === currentKey);
  const currentState = currentKey ? states[currentKey] : undefined;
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
      entry={
        currentStep && currentState
          ? learningStepEntry(currentStep, currentState)
          : undefined
      }
      started={started}
    />
  );
}
