"use client";

import { useTranslations } from "next-intl";
import { WorkshopAccountShell } from "@/components/features/auth/WorkshopAccountShell";
import { Skeleton } from "@/components/ui/skeleton";

type WorkshopAccountLoadingProps = {
  withShell?: boolean;
};

export function WorkshopAccountLoading({
  withShell = true,
}: WorkshopAccountLoadingProps) {
  const t = useTranslations("Auth");

  const skeleton = (
    <div
      className="auth-split"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <p className="sr-only">{t("accountLoading")}</p>
      <div className="auth-split-card auth-card" aria-hidden>
        <div className="auth-card-nav hidden min-[1024px]:flex">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="auth-card-nav-item">
              <Skeleton className="size-9 rounded-xl" />
            </div>
          ))}
        </div>

        <div className="auth-card-hero hidden min-[1024px]:block">
          <Skeleton className="size-full min-h-[var(--auth-card-min-h)] rounded-none" />
        </div>

        <div className="auth-card-form flex min-w-0 flex-1 flex-col justify-center gap-4 p-6 sm:p-8">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-11 w-full max-w-sm rounded-xl" />
        </div>
      </div>
    </div>
  );

  if (!withShell) {
    return skeleton;
  }

  return <WorkshopAccountShell>{skeleton}</WorkshopAccountShell>;
}
