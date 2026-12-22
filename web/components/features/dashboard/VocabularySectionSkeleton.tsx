"use client";

import { useTranslations } from "next-intl";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type VocabularySectionSkeletonVariant = "classes" | "levels" | "categories";

type VocabularySectionSkeletonProps = {
  variant?: VocabularySectionSkeletonVariant;
  embedded?: boolean;
};

const cardShellClassName =
  "flex h-full flex-col gap-3 rounded-2xl bg-card p-5 ring-[3px] ring-[#dce3ef] ring-inset dark:ring-[#303d59]";

function HeadingSkeleton({ withAction }: { withAction: boolean }) {
  return (
    <div className="flex items-start gap-3" aria-hidden>
      <Skeleton className="size-11 shrink-0 rounded-2xl" />
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-8 w-36 rounded-lg" />
            <Skeleton className="h-5 w-20 rounded-md" />
          </div>
          <Skeleton className="h-5 w-56 max-w-full rounded-md" />
        </div>
        {withAction ? (
          <Skeleton className="h-8 w-36 shrink-0 rounded-lg" />
        ) : null}
      </div>
    </div>
  );
}

function OverviewCardSkeleton() {
  return (
    <div className={cardShellClassName}>
      <div className="flex items-start gap-3">
        <Skeleton className="size-11 shrink-0 rounded-2xl" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <Skeleton className="h-6 w-24 rounded-md" />
            <Skeleton className="h-5 w-16 rounded-md" />
          </div>
          <Skeleton className="h-4 w-20 rounded-md" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-2/3 rounded-md" />
      </div>
      <div className="mt-auto flex items-center justify-between pt-1">
        <Skeleton className="h-4 w-20 rounded-md" />
        <Skeleton className="h-4 w-12 rounded-md" />
      </div>
    </div>
  );
}

function CategoryCardSkeleton() {
  return (
    <div className={cn(cardShellClassName, "gap-4")}>
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-6 w-20 rounded-md" />
        <Skeleton className="h-6 w-12 rounded-md" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-6 w-32 rounded-md" />
        <Skeleton className="h-4 w-24 rounded-md" />
      </div>
      <div className="mt-auto flex items-center justify-between pt-2">
        <Skeleton className="h-4 w-20 rounded-md" />
        <Skeleton className="h-4 w-24 rounded-md" />
      </div>
    </div>
  );
}

export function VocabularySectionSkeleton({
  variant = "classes",
  embedded = false,
}: VocabularySectionSkeletonProps) {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus
      label={t("loading")}
      className={cn(embedded ? "space-y-4" : "page-shell space-y-4")}
    >
      <HeadingSkeleton withAction={variant !== "classes"} />

      {variant === "categories" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden>
          {Array.from({ length: 3 }, (_, index) => (
            <CategoryCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-4 md:grid-cols-2",
            variant === "classes" ? "xl:grid-cols-4" : "xl:grid-cols-3",
          )}
          aria-hidden
        >
          {Array.from({ length: 6 }, (_, index) => (
            <OverviewCardSkeleton key={index} />
          ))}
        </div>
      )}
    </LoadingStatus>
  );
}
