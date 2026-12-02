"use client";

import { useTranslations } from "next-intl";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

export function VocabularySectionSkeleton() {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus label={t("loading")} className="page-shell space-y-4">
      <div className="space-y-2" aria-hidden>
        <Skeleton className="h-9 w-64 max-w-full rounded-lg" />
        <Skeleton className="h-5 w-full max-w-2xl rounded-lg" />
      </div>

      <div className="flex flex-wrap gap-2" aria-hidden>
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-9 w-12 rounded-full" />
        ))}
      </div>

      <Skeleton className="h-12 w-full rounded-xl" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden>
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-sm dark:border-white/10"
          >
            <Skeleton className="absolute inset-x-0 top-0 h-1 w-full rounded-none" />
            <div className="space-y-4 pt-1">
              <div className="flex items-start justify-between gap-3">
                <Skeleton className="h-5 w-2/3 rounded-md" />
                <Skeleton className="size-9 rounded-xl" />
              </div>
              <Skeleton className="h-4 w-1/2 rounded-md" />
              <div className="flex gap-2 pt-1">
                <Skeleton className="h-9 flex-1 rounded-xl" />
                <Skeleton className="h-9 flex-1 rounded-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </LoadingStatus>
  );
}
