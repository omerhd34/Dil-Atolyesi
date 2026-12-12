"use client";

import { useTranslations } from "next-intl";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

type VocabularySectionSkeletonProps = {
  variant?: "levels" | "categories";
};

export function VocabularySectionSkeleton({
  variant = "levels",
}: VocabularySectionSkeletonProps) {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus label={t("loading")} className="page-shell space-y-4">
      <div className="space-y-2" aria-hidden>
        <Skeleton className="h-9 w-64 max-w-full rounded-lg" />
        <Skeleton className="h-5 w-full max-w-2xl rounded-lg" />
      </div>

      {variant === "categories" ? (
        <Skeleton className="h-9 w-36 rounded-xl" aria-hidden />
      ) : null}

      <Skeleton className="h-12 w-full rounded-xl" aria-hidden />

      {variant === "levels" ? (
        <div className="grid gap-4 md:grid-cols-2" aria-hidden>
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-[20px] border border-border/70 bg-card p-5 dark:border-white/10"
            >
              <div className="flex items-start gap-3">
                <Skeleton className="size-12 rounded-2xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-6 w-12 rounded-md" />
                  <Skeleton className="h-4 w-24 rounded-md" />
                </div>
                <Skeleton className="h-6 w-20 rounded-md" />
              </div>
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-2.5 w-full rounded-full" />
            </div>
          ))}
        </div>
      ) : (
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
      )}
    </LoadingStatus>
  );
}
