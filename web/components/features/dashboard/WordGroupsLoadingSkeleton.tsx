"use client";

import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

type WordGroupsLoadingSkeletonProps = {
  label: string;
};

const TITLE_WIDTHS = ["w-36", "w-28", "w-44", "w-32", "w-40", "w-24"];

export function WordGroupsLoadingSkeleton({
  label,
}: WordGroupsLoadingSkeletonProps) {
  return (
    <LoadingStatus label={label}>
      <ul
        className="grid grid-cols-1 items-start gap-2 md:grid-cols-2"
        aria-hidden
      >
        {TITLE_WIDTHS.map((width, index) => (
          <li key={index}>
            <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-brand-200/80 bg-brand-50/70 px-4 py-3 dark:border-brand-800/70 dark:bg-brand-950/40">
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className={`h-5 ${width} max-w-[70%] rounded-md`} />
                <Skeleton className="h-3 w-16 rounded-md" />
              </div>
              <Skeleton className="size-4 shrink-0 rounded-md" />
            </div>
          </li>
        ))}
      </ul>
    </LoadingStatus>
  );
}
