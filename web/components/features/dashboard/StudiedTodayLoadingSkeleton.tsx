"use client";

import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

type StudiedTodayLoadingSkeletonProps = {
  label: string;
};

export function StudiedTodayLoadingSkeleton({
  label,
}: StudiedTodayLoadingSkeletonProps) {
  return (
    <LoadingStatus label={label}>
      <ul className="space-y-2" aria-hidden>
        {Array.from({ length: 3 }, (_, index) => (
          <li key={index}>
            <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-brand-200/80 bg-brand-50/70 px-4 py-3 dark:border-brand-800/70 dark:bg-brand-950/40">
              <Skeleton className="h-5 w-40 max-w-[70%] rounded-md" />
              <Skeleton className="size-4 shrink-0 rounded-md" />
            </div>
            <div className="mt-2 space-y-2 border-t border-brand-200/60 px-2 pt-2 dark:border-brand-800/60">
              {Array.from({ length: 3 }, (_, rowIndex) => (
                <Skeleton key={rowIndex} className="h-14 w-full rounded-xl" />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </LoadingStatus>
  );
}
