"use client";

import { useTranslations } from "next-intl";
import { BookMarked, Clock, Flame } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useKnownTenseCount } from "@/hooks/useKnownTenseCount";
import { useStreakQuery } from "@/hooks/useStreakQuery";
import { WORKSHOP_GRAMMAR_TIME_MAP_PATH } from "@/lib/workshopSectionRoutes";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardStatHeader } from "@/components/features/dashboard/DashboardStatHeader";
import { DashboardWordTimerCard } from "@/components/features/dashboard/DashboardWordTimerCard";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { cn } from "@/lib/utils";

type DashboardKpiCardProps = {
  titleIcon: React.ReactNode;
  title: string;
  titleInfo?: string;
  value: string;
  hint: string;
  href?: string;
  loading?: boolean;
};

function DashboardKpiCard({
  titleIcon,
  title,
  titleInfo,
  value,
  hint,
  href,
  loading,
}: DashboardKpiCardProps) {
  const inner = (
    <>
      <DashboardStatHeader>
        <p className="workshop-card__label text-base">
          {titleIcon}
          {title}
          {titleInfo ? (
            <DashboardMetricInfoTooltip
              description={titleInfo}
              isolateFromParentClick={Boolean(href)}
            />
          ) : null}
        </p>
      </DashboardStatHeader>
      {loading ? (
        <Skeleton className="mt-3 h-9 w-full rounded-lg" />
      ) : (
        <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-brand-950 tabular-nums dark:text-brand-50">
          {value}
        </p>
      )}
      <p className="mt-1.5 text-xs leading-relaxed text-brand-600 dark:text-brand-400">
        {hint}
      </p>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "workshop-card progress-focus-card flex min-h-30 flex-col p-4 sm:p-5 transition-[filter] hover:brightness-[1.03] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
      >
        {inner}
      </Link>
    );
  }

  return (
    <article className="workshop-card progress-focus-card flex min-h-30 flex-col p-4 sm:p-5">
      {inner}
    </article>
  );
}

export function DashboardHomeKpiStrip() {
  const t = useTranslations("Dashboard");
  const { data: streak, isLoading: streakLoading } = useStreakQuery();
  const { data: knownWords } = useKnownVocabularyWordsQuery();
  const knownTenseCount = useKnownTenseCount();

  return (
    <section
      aria-label={t("homeKpiAria")}
      className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      <DashboardKpiCard
        titleIcon={<Flame className="size-5" strokeWidth={1.75} aria-hidden />}
        title={t("progressStreakTitle")}
        titleInfo={t("progressStreakInfo")}
        value={t("progressStreakCurrent", {
          count: streak?.currentStreak ?? 0,
        })}
        hint={t("progressStreakLongest", {
          count: streak?.longestStreak ?? 0,
        })}
        loading={streakLoading && streak === undefined}
      />

      <DashboardWordTimerCard variant="kpi" className="h-full" />

      <DashboardKpiCard
        href="/vocabulary/known-words"
        titleIcon={
          <BookMarked className="size-5" strokeWidth={1.75} aria-hidden />
        }
        title={t("progressKnownWordsKpi")}
        titleInfo={t("progressKnownWordsKpiInfo")}
        value={String(knownWords?.count ?? 0)}
        hint={t("progressKnownWordsHint")}
      />

      <DashboardKpiCard
        href={WORKSHOP_GRAMMAR_TIME_MAP_PATH}
        titleIcon={<Clock className="size-5" strokeWidth={1.75} aria-hidden />}
        title={t("progressKnownTensesKpi")}
        titleInfo={t("progressKnownTensesKpiInfo")}
        value={String(knownTenseCount)}
        hint={t("progressKnownTensesHint")}
      />
    </section>
  );
}
