"use client";

import { useTranslations } from "next-intl";
import { Award } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { usePointsQuery } from "@/hooks/usePointsQuery";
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

  if (isDashboardHome || isError) {git add -A -- '*NotificationsMenu.tsx' '*NotificationsPanel.tsx'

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
      className="inline-flex w-fit max-w-full items-center gap-2.5 rounded-full border border-amber-500/25 bg-linear-to-r from-amber-400/15 via-amber-300/10 to-transparent py-1 pr-1 pl-1 shadow-sm backdrop-blur-sm dark:border-amber-400/25 dark:from-amber-400/15"
      title={hint}
      aria-label={`${title}: ${total}`}
    >
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-amber-400 to-orange-500 text-white shadow-[0_3px_10px_-3px_rgb(249_115_22/0.65)]"
        aria-hidden
      >
        <Award className="size-4" strokeWidth={2} />
      </span>

      <span className="min-w-0 truncate text-sm font-semibold text-foreground">
        {title}
      </span>

      <span className="flex h-8 min-w-9 shrink-0 items-center justify-center rounded-full bg-background/70 px-3 shadow-[inset_0_0_0_1px_var(--glass-line)] dark:bg-white/10">
        {isLoading && !data ? (
          <Skeleton className="h-4 w-6 rounded-sm" />
        ) : (
          <span className="font-display text-base leading-none font-bold tracking-tight text-amber-700 tabular-nums dark:text-amber-300">
            {total}
          </span>
        )}
      </span>
    </div>
  );
}
