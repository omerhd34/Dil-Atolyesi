import { Skeleton } from "@/components/ui/skeleton";

export function RankingsListSkeleton() {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl border border-(--glass-line) bg-(--glass-2)/35 px-3 py-3 sm:gap-4 sm:px-4"
      aria-hidden
    >
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <Skeleton className="size-11 shrink-0 rounded-xl sm:size-12" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-28 max-w-full" />
        <Skeleton className="h-3 w-40 max-w-full" />
      </div>
      <Skeleton className="h-4 w-17 shrink-0" />
    </div>
  );
}
