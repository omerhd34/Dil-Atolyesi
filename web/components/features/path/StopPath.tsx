"use client";

import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, Lock } from "lucide-react";
import { PathProgressCard } from "@/components/features/path/PathProgressCard";
import { PathRoad } from "@/components/features/path/PathRoad";
import { StopCards } from "@/components/features/path/StopCards";
import { Link } from "@/i18n/navigation";
import type { SectionEntry } from "@/lib/sectionEntry/types";
import { cn } from "@/lib/utils";

const FIRST_STOP_Y = 64;
const CURRENT_EXTRA = 64;
const TAIL_HEIGHT = 80;
const STOP_OFFSETS = [0, 1, 0, -1] as const;

export type PathStop = {
  key: string;
  tone: string;
  coin: ReactNode;
  title: string;
  titleEn?: string;
  blurb?: string;
  facts: string[];
  sideFacts?: string[];
  href: string;
  entry?: SectionEntry;
  percent: number;
  started: boolean;
  done: boolean;
  locked: boolean;
};

type StopPathProps = {
  stops: readonly PathStop[];
  currentKey?: string;
  summary: {
    tone: string;
    mark: ReactNode;
    percent: number;
    title: string;
    description: string;
  };
  rowHeight?: number;
  label?: string;
  anyOrder?: boolean;
};

export function StopPath({
  stops,
  currentKey,
  summary,
  rowHeight = 156,
  label,
  anyOrder = false,
}: StopPathProps) {
  const t = useTranslations("Dashboard");
  const currentIndex = stops.findIndex((stop) => stop.key === currentKey);
  const current = stops[currentIndex];
  const placed = stops.map((stop, index) => ({
    ...stop,
    x: STOP_OFFSETS[index % STOP_OFFSETS.length] ?? 0,
    y:
      FIRST_STOP_Y +
      index * rowHeight +
      (currentIndex >= 0 && index >= currentIndex ? CURRENT_EXTRA : 0),
  }));
  const height = (placed[placed.length - 1]?.y ?? 0) + TAIL_HEIGHT;

  return (
    <div className="learning-path space-y-4">
      <PathProgressCard
        tone={summary.tone}
        mark={summary.mark}
        percent={summary.percent}
        progressAria={t("pathOverallProgressAria", {
          progress: summary.percent,
        })}
        title={summary.title}
        description={summary.description}
        href={current?.href}
        entry={current?.entry}
        started={stops.some((stop) => stop.started)}
      />

      {anyOrder ? (
        <StopCards stops={stops} label={label} />
      ) : (
        <div className="@container relative" style={{ height }}>
          <PathRoad
            points={placed}
            doneSegments={placed.map((stop) => stop.done)}
            height={height}
          />
          <ol aria-label={label}>
            {placed.map((stop) => {
              const isCurrent = stop.key === currentKey;
              const inProgress = !stop.locked && stop.percent > 0 && !stop.done;
              const status = stop.locked
                ? t("locked")
                : stop.done
                  ? t("pathDone")
                  : inProgress
                    ? t("combinedExerciseProgress", { progress: stop.percent })
                    : null;
              const sideFacts = stop.sideFacts ?? [];
              const hasSide = sideFacts.length > 0;
              const renderFacts = (facts: readonly string[]) =>
                facts.map((fact) => (
                  <span
                    key={fact}
                    className="text-brand-700 dark:text-brand-300"
                  >
                    {fact}
                  </span>
                ));
              const side = renderFacts(sideFacts);
              const content = (
                <>
                  {inProgress ? (
                    <span className="path-node__progress" aria-hidden />
                  ) : null}
                  <span className="path-node__coin text-3xl font-bold">
                    {stop.coin}
                    {stop.done || stop.locked ? (
                      <span className="path-node__check" aria-hidden>
                        {stop.locked ? (
                          <Lock className="size-3" strokeWidth={2.5} />
                        ) : (
                          <Check className="size-3.5" strokeWidth={3.5} />
                        )}
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={cn(
                      "path-node__label",
                      hasSide && stop.blurb && "sm:max-w-56",
                    )}
                  >
                    <span className="block">
                      <span className="path-node__label-title block text-xl leading-snug font-bold text-brand-950 dark:text-brand-100">
                        {stop.title}
                      </span>
                      {stop.titleEn ? (
                        <span
                          lang="en"
                          className="block text-sm font-medium text-brand-600 italic dark:text-brand-300"
                        >
                          {stop.titleEn}
                        </span>
                      ) : null}
                    </span>
                    {stop.blurb ? (
                      <span className="mt-0.5 line-clamp-3 text-sm text-pretty text-brand-700 dark:text-brand-300">
                        {stop.blurb}
                      </span>
                    ) : null}
                    <span className="path-node__meta mt-1 flex flex-wrap gap-x-3 text-sm font-semibold tabular-nums">
                      {status ? (
                        <span
                          className={
                            stop.locked ? "sr-only" : "text-(--tone-ink)"
                          }
                        >
                          {status}
                        </span>
                      ) : null}
                      {renderFacts(stop.facts)}
                      {hasSide ? (
                        <span className="contents sm:hidden">{side}</span>
                      ) : null}
                    </span>
                  </span>
                  {hasSide ? (
                    <span className="path-node__side text-base font-semibold tabular-nums">
                      {side}
                    </span>
                  ) : null}
                </>
              );

              return (
                <li
                  key={stop.key}
                  className={`path-stop path-stop--level path-tone-${stop.tone}`}
                  data-current={isCurrent}
                  data-filled={isCurrent || stop.done}
                  data-locked={stop.locked}
                  data-side={stop.x > 0 ? "left" : "right"}
                  style={
                    {
                      "--stop-x": stop.x,
                      "--stop-y": `${stop.y}px`,
                      "--progress": stop.percent,
                    } as CSSProperties
                  }
                >
                  {!stop.locked ? (
                    <Link
                      href={stop.href}
                      className="path-node"
                      aria-current={isCurrent ? "step" : undefined}
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="path-node path-node--static">{content}</div>
                  )}
                  {isCurrent && !stop.locked ? (
                    <span className="path-bubble">
                      <Link href={stop.href} className="path-cta">
                        {stop.started ? t("pathContinue") : t("pathStart")}
                        <span className="sr-only">{stop.title}</span>
                        <span className="path-cta__icon" aria-hidden>
                          <ArrowRight className="size-4" strokeWidth={2.75} />
                        </span>
                      </Link>
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
