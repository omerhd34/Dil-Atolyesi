"use client";

import { BookOpen, ChevronRight, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { DashboardProgressCard } from "@/components/features/dashboard/DashboardProgressCard";
import { Link } from "@/i18n/navigation";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const LEVEL_ICON_CLASS: Record<CefrLevel, string> = {
  A1: "bg-sky-500/15 text-sky-700 dark:bg-sky-400/20 dark:text-sky-100",
  A2: "bg-teal-500/15 text-teal-700 dark:bg-teal-400/20 dark:text-teal-100",
  B1: "bg-yellow-500/20 text-yellow-800 dark:bg-yellow-400/20 dark:text-yellow-100",
  B2: "bg-orange-500/15 text-orange-800 dark:bg-orange-400/20 dark:text-orange-100",
  C1: "bg-rose-500/15 text-rose-700 dark:bg-rose-400/20 dark:text-rose-100",
  C2: "bg-violet-500/15 text-violet-800 dark:bg-violet-400/20 dark:text-violet-100",
};

const LEVEL_RING_COLOR: Record<CefrLevel, string> = {
  A1: "#0ea5e9",
  A2: "#14b8a6",
  B1: "#eab308",
  B2: "#f97316",
  C1: "#f43f5e",
  C2: "#8b5cf6",
};

type CefrLevelCardProps = {
  level: CefrLevel;
  name: string;
  blurb: string;
  badge: string;
  meta: string;
  percent: number;
  unlocked: boolean;
  href: string;
  openAria: string;
  lockedAria: string;
  progressAria: string;
  onLocked: () => void;
};

export function CefrLevelCard({
  level,
  name,
  blurb,
  badge,
  meta,
  percent,
  unlocked,
  href,
  openAria,
  lockedAria,
  progressAria,
  onLocked,
}: CefrLevelCardProps) {
  const t = useTranslations("Dashboard");
  const shownPercent = unlocked ? percent : 0;

  const card = (
    <DashboardProgressCard
      progress={shownPercent}
      progressRingColor={LEVEL_RING_COLOR[level]}
      progressAriaLabel={progressAria}
      contentClassName="gap-3 p-5"
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl",
            LEVEL_ICON_CLASS[level],
          )}
        >
          <BookOpen className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xl font-semibold tracking-tight text-brand-950 dark:text-brand-50">
              {level}
            </p>
            <Badge variant="secondary" className="shrink-0 tabular-nums">
              <BoldMessageText text={badge} />
            </Badge>
          </div>
          <p className="text-sm text-brand-600 dark:text-brand-400">
            <BoldMessageText text={name} />
          </p>
        </div>
      </div>

      <p className="line-clamp-3 text-sm text-brand-600 dark:text-brand-400">
        <BoldMessageText text={blurb} />
      </p>

      <div className="mt-auto flex items-center justify-between gap-3">
        {meta ? (
          <p className="text-sm font-medium text-brand-800 dark:text-brand-200">
            <BoldMessageText text={meta} />
          </p>
        ) : (
          <span />
        )}
        {unlocked ? (
          <span className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums text-brand-800 dark:text-brand-100">
            <BoldMessageText
              text={t("vocabularyLevelProgress", { progress: shownPercent })}
            />
            <ChevronRight className="size-4 text-brand-500" aria-hidden />
          </span>
        ) : (
          <Badge
            variant="outline"
            className="gap-1 border-amber-500/40 text-amber-700 dark:text-amber-300"
          >
            <Lock className="size-3" aria-hidden />
            <BoldMessageText text={t("locked")} />
          </Badge>
        )}
      </div>
    </DashboardProgressCard>
  );

  if (unlocked) {
    return (
      <Link
        href={href}
        className="block h-full rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        aria-label={openAria}
      >
        {card}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="block h-full w-full cursor-pointer rounded-2xl text-left focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      aria-label={lockedAria}
      onClick={onLocked}
    >
      {card}
    </button>
  );
}
