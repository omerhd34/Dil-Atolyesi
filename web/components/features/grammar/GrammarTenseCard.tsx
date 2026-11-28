"use client";

import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  Check,
  History,
  Lock,
  Sparkles,
  Sun,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CardHeader, CardTitle } from "@/components/ui/Card";
import { DashboardProgressCard } from "@/components/features/dashboard/DashboardProgressCard";
import { dashboardItemTitleSecondary } from "@/components/features/dashboard/DashboardItemCardHeader";
import { Link } from "@/i18n/navigation";
import {
  grammarTensePagePath,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";
import { useTopicProgress } from "@/hooks/useTopicProgress";
import { useCanAccessTense } from "@/hooks/useCanAccessTense";
import { cn } from "@/lib/utils";

type GroupTone = "present" | "past" | "future";

type GrammarTenseCardProps = {
  tense: EnglishTenseDefinition;
  groupTone: GroupTone;
};

const toneStyles: Record<
  GroupTone,
  {
    icon: LucideIcon;
    wash: string;
    tile: string;
    bar: string;
    glow: string;
  }
> = {
  present: {
    icon: Sun,
    wash: "bg-linear-to-br from-sky-500/14 via-sky-400/8 to-sky-500/6 dark:from-sky-400/18 dark:via-sky-500/10 dark:to-sky-400/8",
    tile: "bg-sky-500/12 text-sky-700 ring-sky-500/25 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-sky-400/25",
    bar: "bg-linear-to-r from-sky-400 to-cyan-400",
    glow: "group-hover/tense:shadow-sky-500/20",
  },
  past: {
    icon: History,
    wash: "bg-linear-to-br from-rose-500/14 via-rose-400/8 to-rose-500/6 dark:from-rose-400/18 dark:via-rose-500/10 dark:to-rose-400/8",
    tile: "bg-rose-500/12 text-rose-700 ring-rose-500/25 dark:bg-rose-400/15 dark:text-rose-300 dark:ring-rose-400/25",
    bar: "bg-linear-to-r from-rose-400 to-orange-400",
    glow: "group-hover/tense:shadow-rose-500/20",
  },
  future: {
    icon: Sparkles,
    wash: "bg-linear-to-br from-violet-500/14 via-violet-400/8 to-violet-500/6 dark:from-violet-400/18 dark:via-violet-500/10 dark:to-violet-400/8",
    tile: "bg-violet-500/12 text-violet-700 ring-violet-500/25 dark:bg-violet-400/15 dark:text-violet-300 dark:ring-violet-400/25",
    bar: "bg-linear-to-r from-violet-400 to-fuchsia-400",
    glow: "group-hover/tense:shadow-violet-500/20",
  },
};

export function GrammarTenseCard({ tense, groupTone }: GrammarTenseCardProps) {
  const t = useTranslations("GrammarTenses");
  const tDash = useTranslations("Dashboard");
  const locked = !useCanAccessTense(tense);
  const progress = Math.min(100, Math.max(0, useTopicProgress(tense.topicId)));
  const detailHref = grammarTensePagePath(tense.slug);
  const title = t(tense.titleKey);
  const subtitle = t(tense.subtitleKey);

  const tone = toneStyles[groupTone];
  const ToneIcon = tone.icon;
  const completed = progress >= 100;

  const card = (
    <DashboardProgressCard
      progress={progress}
      locked={locked}
      progressAriaLabel={t("progressAria", { progress })}
      contentClassName="gap-0 overflow-hidden rounded-2xl border-0 bg-transparent p-0 shadow-none"
    >
      <div
        className={cn(
          "relative flex h-full min-h-44 flex-col overflow-hidden",
          tone.wash,
          locked && "saturate-50",
        )}
      >
        <CardHeader className="flex-1 gap-0 p-5 pb-4">
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl ring-1 ring-inset",
                "transition-transform duration-300 group-hover/tense:scale-105",
                tone.tile,
                locked && "opacity-60",
              )}
            >
              <ToneIcon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>

            {locked ? (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                  "bg-amber-500/12 text-amber-700 ring-1 ring-inset ring-amber-500/30",
                  "dark:bg-amber-400/12 dark:text-amber-300 dark:ring-amber-400/30",
                )}
              >
                <Lock className="size-3" aria-hidden />
                {tDash("locked")}
              </span>
            ) : completed ? (
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums",
                  "bg-emerald-500/12 text-emerald-700 ring-1 ring-inset ring-emerald-500/30",
                  "dark:bg-emerald-400/12 dark:text-emerald-300 dark:ring-emerald-400/30",
                )}
              >
                <Check className="size-3.5" strokeWidth={2.5} aria-hidden />%
                {progress}
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-background/60 px-2.5 py-1 text-xs font-semibold tabular-nums text-foreground/80 ring-1 ring-inset ring-border/70 backdrop-blur-sm">
                %{progress}
              </span>
            )}
          </div>

          <div className="mt-auto space-y-1.5 pt-6">
            <CardTitle
              className={cn(
                "text-balance text-xl leading-tight font-semibold tracking-tight sm:text-[1.35rem]",
                locked && "text-foreground/70",
              )}
            >
              {title}
            </CardTitle>
            <div className={cn(locked && "opacity-70")}>
              {dashboardItemTitleSecondary(subtitle)}
            </div>
          </div>
        </CardHeader>

        <div className="flex items-center gap-3 px-5 pb-4">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/8"
            aria-hidden
          >
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-700 ease-out",
                completed ? "bg-emerald-500" : tone.bar,
                locked && "opacity-40",
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
          {!locked ? (
            <ArrowUpRight
              className={cn(
                "size-4 shrink-0 text-muted-foreground transition-all duration-300",
                "group-hover/tense:-translate-y-0.5 group-hover/tense:translate-x-0.5 group-hover/tense:text-foreground",
              )}
              aria-hidden
            />
          ) : null}
        </div>
      </div>
    </DashboardProgressCard>
  );

  if (locked) {
    return (
      <div
        className="group/tense h-full cursor-not-allowed select-none"
        aria-disabled="true"
      >
        {card}
      </div>
    );
  }

  return (
    <Link
      href={detailHref}
      className={cn(
        "group/tense block h-full rounded-2xl outline-none",
        "transition-all duration-300 ease-out",
        "hover:z-10 hover:-translate-y-1 hover:shadow-xl",
        tone.glow,
        "focus-visible:ring-2 focus-visible:ring-ring/50",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
      )}
    >
      {card}
    </Link>
  );
}
