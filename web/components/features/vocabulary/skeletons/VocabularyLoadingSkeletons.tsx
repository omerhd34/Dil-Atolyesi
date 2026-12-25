"use client";

import { useTranslations } from "next-intl";
import type { VocabularyCategoryViewSkeletonVariant } from "@/lib/vocabulary/categoryViewSkeletonVariant";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function VocabularyCategoryTabsSkeleton({
  withTitle = false,
}: {
  withTitle?: boolean;
}) {
  return (
    <div
      className="flex flex-col gap-2 border-b border-border sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-4"
      aria-hidden
    >
      {withTitle ? (
        <div className="px-3">
          <Skeleton className="h-7 w-40 rounded-lg" />
        </div>
      ) : null}
      <div className="mr-auto flex shrink-0 gap-1">
        <div className="px-3 py-2">
          <Skeleton className="h-6 w-24 rounded-md" />
        </div>
        <div className="px-3 py-2">
          <Skeleton className="h-6 w-28 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function VocabularyCategoryHeaderSkeleton() {
  return (
    <div className="flex items-start gap-3" aria-hidden>
      <Skeleton className="size-11 shrink-0 rounded-2xl" />
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-8 w-40 rounded-lg" />
            <Skeleton className="h-5 w-24 rounded-md" />
          </div>
          <Skeleton className="h-5 w-64 max-w-full rounded-md" />
        </div>
        <Skeleton className="h-8 w-36 shrink-0 rounded-lg" />
      </div>
    </div>
  );
}

function SectionHeadingSkeleton() {
  return (
    <div className="space-y-2" aria-hidden>
      <Skeleton className="h-7 w-48 max-w-full rounded-lg" />
      <Skeleton className="h-5 w-full max-w-xl rounded-md" />
    </div>
  );
}

const GROUP_CHIP_WIDTHS = ["w-12", "w-14", "w-10", "w-16", "w-12", "w-14"];

export function VocabularyGroupGridSkeleton({ count = 9 }: { count?: number }) {
  return (
    <div className="w-full space-y-4" aria-hidden>
      <SectionHeadingSkeleton />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: count }, (_, index) => (
          <li
            key={index}
            className="flex flex-col gap-4 rounded-xl border border-border bg-background/50 p-5 dark:bg-brand-950/40"
          >
            <Skeleton className="h-7 w-44 max-w-full rounded-md" />
            <div className="flex gap-1.5 overflow-hidden [mask-image:linear-gradient(to_right,black_75%,transparent)]">
              {GROUP_CHIP_WIDTHS.map((width, chipIndex) => (
                <Skeleton
                  key={chipIndex}
                  className={cn("h-6 shrink-0 rounded-full", width)}
                />
              ))}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-20 rounded-md" />
                <Skeleton className="h-4 w-24 rounded-md" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-full" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VocabularyWordJumpNavSkeleton() {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl border border-brand-200/70 bg-white/80 px-4 py-2 dark:border-brand-800/70 dark:bg-brand-950/40"
      aria-hidden
    >
      <Skeleton className="size-8 shrink-0 rounded-full" />
      <div className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 overflow-hidden">
        {["w-24", "w-32", "w-40", "w-24", "w-32", "w-24", "w-32"].map(
          (width, index) => (
            <Skeleton
              key={index}
              className={cn("h-8 shrink-0 rounded-full", width)}
            />
          ),
        )}
      </div>
      <Skeleton className="size-8 shrink-0 rounded-full" />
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
      <div className="w-11 shrink-0 border-r border-brand-200/70 bg-brand-50 dark:border-brand-800/70 dark:bg-brand-900/50" />
      <div className="flex min-w-0 flex-1 flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <Skeleton className="h-4 w-6 rounded-sm" />
              <Skeleton className="h-10 w-40 max-w-full rounded-lg" />
              <Skeleton className="size-9 rounded-xl" />
              <Skeleton className="h-5 w-10 rounded-full" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-6 shrink-0 rounded-sm" />
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-9 w-32 rounded-xl" />
                <Skeleton className="h-9 w-28 rounded-xl" />
                <Skeleton className="h-9 w-24 rounded-xl" />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-9 w-36 rounded-full" />
            <Skeleton className="h-9 w-28 rounded-full" />
          </div>
        </div>
        <div className="space-y-3 rounded-[1.35rem] border border-sky-500/15 bg-sky-500/5 p-4 dark:border-sky-400/15 dark:bg-sky-400/5">
          <div className="flex items-center gap-2">
            <Skeleton className="size-8 rounded-full" />
            <Skeleton className="h-4 w-28 rounded-md" />
          </div>
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex items-start gap-2.5 rounded-2xl bg-white/80 px-3.5 py-3 dark:bg-brand-950/45"
            >
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                <Skeleton className="h-4 w-3/5 rounded-md" />
                <Skeleton className="h-4 w-2/5 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export function VocabularyWordPagerSkeleton() {
  return (
    <div
      className="flex items-center justify-between gap-3 sm:hidden"
      aria-hidden
    >
      <Skeleton className="h-9 w-36 rounded-full" />
      <Skeleton className="h-9 w-36 rounded-full" />
    </div>
  );
}

type VocabularyWordListSkeletonProps = {
  label: string;
  className?: string;
  standalone?: boolean;
  withJumpNav?: boolean;
};

export function VocabularyWordListSkeleton({
  label,
  className,
  standalone = true,
  withJumpNav = false,
}: VocabularyWordListSkeletonProps) {
  const body = (
    <div className={cn("space-y-4", className)}>
      {withJumpNav ? <VocabularyWordJumpNavSkeleton /> : null}
      <VocabularyWordCardSkeleton />
      <VocabularyWordPagerSkeleton />
    </div>
  );

  if (!standalone) {
    return body;
  }

  return <LoadingStatus label={label}>{body}</LoadingStatus>;
}

export function VocabularyExerciseTypesSkeleton({
  count = 6,
}: {
  count?: number;
}) {
  return (
    <div className="w-full space-y-4" aria-hidden>
      <SectionHeadingSkeleton />
      <ul className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: count }, (_, index) => (
          <li
            key={index}
            className="relative flex flex-col gap-3 rounded-xl border border-border bg-background/50 p-4 dark:bg-brand-950/40"
          >
            <Skeleton className="absolute top-4 right-4 h-6 w-11 rounded-md" />
            <Skeleton className="size-10 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-36 rounded-md" />
              <Skeleton className="h-4 w-56 max-w-full rounded-md" />
            </div>
            <div className="flex items-center justify-between pt-1">
              <Skeleton className="h-4 w-16 rounded-md" />
              <Skeleton className="h-4 w-14 rounded-md" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

type VocabularyCategoryViewSkeletonProps = {
  label: string;
  variant?: VocabularyCategoryViewSkeletonVariant;
};

function VocabularyCategoryViewSkeletonBody({
  label,
  variant = "groups",
}: VocabularyCategoryViewSkeletonProps) {
  return variant === "groups" ? (
    <div className="space-y-8">
      <VocabularyGroupGridSkeleton />
    </div>
  ) : (
    <div className="space-y-6">
      <VocabularyCategoryTabsSkeleton withTitle />
      {variant === "exercises" ? (
        <VocabularyExerciseTypesSkeleton />
      ) : (
        <VocabularyWordListSkeleton
          label={label}
          standalone={false}
          withJumpNav
        />
      )}
    </div>
  );
}

export function VocabularyCategoryViewSkeleton(
  props: VocabularyCategoryViewSkeletonProps,
) {
  return (
    <LoadingStatus label={props.label}>
      <VocabularyCategoryViewSkeletonBody {...props} />
    </LoadingStatus>
  );
}

export function VocabularyCategoryPageSkeleton({
  className,
}: {
  className?: string;
}) {
  const t = useTranslations("Vocabulary");
  const label = t("statusLoading");
  return (
    <LoadingStatus label={label} className={cn("space-y-4", className)}>
      <VocabularyCategoryHeaderSkeleton />
      <VocabularyCategoryViewSkeletonBody label={label} />
    </LoadingStatus>
  );
}

export function VocabularyTestViewSkeleton({ label }: { label: string }) {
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
