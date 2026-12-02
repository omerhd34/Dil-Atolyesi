"use client";

import { useTranslations } from "next-intl";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

export function WorkshopLoading() {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus label={t("loading")} className="page-shell space-y-6">
      <div className="space-y-2" aria-hidden>
        <Skeleton className="h-9 w-64 max-w-full rounded-lg" />
        <Skeleton className="h-5 w-full max-w-2xl rounded-lg" />
      </div>

      <div className="workshop-card space-y-4 p-5 sm:p-6" aria-hidden>
        <Skeleton className="h-4 w-32 rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-5/6 max-w-xl rounded-md" />
        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Skeleton className="h-24 w-full rounded-xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
      </div>
    </LoadingStatus>
  );
}
