"use client";

import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardHomeLoading() {
  const t = useTranslations("Dashboard");

  return (
    <div
      className="page-shell dashboard-home space-y-5 sm:space-y-6"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <p className="sr-only">{t("loading")}</p>

      <div className="space-y-2" aria-hidden>
        <Skeleton className="h-9 w-72 max-w-full rounded-lg" />
        <Skeleton className="h-5 w-96 max-w-full rounded-lg" />
      </div>

      <div
        className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3"
        aria-hidden
      >
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="workshop-card space-y-3">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-3 w-full max-w-[12rem] rounded-md" />
          </div>
        ))}
      </div>

      <section aria-hidden className="grid items-stretch gap-3 lg:grid-cols-12">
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
    </div>
  );
}
