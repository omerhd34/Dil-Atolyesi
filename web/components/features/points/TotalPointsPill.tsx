"use client";

import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { StatPillTooltip } from "@/components/features/stats/StatPillTooltip";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { Link } from "@/i18n/navigation";
import { WORKSHOP_RANKINGS_PATH } from "@/lib/workshopSectionRoutes";
import { cn } from "@/lib/utils";

export function TotalPointsPill({ className }: { className?: string }) {
  const t = useTranslations("Dashboard");
  const { data, isError } = usePointsQuery();

  if (isError) {
    return null;
  }

  const total = data?.total ?? 0;

  return (
    <StatPillTooltip label={t("myPoints")}>
      <Link
        href={WORKSHOP_RANKINGS_PATH}
        className={cn(
          "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-400/12 px-3 font-display text-base font-bold text-emerald-700 tabular-nums shadow-sm outline-none backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.25 hover:bg-emerald-400/20 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-0 dark:text-emerald-300 dark:hover:bg-emerald-400/15",
          className,
        )}
        aria-label={`${t("myPointsTotalCardHint")}: ${total}`}
      >
        <Sparkles className="size-4" aria-hidden />
        {total}
      </Link>
    </StatPillTooltip>
  );
}
