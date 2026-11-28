"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useLevelStatus } from "@/hooks/useLevelStatus";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { useStreakQuery } from "@/hooks/useStreakQuery";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import {
  getCefrLevelBadgeClass,
  getNextLevel,
  type CefrLevel,
} from "@/lib/topicAccess";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type DashboardKpiCardProps = {
  title: string;
  value: string;
  hint: string;
  badge?: CefrLevel;
  href?: string;
  loading?: boolean;
};

function DashboardKpiCard({
  title,
  value,
  hint,
  badge,
  href,
  loading,
}: DashboardKpiCardProps) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="dashboard-text-dim text-xs font-bold tracking-[0.06em] uppercase">
          {title}
        </p>
        {badge ? (
          <span
            className={cn(
              "shrink-0 rounded-md px-1.5 py-0.5 text-[0.65rem] font-bold",
              getCefrLevelBadgeClass(badge),
            )}
          >
            {badge}
          </span>
        ) : null}
      </div>
      {loading ? (
        <Skeleton className="mt-3 h-9 w-24 rounded-lg" />
      ) : (
        <p className="dashboard-text-title mt-2.5 font-display text-3xl font-semibold tracking-tight tabular-nums">
          {value}
        </p>
      )}
      <p className="dashboard-text-dim mt-1.5 text-xs font-medium leading-relaxed">
        {hint}
      </p>
    </>
  );

  const className = cn(
    "workshop-card workshop-card--stat min-h-[7.5rem] !pt-4",
    href &&
      "transition-colors hover:bg-(--glass-btn) focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {inner}
      </Link>
    );
  }

  return <article className={className}>{inner}</article>;
}

export function DashboardHomeKpiStrip() {
  const t = useTranslations("Dashboard");
  const { level, percent, complete } = useLevelStatus();
  const nextLevel = getNextLevel(level);
  const { data: points, isLoading: pointsLoading } = usePointsQuery();
  const { data: streak, isLoading: streakLoading } = useStreakQuery();
  const { data: knownWords, isLoading: wordsLoading } =
    useKnownVocabularyWordsQuery();

  const levelHint = complete
    ? t("levelStatusComplete", { level })
    : nextLevel
      ? t("progressHeroNextLevel", { level: nextLevel })
      : t("progressHeroAllComplete");

  return (
    <section
      aria-label={t("homeKpiAria")}
      className="grid gap-3 xs:grid-cols-2 xl:grid-cols-4"
    >
      <DashboardKpiCard
        title={t("homeKpiLevelTitle")}
        value={`%${percent}`}
        hint={levelHint}
        badge={level}
        href="/progress"
      />

      <DashboardKpiCard
        title={t("daily")}
        value={String(points?.daily ?? 0)}
        hint={t("myPointsDailyHint")}
        loading={pointsLoading}
      />

      <DashboardKpiCard
        title={t("progressKnownWordsKpi")}
        value={String(knownWords?.count ?? 0)}
        hint={t("progressKnownWordsHint")}
        href="/vocabulary/known-words"
        loading={wordsLoading && !knownWords}
      />

      <DashboardKpiCard
        title={t("progressStreakTitle")}
        value={t("progressStreakCurrent", {
          count: streak?.currentStreak ?? 0,
        })}
        hint={
          streak?.activeToday
            ? t("progressStreakActiveToday")
            : t("progressStreakLongest", {
                count: streak?.longestStreak ?? 0,
              })
        }
        loading={streakLoading}
      />
    </section>
  );
}
