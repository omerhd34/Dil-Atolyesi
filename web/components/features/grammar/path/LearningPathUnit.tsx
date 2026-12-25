"use client";

import { useTranslations } from "next-intl";
import { Check, Lock } from "lucide-react";
import { LearningPathNode } from "@/components/features/grammar/path/LearningPathNode";
import { PathRoad, type PathPoint } from "@/components/features/path/PathRoad";
import { Card } from "@/components/ui/Card";
import {
  INITIAL_STEP_STATE,
  type LearningStepState,
  type LearningUnit,
} from "@/lib/grammar/learningPath";

const FIRST_STOP_Y = 84;
const ROW_HEIGHT = 124;
const CURRENT_EXTRA = 64;
const TAIL_HEIGHT = 92;
const STOP_OFFSETS = [0, 1, 0, -1] as const;

type LearningPathUnitProps = {
  unit: LearningUnit;
  states: Record<string, LearningStepState>;
  currentKey: string | null;
  isLast: boolean;
};

export function LearningPathUnit({
  unit,
  states,
  currentKey,
  isLast,
}: LearningPathUnitProps) {
  const t = useTranslations("Dashboard");
  const currentIndex = unit.steps.findIndex((step) => step.key === currentKey);
  const stops = unit.steps.map((step, index) => ({
    step,
    state: states[step.key] ?? INITIAL_STEP_STATE,
    x: STOP_OFFSETS[index % STOP_OFFSETS.length] ?? 0,
    y:
      FIRST_STOP_Y +
      index * ROW_HEIGHT +
      (currentIndex >= 0 && index >= currentIndex ? CURRENT_EXTRA : 0),
  }));
  const lastY = stops[stops.length - 1]?.y ?? 0;
  const height = lastY + TAIL_HEIGHT;
  const points: PathPoint[] = [{ x: 0, y: 0 }, ...stops];
  if (!isLast) {
    points.push({ x: 0, y: height });
  }
  const doneSegments = points
    .slice(1)
    .map((_, index) => stops[Math.max(0, index - 1)]?.state.done === true);
  const countable = unit.steps.filter((step) => step.hasWork);
  const done = countable.filter((step) => states[step.key]?.done).length;
  const unitDone = countable.length > 0 && done === countable.length;
  const locked = stops.length > 0 && stops.every((stop) => stop.state.locked);
  const headingId = `path-unit-${unit.index}`;

  return (
    <section aria-labelledby={headingId}>
      <Card className="relative z-1 mx-auto w-full flex-row items-center gap-4 p-3 pr-5 sm:w-fit sm:min-w-80">
        <span
          className="path-tile path-tone-topic size-12 rounded-[13px] text-2xl font-bold tabular-nums"
          data-locked={locked}
        >
          {unitDone ? (
            <Check className="size-6" strokeWidth={3} aria-hidden />
          ) : (
            <span aria-hidden>{unit.index}</span>
          )}
          {locked ? (
            <span className="path-node__check" aria-hidden>
              <Lock className="size-3" strokeWidth={2.5} />
            </span>
          ) : null}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id={headingId} className="section-title font-bold">
              {t("pathUnit", { index: unit.index })}
              {locked ? <span className="sr-only"> {t("locked")}</span> : null}
            </h2>
            <span className="shrink-0 text-sm font-semibold text-amber-800 tabular-nums dark:text-amber-300">
              {t("pathXp", { xp: unit.xp })}
            </span>
          </div>
          <p className="text-sm font-semibold text-brand-700 tabular-nums dark:text-brand-300">
            {t("pathStepsDone", { done, total: countable.length })}
          </p>
        </div>
      </Card>

      <div className="@container relative" style={{ height }}>
        <PathRoad points={points} doneSegments={doneSegments} height={height} />
        <ol>
          {stops.map((stop) => (
            <LearningPathNode
              key={stop.step.key}
              step={stop.step}
              state={stop.state}
              current={stop.step.key === currentKey}
              x={stop.x}
              y={stop.y}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
