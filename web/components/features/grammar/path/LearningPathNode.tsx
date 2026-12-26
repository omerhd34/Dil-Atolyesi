"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import {
  BookOpen,
  Check,
  ArrowRight,
  Clock3,
  Layers,
  Lock,
  Play,
} from "lucide-react";
import { SectionEntryLink } from "@/components/features/entry/SectionEntryLink";
import type {
  LearningStepState,
  LearningUnitStep,
} from "@/lib/grammar/learningPath";
import { learningStepEntry } from "@/lib/grammar/learningStepEntry";
import { cn } from "@/lib/utils";

const STEP_ICONS = {
  topic: BookOpen,
  tense: Clock3,
  review: Layers,
} as const;

type LearningPathNodeProps = {
  step: LearningUnitStep;
  state: LearningStepState;
  current: boolean;
  x: number;
  y: number;
};

export function LearningPathNode({
  step,
  state,
  current,
  x,
  y,
}: LearningPathNodeProps) {
  const t = useTranslations("Dashboard");
  const title =
    step.kind === "review" ? t("combinedExerciseTitle") : step.topic.title;
  const href =
    step.kind === "review"
      ? `/grammar/combined/${step.combined.id}`
      : `/grammar/${step.topic.id}/lesson`;
  const entry = learningStepEntry(step, state);
  const Icon = state.locked ? Lock : STEP_ICONS[step.kind];
  const inProgress = state.percent > 0 && !state.done;
  const label = step.xp > 0 ? null : t("lesson");
  const status = state.locked
    ? label
    : state.done
      ? t("pathDone")
      : inProgress
        ? t("combinedExerciseProgress", { progress: state.percent })
        : label;

  const content = (
    <>
      {inProgress ? <span className="path-node__progress" aria-hidden /> : null}
      <span className="path-node__coin" aria-hidden>
        {current ? (
          <Play className="size-7 translate-x-0.5" fill="currentColor" />
        ) : (
          <Icon className="size-7" strokeWidth={2} />
        )}
        {state.done ? (
          <span className="path-node__check">
            <Check className="size-3.5" strokeWidth={3.5} />
          </span>
        ) : null}
      </span>
      <span className="path-node__label">
        <span className="path-node__label-title line-clamp-3 text-xl leading-snug font-bold text-brand-950 dark:text-brand-100">
          {title}
        </span>
        <span className="path-node__meta mt-0.5 flex flex-wrap items-center gap-x-3 text-sm font-semibold text-brand-700 tabular-nums dark:text-brand-300">
          {status}
          {state.locked ? (
            <span className="sr-only"> {t("locked")}</span>
          ) : null}
        </span>
      </span>
    </>
  );

  return (
    <li
      className={cn("path-stop", `path-tone-${step.kind}`)}
      data-current={current}
      data-filled={current || state.done}
      data-locked={state.locked}
      data-side={x > 0 ? "left" : "right"}
      style={
        {
          "--stop-x": x,
          "--stop-y": `${y}px`,
          "--progress": state.percent,
        } as CSSProperties
      }
    >
      {state.locked ? (
        <div className="path-node path-node--static">{content}</div>
      ) : (
        <SectionEntryLink
          entry={entry}
          href={href}
          className="path-node"
          aria-current={current ? "step" : undefined}
        >
          {content}
        </SectionEntryLink>
      )}

      {current && state.nextHref ? (
        <span className="path-bubble">
          <SectionEntryLink
            entry={entry}
            href={state.nextHref}
            className="path-cta"
          >
            {inProgress ? t("pathContinue") : t("pathStart")}
            <span className="sr-only">{title}</span>
            <span className="path-cta__icon" aria-hidden>
              <ArrowRight className="size-4" strokeWidth={2.75} />
            </span>
          </SectionEntryLink>
        </span>
      ) : null}
    </li>
  );
}
