"use client";

import { useTranslations } from "next-intl";
import { Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { cn } from "@/lib/utils";

export function TotalPointsPill({ className }: { className?: string }) {
  const t = useTranslations("Dashboard");
  const { data, isLoading, isError } = usePointsQuery();

  if (isError) {
    return null;
  }

  const total = data?.total ?? 0;

  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-orange-500/25 bg-orange-400/12 px-3 font-display text-base font-bold text-orange-700 tabular-nums shadow-sm outline-none backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.25 hover:bg-orange-400/20 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-0 dark:text-orange-300 dark:hover:bg-orange-400/15",
        className,
      )}
      title="XP (Experience Points)"
      aria-label={`${t("workshopTotalPointsTitle")}: ${total}`}
    >
      <Award className="size-4" aria-hidden />
      {isLoading && !data ? <Skeleton className="h-4 w-6 rounded-sm" /> : total}
    </button>
  );
}
