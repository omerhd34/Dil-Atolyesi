import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { cn } from "@/lib/utils";

type DashboardKpiStatCardProps = {
  icon: LucideIcon;
  title: string;
  titleInfo?: string;
  trailing?: ReactNode;
  value: string;
  suffix?: string;
  progress: number;
  progressMax: number;
  progressLabel: string;
  footer: ReactNode;
  href?: string;
  loading?: boolean;
  children?: ReactNode;
  className?: string;
};

function progressPercent(value: number, max: number): number {
  if (max <= 0) {
    return 0;
  }
  return Math.min(100, Math.round((value / max) * 100));
}

export function DashboardKpiStatCard({
  icon: Icon,
  title,
  titleInfo,
  trailing,
  value,
  suffix,
  progress,
  progressMax,
  progressLabel,
  footer,
  href,
  loading = false,
  children,
  className,
}: DashboardKpiStatCardProps) {
  const percent = progressPercent(progress, progressMax);
  const frameClass = cn(
    "workshop-card flex h-full min-h-0 flex-col text-brand-950 dark:text-brand-50",
    className,
  );

  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-(--glass-btn) text-brand-800 shadow-[inset_0_0_0_1px_var(--glass-line)] dark:text-brand-100">
            <Icon className="size-4" strokeWidth={1.75} aria-hidden />
          </span>
          <p className="inline-flex min-w-0 items-center gap-1 text-sm font-medium leading-tight text-brand-800 dark:text-brand-100">
            <span className="min-w-0">{title}</span>
            {titleInfo ? (
              <DashboardMetricInfoTooltip
                description={titleInfo}
                isolateFromParentClick={Boolean(href)}
              />
            ) : null}
          </p>
        </div>
        {trailing ? (
          <div className="shrink-0 text-sm font-medium text-brand-600 dark:text-brand-300">
            {trailing}
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-4 space-y-3">
          <Skeleton className="h-9 w-16 rounded-md bg-brand-950/10 dark:bg-white/10" />
          <Skeleton className="h-1.5 w-full rounded-full bg-brand-950/10 dark:bg-white/10" />
          <Skeleton className="h-3 w-28 rounded-md bg-brand-950/10 dark:bg-white/10" />
        </div>
      ) : (
        <>
          <p className="mt-4 flex min-h-10 items-baseline gap-2">
            <span className="font-display text-4xl leading-none font-bold tracking-tight text-brand-950 tabular-nums dark:text-brand-50">
              {value}
            </span>
            {suffix ? (
              <span className="text-sm font-medium text-brand-700 dark:text-brand-200">
                {suffix}
              </span>
            ) : null}
          </p>
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-950/10 dark:bg-white/12"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={progressMax}
            aria-label={progressLabel}
          >
            <div
              className={cn(
                "h-full rounded-full bg-brand-800 dark:bg-brand-100",
                percent > 0 && percent < 100 && "min-w-1",
              )}
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="mt-2.5 text-xs leading-snug font-medium text-brand-700 dark:text-brand-200">
            {footer}
          </div>
        </>
      )}
    </>
  );

  if (href) {
    return (
      <article className={cn(frameClass, "p-0!")}>
        <Link
          href={href}
          className={cn(
            "flex min-h-0 flex-1 flex-col rounded-[inherit] p-4 outline-none transition-[filter] hover:brightness-[1.03] focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-5",
            children ? "pb-3 sm:pb-3" : null,
          )}
        >
          {body}
        </Link>
        {children ? (
          <div className="px-4 pb-4 sm:px-5 sm:pb-5">{children}</div>
        ) : null}
      </article>
    );
  }

  return (
    <article className={cn(frameClass, "p-4! sm:p-5!")}>
      {body}
      {children}
    </article>
  );
}
