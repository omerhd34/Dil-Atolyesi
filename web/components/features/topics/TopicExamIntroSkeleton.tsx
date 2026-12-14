"use client";

import { useTranslations } from "next-intl";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";

export function TopicExamIntroSkeleton() {
  const t = useTranslations("Topic");

  return (
    <LoadingStatus label={t("testLoading")}>
      <div
        className="workshop-card relative mx-auto max-w-2xl text-center"
        aria-hidden
      >
        <Skeleton className="absolute top-5 right-5 h-5 w-16 rounded-md sm:top-6 sm:right-6" />
        <Skeleton className="absolute right-5 bottom-5 h-4 w-14 rounded-md sm:right-6 sm:bottom-6" />
        <div className="flex flex-col items-center space-y-4 px-10 pt-1 pb-6 sm:px-16">
          <Skeleton className="size-12 rounded-full" />
          <Skeleton className="h-7 w-24 rounded-lg" />
          <div className="flex w-full flex-col items-center gap-2.5">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-11/12 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-10/12 rounded-md" />
            <Skeleton className="h-4 w-11/12 rounded-md" />
            <Skeleton className="h-4 w-1/2 rounded-md" />
          </div>
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
      </div>
    </LoadingStatus>
  );
}
