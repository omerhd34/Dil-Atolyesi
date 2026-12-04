"use client";

import { useTranslations } from "next-intl";
import { Award } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { sidebarNavButtonClassName } from "@/components/layout/app/sidebarNavButton";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";

const railIconButtonClassName =
  "group-data-[collapsible=icon]:h-[42px] group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-[13px] group-data-[collapsible=icon]:px-0";

export function SidebarTotalPoints() {
  const t = useTranslations("Dashboard");
  const pathname = usePathname();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { data, isLoading, isError } = usePointsQuery();

  const isDashboardHome =
    pathname === WORKSHOP_PATH || pathname === `${WORKSHOP_PATH}/`;

  if (isDashboardHome || isError) {
    return null;
  }

  const total = data?.total ?? 0;
  const title = t("workshopTotalPointsTitle");
  const hint = t("myPointsTotalCardHint");
  const tooltip = isLoading && !data ? title : `${title}: ${total}`;

  if (collapsed) {
    return (
      <SidebarMenuButton
        type="button"
        tooltip={tooltip}
        className={cn(sidebarNavButtonClassName, railIconButtonClassName)}
        aria-label={tooltip}
      >
        <Award
          className="size-4 text-amber-600 dark:text-amber-400"
          strokeWidth={1.75}
          aria-hidden
        />
        <span className="sr-only">{tooltip}</span>
      </SidebarMenuButton>
    );
  }

  return (
    <div
      className="w-full min-w-0 rounded-[18px] bg-(--glass-2) p-2.5 shadow-[inset_0_0_0_1px_var(--glass-line)]"
      aria-label={hint}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Award
          className="size-4 shrink-0 text-amber-600 dark:text-amber-400"
          strokeWidth={1.75}
          aria-hidden
        />
        <span className="min-w-0 flex-1 text-sm font-medium text-sidebar-foreground">
          {title}
        </span>
        {isLoading && !data ? (
          <Skeleton className="h-6 w-10 shrink-0 rounded-md" />
        ) : (
          <span className="shrink-0 font-display text-lg font-semibold tracking-tight text-sidebar-foreground tabular-nums">
            {total}
          </span>
        )}
        <DashboardMetricInfoTooltip description={hint} />
      </div>
    </div>
  );
}
