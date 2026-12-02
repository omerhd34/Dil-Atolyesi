"use client";

import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function VocabularyCategoryTabsSkeleton() {
  return (
    <div className="flex gap-4 border-b border-border" aria-hidden>
      <Skeleton className="mb-2 h-9 w-24 rounded-md" />
      <Skeleton className="mb-2 h-9 w-28 rounded-md" />
    </div>
  );
}

export function VocabularyWordCardSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex overflow-hidden rounded-[1.75rem] border border-brand-200/80 bg-white shadow-sm dark:border-brand-800/70 dark:bg-brand-950/40",
        className,
      )}
      aria-hidden
    >
      <Skeleton className="h-auto w-11 shrink-0 self-stretch rounded-none" />
      <div className="flex min-w-0 flex-1 flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap gap-2">
            <Skeleton className="h-11 w-32 max-w-full rounded-2xl" />
            <Skeleton className="h-11 w-36 max-w-full rounded-2xl" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-9 w-28 rounded-full" />
          </div>
        </div>
        <Skeleton className="h-4 w-full max-w-md rounded-md" />
        <Skeleton className="h-28 w-full rounded-2xl" />
      </div>
    </article>
  );
}

type VocabularyWordListSkeletonProps = {
  label: string;
  count?: number;
  className?: string;
  standalone?: boolean;
};

function VocabularyWordListSkeletonBody({ count = 4 }: { count?: number }) {
  const items = Math.min(Math.max(count, 1), 6);

  return (
    <>
      <div className="flex flex-wrap gap-2" aria-hidden>
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-8 w-10 rounded-lg" />
        ))}
      </div>
      <ul className="space-y-4" aria-hidden>
        {Array.from({ length: items }, (_, index) => (
          <li key={index}>
            <VocabularyWordCardSkeleton />
          </li>
        ))}
      </ul>
    </>
  );
}

export function VocabularyWordListSkeleton({
  label,
  count = 4,
  className,
  standalone = true,
}: VocabularyWordListSkeletonProps) {
  const body = (
    <div className={cn("space-y-4", className)}>
      <VocabularyWordListSkeletonBody count={count} />
    </div>
  );

  if (!standalone) {
    return body;
  }

  return <LoadingStatus label={label}>{body}</LoadingStatus>;
}

type VocabularyCategoryViewSkeletonProps = {
  label: string;
};

export function VocabularyCategoryViewSkeleton({
  label,
}: VocabularyCategoryViewSkeletonProps) {
  return (
    <LoadingStatus label={label} className="space-y-6">
      <VocabularyCategoryTabsSkeleton />
      <VocabularyWordListSkeleton label={label} count={4} standalone={false} />
    </LoadingStatus>
  );
}

export function VocabularyQuizViewSkeleton({ label }: { label: string }) {
  return (
    <LoadingStatus label={label} className="mx-auto max-w-2xl space-y-4">
      <div
        className="flex flex-wrap items-center justify-between gap-3"
        aria-hidden
      >
        <Skeleton className="h-9 w-36 rounded-xl" />
        <Skeleton className="h-4 w-28 rounded-md" />
      </div>

      <div className="workshop-card space-y-5" aria-hidden>
        <div className="space-y-2">
          <Skeleton className="h-6 w-4/5 max-w-md rounded-md" />
          <Skeleton className="h-4 w-2/3 max-w-sm rounded-md" />
        </div>
        <ul className="space-y-2">
          {Array.from({ length: 4 }, (_, index) => (
            <li key={index}>
              <Skeleton className="h-12 w-full rounded-xl" />
            </li>
          ))}
        </ul>
        <Skeleton className="h-10 w-32 rounded-xl" />
      </div>
    </LoadingStatus>
  );
}

type VerbsSectionSkeletonProps = {
  label: string;
};

export function VerbsSectionSkeleton({ label }: VerbsSectionSkeletonProps) {
  return (
    <LoadingStatus label={label} className="space-y-6">
      <div className="space-y-2" aria-hidden>
        <Skeleton className="h-9 w-48 max-w-full rounded-lg" />
        <Skeleton className="h-5 w-full max-w-2xl rounded-lg" />
      </div>

      <VocabularyCategoryTabsSkeleton />

      <div className="space-y-4" aria-hidden>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-9 w-24 rounded-full" />
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="size-8 rounded-lg" />
            ))}
          </div>
        </div>

        <Skeleton className="h-14 w-full rounded-2xl" />

        <div className="workshop-card overflow-hidden p-0">
          <div className="grid grid-cols-2 gap-px border-b border-border bg-border sm:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-10 rounded-none" />
            ))}
          </div>
          <div className="space-y-0 divide-y divide-border">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="grid grid-cols-2 gap-3 px-4 py-3 sm:grid-cols-4"
              >
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="hidden h-4 w-full rounded-md sm:block" />
                <Skeleton className="hidden h-4 w-full rounded-md sm:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </LoadingStatus>
  );
}

export function FalseFriendsSectionSkeleton({ label }: { label: string }) {
  return (
    <LoadingStatus label={label} className="space-y-6">
      <div className="space-y-2" aria-hidden>
        <Skeleton className="h-9 w-56 max-w-full rounded-lg" />
        <Skeleton className="h-5 w-full max-w-2xl rounded-lg" />
      </div>

      <Skeleton className="h-14 w-full rounded-2xl" aria-hidden />

      <div className="workshop-card overflow-hidden" aria-hidden>
        <div className="grid grid-cols-2 gap-3 border-b border-border px-4 py-3 sm:grid-cols-3">
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="hidden h-4 w-full rounded-md sm:block" />
        </div>
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="grid grid-cols-2 gap-3 border-b border-border/60 px-4 py-3 last:border-0 sm:grid-cols-3"
          >
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="hidden h-4 w-full rounded-md sm:block" />
          </div>
        ))}
      </div>
    </LoadingStatus>
  );
}
