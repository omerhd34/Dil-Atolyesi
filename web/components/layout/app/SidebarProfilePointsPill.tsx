"use client";

import { useTranslations } from "next-intl";
import { Award } from "lucide-react";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SidebarProfilePointsPillProps = {
  className?: string;
};

export function SidebarProfilePointsPill({
  className,
}: SidebarProfilePointsPillProps) {
  const t = useTranslations("Dashboard");
  const { data, isLoading, isError } = usePointsQuery();

  if (isError) {
    return null;
  }

  const total = data?.total ?? 0;
  const hint = t("myPointsTotalCardHint");

  return (
    <div
      className={cn(
        "mt-2 flex w-full min-w-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-border/70 bg-muted/90 px-3 py-2 shadow-sm dark:border-white/12 dark:bg-white/6",
        className,
      )}
      title={hint}
      aria-label={`${t("workshopTotalPointsTitle")}: ${total}`}
    >
      <Award
        className="size-3.5 shrink-0 text-emerald-500 dark:text-emerald-400"
        strokeWidth={2}
        aria-hidden
      />
      {isLoading && !data ? (
        <Skeleton className="h-4 w-10 rounded-sm" />
      ) : (
        <span className="text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-300">
          {total}
        </span>
      )}
    </div>
  );
}
