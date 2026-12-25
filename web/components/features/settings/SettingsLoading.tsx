"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { SpeechSettingsPanel } from "@/components/features/settings/SpeechSettingsPanel";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function TextLine({
  className,
  lineClassName = "h-5",
}: {
  className: string;
  lineClassName?: string;
}) {
  return (
    <div className={cn("flex items-center", lineClassName)}>
      <Skeleton className={cn("h-3 max-w-full", className)} />
    </div>
  );
}

function SectionSkeleton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "workshop-card @container flex h-full min-w-0 flex-col gap-4 p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Skeleton className="size-8 shrink-0 rounded-lg" />
          <Skeleton className="h-5 w-32" />
        </div>
        <TextLine className="w-64" lineClassName="h-6" />
      </div>
      {children}
    </div>
  );
}

function FieldSkeleton() {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <TextLine className="w-24" />
      <Skeleton className="h-10 w-full rounded-xl" />
    </div>
  );
}

function TileSkeleton({
  withDescription = false,
  trailing = "check",
  className,
}: {
  className?: string;
  withDescription?: boolean;
  trailing?: "check" | "select" | "none";
}) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border border-border bg-background/80 px-3.5 py-3 dark:bg-brand-950/40",
        className,
      )}
    >
      <Skeleton className="size-8 shrink-0 rounded-lg" />
      <div className="min-w-0 flex-1 space-y-0.5">
        <TextLine className="w-28" />
        {withDescription ? (
          <>
            <TextLine className="w-72" lineClassName="h-4" />
            <TextLine className="w-32" lineClassName="h-4 sm:hidden" />
          </>
        ) : null}
      </div>
      {trailing === "check" ? (
        <Skeleton className="size-6 shrink-0 rounded-full" />
      ) : null}
      {trailing === "select" ? (
        <Skeleton className="h-8 w-18 shrink-0 rounded-lg" />
      ) : null}
    </div>
  );
}

function NotificationGroupSkeleton({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <TextLine className="w-28" />
      {children}
    </div>
  );
}

function SpeechPanelSkeleton({
  optionCount,
  className,
  gridClassName,
}: {
  optionCount: number;
  className?: string;
  gridClassName?: string;
}) {
  return (
    <SpeechSettingsPanel className={className}>
      <div>
        <TextLine className="w-24" lineClassName="h-6" />
        <TextLine className="w-48" lineClassName="h-6" />
      </div>
      <div className={cn("grid grid-cols-1 gap-3", gridClassName)}>
        {Array.from({ length: optionCount }, (_, index) => (
          <TileSkeleton key={index} />
        ))}
      </div>
    </SpeechSettingsPanel>
  );
}

export function SettingsLoading() {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus
      label={t("loading")}
      className="page-shell page-shell--settings"
    >
      <div
        className="flex flex-col gap-1.5 border-b border-(--glass-line) pb-5"
        aria-hidden
      >
        <Skeleton className="h-8 w-48 rounded-lg" />
        <TextLine className="w-96" lineClassName="h-6" />
      </div>

      <div
        className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-2 xl:items-stretch"
        aria-hidden
      >
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 xl:grid-rows-[auto_1fr]">
          <SectionSkeleton>
            <div className="grid min-w-0 grid-cols-1 gap-4 @lg:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => (
                <FieldSkeleton key={index} />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-brand-200/80 bg-surface-muted/60 p-4 sm:p-5 @lg:gap-5 dark:border-brand-700/70 dark:bg-brand-950/40">
              <Skeleton className="size-24 shrink-0 rounded-2xl sm:size-28" />
              <Skeleton className="h-9 w-36 rounded-lg" />
              <div className="flex min-w-48 flex-1 flex-col gap-2">
                <TextLine className="w-36" />
                <div className="grid w-fit grid-cols-2 gap-1.5">
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
              </div>
            </div>
            <Skeleton className="h-10 w-full rounded-lg" />
          </SectionSkeleton>
          <SectionSkeleton>
            <div className="grid grid-cols-1 gap-2 @xs:grid-cols-2">
              <TileSkeleton className="h-12 px-3 py-2.5" />
              <TileSkeleton className="h-12 px-3 py-2.5" />
            </div>
          </SectionSkeleton>
        </div>

        <SectionSkeleton>
          <NotificationGroupSkeleton>
            <TileSkeleton withDescription trailing="select" />
          </NotificationGroupSkeleton>
          <NotificationGroupSkeleton>
            <TileSkeleton withDescription />
          </NotificationGroupSkeleton>
          <NotificationGroupSkeleton>
            <TileSkeleton withDescription />
            <TileSkeleton withDescription />
          </NotificationGroupSkeleton>
        </SectionSkeleton>
      </div>

      <div aria-hidden>
        <SectionSkeleton className="h-auto">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)] xl:items-stretch">
            <SpeechPanelSkeleton optionCount={2} />
            <SpeechPanelSkeleton optionCount={2} />
            <SpeechPanelSkeleton
              optionCount={6}
              className="md:col-span-2 xl:col-span-1"
              gridClassName="grid-cols-2 @md:grid-cols-3"
            />
          </div>
        </SectionSkeleton>
      </div>

      <div
        className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-2 xl:items-stretch"
        aria-hidden
      >
        <SectionSkeleton>
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton />
          <Skeleton className="h-9 w-full rounded-lg" />
        </SectionSkeleton>
        <SectionSkeleton>
          <div className="grid grid-cols-1 gap-3 @xs:grid-cols-2">
            {Array.from({ length: 6 }, (_, index) => (
              <TileSkeleton key={index} trailing="none" />
            ))}
            <TileSkeleton trailing="none" className="@xs:col-span-2" />
          </div>
        </SectionSkeleton>
      </div>

      <div
        className="workshop-card mt-auto flex shrink-0 flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center"
        aria-hidden
      >
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Skeleton className="size-8 shrink-0 rounded-lg" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <TextLine className="w-32" lineClassName="h-6" />
            <TextLine className="w-96" lineClassName="h-6" />
          </div>
        </div>
        <Skeleton className="h-8 w-full shrink-0 rounded-lg lg:w-32" />
      </div>
    </LoadingStatus>
  );
}
