"use client";

import { useTranslations } from "next-intl";
import { StopPathSkeleton } from "@/components/features/path/StopPathSkeleton";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type VocabularySectionSkeletonVariant = "levels" | "classes" | "categories";

type VocabularySectionSkeletonProps = {
  variant?: VocabularySectionSkeletonVariant;
  embedded?: boolean;
  sectionCount?: number;
};

function HeadingSkeleton({ withAction }: { withAction: boolean }) {
  return (
    <div className="flex items-center gap-3" aria-hidden>
      <Skeleton className="size-11 shrink-0 rounded-2xl" />
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-8 w-36 rounded-lg" />
            <Skeleton className="h-5 w-20 rounded-md" />
          </div>
        </div>
        {withAction ? (
          <Skeleton className="h-8 w-36 shrink-0 rounded-lg" />
        ) : null}
      </div>
    </div>
  );
}

export function VocabularySectionSkeleton({
  variant = "levels",
  embedded = false,
  sectionCount = 3,
}: VocabularySectionSkeletonProps) {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus
      label={t("loading")}
      className={cn(embedded ? "space-y-4" : "page-shell space-y-4")}
    >
      <HeadingSkeleton withAction={variant !== "levels"} />

      <StopPathSkeleton
        cards={variant !== "levels"}
        count={variant === "levels" ? 6 : sectionCount}
      />
    </LoadingStatus>
  );
}
