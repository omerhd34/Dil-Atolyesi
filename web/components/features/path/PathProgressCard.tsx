"use client";

import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Trophy } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import type { SectionEntry } from "@/lib/sectionEntry/types";
import { useSectionEntry } from "@/hooks/useSectionEntry";
import { Link } from "@/i18n/navigation";

type PathProgressCardProps = {
  tone: string;
  mark: ReactNode;
  percent: number;
  progressAria: string;
  title: string;
  description: string;
  href?: string;
  entry?: SectionEntry;
  started: boolean;
};

export function PathProgressCard({
  tone,
  mark,
  percent,
  progressAria,
  title,
  description,
  href,
  entry,
  started,
}: PathProgressCardProps) {
  const t = useTranslations("Dashboard");
  const { busy, handleClick } = useSectionEntry(entry, href ?? "");

  return (
    <div
      className={`path-hero path-tone-${tone}`}
      style={{ "--progress": percent } as CSSProperties}
    >
      <span className="path-hero__mark" aria-hidden>
        {mark}
      </span>

      <div className="relative flex flex-wrap items-center gap-x-5 gap-y-5">
        <span className="path-hero__coin" aria-hidden>
          {mark}
        </span>
        <div className="min-w-0 flex-1 basis-44">
          <p className="text-2xl font-bold tracking-tight sm:text-4xl text-balance tabular-nums">
            {title}
          </p>
          <p className="mt-1.5 text-base font-medium text-pretty sm:text-lg">
            <BoldMessageText
              text={description}
              emphasisClassName="font-bold text-white"
            />
          </p>
        </div>

        {href ? (
          <Link
            href={href}
            className="path-cta w-full sm:w-auto"
            aria-busy={busy}
            onClick={handleClick}
          >
            {started ? t("pathContinue") : t("pathStart")}
            <span className="path-cta__icon" aria-hidden>
              <ArrowRight className="size-4" strokeWidth={2.75} />
            </span>
          </Link>
        ) : null}
      </div>

      <div className="relative mt-6 flex items-center gap-3 sm:mt-7">
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label={progressAria}
          className="path-hero__road"
        >
          <span className="path-hero__fill" />
          <span className="path-hero__marker">
            {t("combinedExerciseProgress", { progress: percent })}
          </span>
        </div>
        <span
          className="path-hero__goal"
          data-done={percent >= 100}
          aria-hidden
        >
          <Trophy className="size-5" strokeWidth={2.25} />
        </span>
      </div>
    </div>
  );
}
