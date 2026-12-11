"use client";

import { useTranslations } from "next-intl";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardHomeLoading() {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus
      label={t("loading")}
      className="page-shell dashboard-home space-y-5 sm:space-y-6"
    >
      <header
        className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        aria-hidden
      >
        <div className="min-w-0 space-y-2">
          <Skeleton className="h-9 w-72 max-w-full rounded-lg" />
          <Skeleton className="h-5 w-96 max-w-full rounded-lg" />
        </div>
        <Skeleton className="h-9 w-28 shrink-0 rounded-full" />
      </header>

      <div
        className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-4"
        aria-hidden
      >
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-[20px] border border-border/60 p-4"
          >
            <div className="flex items-center gap-2">
              <Skeleton className="size-8 rounded-[10px]" />
              <Skeleton className="h-4 w-24 rounded-md" />
            </div>
            <Skeleton className="h-9 w-14 rounded-md" />
            <Skeleton className="h-1 w-full rounded-full" />
            <Skeleton className="h-3 w-28 rounded-md" />
          </div>
        ))}
      </div>

      <section className="grid items-stretch gap-3 lg:grid-cols-12" aria-hidden>
        <div className="workshop-card space-y-4 lg:col-span-7">
          <Skeleton className="h-4 w-24 rounded-md" />
          <div className="space-y-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="size-9 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-2/3 max-w-[10rem] rounded-md" />
                  <Skeleton className="h-3 w-1/2 max-w-[8rem] rounded-md" />
                </div>
                <Skeleton className="h-8 w-16 shrink-0 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
        <div className="workshop-card space-y-4 lg:col-span-5">
          <Skeleton className="h-4 w-32 rounded-md" />
          <Skeleton className="h-6 w-40 rounded-md" />
          <Skeleton className="h-3 w-full rounded-md" />
          <Skeleton className="h-2 w-full rounded-full" />
          <Skeleton className="mt-2 h-10 w-full rounded-xl" />
        </div>
      </section>

      <div className="workshop-card space-y-4 p-5 sm:p-6" aria-hidden>
        <Skeleton className="h-4 w-36 rounded-md" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Skeleton className="mx-auto size-28 shrink-0 rounded-full sm:mx-0" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-6 w-16 rounded-md" />
            <Skeleton className="h-3 w-full max-w-md rounded-md" />
            <Skeleton className="h-3 w-48 max-w-full rounded-md" />
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-hidden>
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-border/60 bg-surface-muted/50 p-4 dark:border-white/10 dark:bg-white/3"
          >
            <div className="flex items-start justify-between gap-2">
              <Skeleton className="size-10 rounded-xl" />
              <Skeleton className="h-6 w-12 rounded-md" />
            </div>
            <Skeleton className="mt-3 h-4 w-24 rounded-md" />
            <Skeleton className="mt-2 h-2 w-full rounded-full" />
          </div>
        ))}
      </div>

      <section className="space-y-4" aria-hidden>
        <Skeleton className="h-4 w-28 rounded-md" />
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="workshop-card p-4">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="mt-2 h-8 w-14 rounded-md" />
            </div>
          ))}
        </dl>
      </section>
    </LoadingStatus>
  );
}
