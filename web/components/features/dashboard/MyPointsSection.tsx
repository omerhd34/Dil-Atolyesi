"use client";

import { useTranslations } from "next-intl";
import { CalendarDays, CalendarRange, Sparkles, Sun } from "lucide-react";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const PERIOD_KEYS = [
  {
    key: "daily",
    labelKey: "daily",
    hintKey: "myPointsDailyHint",
    Icon: Sun,
    iconWrapClass:
      "bg-amber-500/15 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200",
    valueKey: "daily" as const,
  },
  {
    key: "weekly",
    labelKey: "weekly",
    hintKey: "myPointsWeeklyHint",
    Icon: CalendarDays,
    iconWrapClass:
      "bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200",
    valueKey: "weekly" as const,
  },
  {
    key: "monthly",
    labelKey: "monthly",
    hintKey: "myPointsMonthlyHint",
    Icon: CalendarRange,
    iconWrapClass:
      "bg-violet-500/15 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200",
    valueKey: "monthly" as const,
  },
  {
    key: "total",
    labelKey: "total",
    hintKey: "myPointsTotalCardHint",
    Icon: Sparkles,
    iconWrapClass:
      "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200",
    valueKey: "total" as const,
  },
] as const;

export function MyPointsSection() {
  const t = useTranslations("Dashboard");
  const { data, isLoading, isError } = usePointsQuery();

  return (
    <section
      aria-labelledby="my-points-heading"
      className="workshop-card h-auto space-y-3 p-4 sm:p-5"
    >
      <h2
        id="my-points-heading"
        className="workshop-card__label min-w-0 text-base"
      >
        <Sparkles className="size-5" strokeWidth={1.75} aria-hidden />
        {<BoldMessageText text={t("myPoints")} />}
        <DashboardMetricInfoTooltip description={t("myPointsInfo")} />
      </h2>

      {isError ? (
        <p className="text-sm text-destructive">
          {<BoldMessageText text={t("myPointsError")} />}
        </p>
      ) : null}

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {PERIOD_KEYS.map(
          ({ key, labelKey, hintKey, Icon, iconWrapClass, valueKey }) => {
            const value = data?.[valueKey] ?? 0;
            return (
              <div
                key={key}
                className="flex flex-col rounded-xl border border-border/60 bg-surface-muted/60 px-3 py-3 dark:border-white/10 dark:bg-white/4"
              >
                <div className="flex items-start justify-between gap-1.5">
                  <dt className="text-[0.65rem] font-semibold tracking-[0.06em] text-brand-600 uppercase dark:text-brand-400">
                    {<BoldMessageText text={t(labelKey)} />}
                  </dt>
                  <span
                    className={cn(
                      "inline-flex size-7 shrink-0 items-center justify-center rounded-full",
                      iconWrapClass,
                    )}
                    aria-hidden
                  >
                    <Icon className="size-3.5" strokeWidth={1.75} />
                  </span>
                </div>
                {isLoading && !data ? (
                  <Skeleton className="mt-2 h-7 w-10 rounded-md" />
                ) : (
                  <dd
                    className="mt-2 font-display text-2xl font-semibold tracking-tight text-brand-950 tabular-nums dark:text-brand-50"
                    title={t(hintKey)}
                  >
                    {value}
                  </dd>
                )}
              </div>
            );
          },
        )}
      </dl>
    </section>
  );
}
