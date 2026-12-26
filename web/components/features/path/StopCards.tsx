"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Check, Lock } from "lucide-react";
import { SectionEntryLink } from "@/components/features/entry/SectionEntryLink";
import type { PathStop } from "@/components/features/path/StopPath";
import { stopCardsGridClass } from "@/components/features/path/stopCardsLayout";

const CARD_CLASS =
  "path-card glass-surface flex h-full overflow-hidden rounded-[20px] sm:flex-col";

export function StopCard({ stop }: { stop: PathStop }) {
  const t = useTranslations("Dashboard");
  const percent = stop.done ? 100 : stop.percent;
  const content = (
    <>
      <span className="path-card__top">
        <span className="path-card__band" aria-hidden>
          <span className="path-card__mark">{stop.coin}</span>
        </span>
        <span className="path-card__coin">
          <span className="path-node__coin text-2xl font-bold">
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
        </span>
      </span>
      <span className="path-card__label flex min-w-0 flex-1 flex-col p-4 sm:p-5 sm:pt-11">
        <span className="path-card__title text-xl leading-snug font-bold text-brand-950 dark:text-brand-100">
          {stop.title}
        </span>
        {stop.titleEn ? (
          <span
            lang="en"
            className="text-sm font-medium text-brand-600 italic dark:text-brand-300"
          >
            {stop.titleEn}
          </span>
        ) : null}
        {stop.blurb ? (
          <span className="mt-1 text-sm text-pretty text-brand-700 dark:text-brand-300">
            {stop.blurb}
          </span>
        ) : null}
        <span className="mt-auto flex items-baseline justify-between gap-3 pt-3 text-sm font-semibold tabular-nums">
          <span className="text-brand-700 dark:text-brand-300">
            {[...stop.facts, ...(stop.sideFacts ?? [])].join(", ")}
          </span>
          <span className={stop.locked ? "sr-only" : "text-(--tone-ink)"}>
            {stop.locked
              ? t("locked")
              : stop.done
                ? t("pathDone")
                : t("combinedExerciseProgress", { progress: percent })}
          </span>
        </span>
        <span className="path-card__bar mt-2" aria-hidden>
          <span />
        </span>
      </span>
    </>
  );

  return (
    <li
      className={`path-choice path-tone-${stop.tone}`}
      data-locked={stop.locked}
      style={{ "--progress": percent } as CSSProperties}
    >
      {stop.locked ? (
        <div className={CARD_CLASS}>{content}</div>
      ) : (
        <SectionEntryLink
          entry={stop.entry}
          href={stop.href}
          className={CARD_CLASS}
        >
          {content}
        </SectionEntryLink>
      )}
    </li>
  );
}

export function StopCards({
  stops,
  label,
}: {
  stops: readonly PathStop[];
  label?: string;
}) {
  return (
    <ol aria-label={label} className={stopCardsGridClass(stops.length)}>
      {stops.map((stop) => (
        <StopCard key={stop.key} stop={stop} />
      ))}
    </ol>
  );
}
