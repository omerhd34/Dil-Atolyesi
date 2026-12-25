"use client";

import { useMemo } from "react";
import { LearningPathExam } from "@/components/features/grammar/path/LearningPathExam";
import { LearningPathSummary } from "@/components/features/grammar/path/LearningPathSummary";
import { LearningPathUnit } from "@/components/features/grammar/path/LearningPathUnit";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { useLearningPathProgress } from "@/hooks/useLearningPathProgress";
import {
  buildLearningPath,
  findCurrentStepKey,
  INITIAL_STEP_STATE,
} from "@/lib/grammar/learningPath";

type LearningPathProps = {
  level: CefrLevel;
  percent: number;
  examPassed: boolean;
};

export function LearningPath({
  level,
  percent,
  examPassed,
}: LearningPathProps) {
  const path = useMemo(() => buildLearningPath(level), [level]);
  const states = useLearningPathProgress(path.steps, examPassed);
  const currentKey = findCurrentStepKey(path.steps, states);

  return (
    <div className="learning-path space-y-8">
      <LearningPathSummary
        level={level}
        path={path}
        states={states}
        percent={percent}
        currentState={currentKey ? states[currentKey] : undefined}
      />
      <div>
        {path.units.map((unit, index) => (
          <LearningPathUnit
            key={unit.index}
            unit={unit}
            states={states}
            currentKey={currentKey}
            isLast={index === path.units.length - 1 && path.exams.length === 0}
          />
        ))}
        {path.exams.map((step) => (
          <LearningPathExam
            key={step.key}
            step={step}
            state={states[step.key] ?? INITIAL_STEP_STATE}
          />
        ))}
      </div>
    </div>
  );
}
