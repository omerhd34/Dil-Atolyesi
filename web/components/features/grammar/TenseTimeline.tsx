"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const TIMELINE_TICKS = [8, 22, 36, 50, 64, 78, 92] as const;
const NOW_PERCENT = 50;

export type TenseTimelineProps = {
  anchorPercent: number;
  spanStartPercent: number;
  spanEndPercent: number;
  description: string;
  className?: string;
};

function tickInSpan(
  percent: number,
  spanStart: number,
  spanEnd: number,
): boolean {
  return percent >= spanStart && percent <= spanEnd;
}

export function TenseTimeline({
  anchorPercent,
  spanStartPercent,
  spanEndPercent,
  description,
  className,
}: TenseTimelineProps) {
  const t = useTranslations("GrammarTenses.timeline");

  const spanWidth = Math.max(0, spanEndPercent - spanStartPercent);
  const emphasizeNow = Math.abs(anchorPercent - NOW_PERCENT) < 10;
  const anchorNearNow = Math.abs(anchorPercent - NOW_PERCENT) < 4;

  return (
    <div className={cn("space-y-5", className)}>
      <div className="relative pt-0.5">
        <div className="grid grid-cols-3 gap-2 text-xs sm:text-sm">
          <span className="font-medium text-muted-foreground">
            {<BoldMessageText text={t("past")} />}
          </span>
          <span
            className={cn(
              "text-center text-[0.65rem] font-bold tracking-[0.2em] uppercase sm:text-xs",
              emphasizeNow
                ? "text-sky-500 dark:text-sky-400"
                : "text-muted-foreground",
            )}
          >
            {<BoldMessageText text={t("now")} />}
          </span>
          <span className="text-end font-medium text-muted-foreground">
            {<BoldMessageText text={t("future")} />}
          </span>
        </div>

        <div
          className="relative mt-4 h-16 sm:h-18"
          role="img"
          aria-label={t("chartAria", { description })}
        >
          <div
            aria-hidden
            className="absolute inset-x-[3%] top-1/2 h-px -translate-y-1/2 bg-border/80"
          />

          <div
            aria-hidden
            className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-sky-500/25 blur-md transition-[left,width] duration-500 ease-out"
            style={{
              left: `${spanStartPercent}%`,
              width: `${spanWidth}%`,
            }}
          />
          <div
            aria-hidden
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-linear-to-r from-sky-600 via-sky-400 to-cyan-400 transition-[left,width] duration-500 ease-out"
            style={{
              left: `${spanStartPercent}%`,
              width: `${spanWidth}%`,
            }}
          />

          {TIMELINE_TICKS.map((tick) => {
            const inSpan = tickInSpan(tick, spanStartPercent, spanEndPercent);
            const isNowTick = tick === NOW_PERCENT;
            return (
              <div
                key={tick}
                aria-hidden
                className={cn(
                  "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300",
                  isNowTick &&
                    inSpan &&
                    "size-3 bg-sky-400 shadow-[0_0_10px_rgb(56_189_248/0.5)]",
                  isNowTick && !inSpan && "size-2 bg-muted-foreground/35",
                  !isNowTick && inSpan && "size-1.5 bg-sky-400/90",
                  !isNowTick && !inSpan && "size-1 bg-muted-foreground/30",
                )}
                style={{ left: `${tick}%` }}
              />
            );
          })}

          {anchorNearNow ? null : (
            <>
              <div
                aria-hidden
                className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400 shadow-[0_0_14px_rgb(56_189_248/0.65)] ring-2 ring-sky-400/25 transition-[left] duration-500 ease-out"
                style={{ left: `${anchorPercent}%` }}
              />
              <div
                aria-hidden
                className="absolute top-[calc(50%+11px)] h-2.5 w-px -translate-x-1/2 bg-sky-400/75 transition-[left] duration-500 ease-out"
                style={{ left: `${anchorPercent}%` }}
              />
            </>
          )}

          <div
            aria-hidden
            className="absolute top-[calc(50%+11px)] h-2.5 w-px -translate-x-1/2 bg-muted-foreground/35"
            style={{ left: `${NOW_PERCENT}%` }}
          />
        </div>
      </div>

      <p className="rounded-xl border border-border/50 bg-muted/25 px-4 py-3 text-sm leading-relaxed text-foreground/90 dark:bg-muted/15">
        {description}
      </p>
    </div>
  );
}
