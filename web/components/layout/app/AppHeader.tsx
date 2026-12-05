"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { Award, CircleHelp, Moon, Sun } from "lucide-react";
import { BrandHomeLink } from "@/components/brand/BrandHomeLink";
import { NotificationsMenu } from "@/components/features/dashboard/NotificationsMenu";
import { ProfileMenu } from "@/components/layout/app/ProfileMenu";
import { Button } from "@/components/ui/Button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { usePointsQuery } from "@/hooks/usePointsQuery";
import { Link, usePathname } from "@/i18n/navigation";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { cn } from "@/lib/utils";
import { WORKSHOP_HELP_PATH } from "@/lib/workshopSectionRoutes";
import type { AuthUser } from "@/types/api";

const iconButtonClassName =
  "nav-icon-button inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-sidebar-foreground/80 outline-none hover:bg-sidebar-accent hover:text-sky-700 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:text-sky-300";

const activeIconButtonClassName =
  "bg-sky-500/10 text-sky-600 dark:bg-sky-400/12 dark:text-sky-300";

const subscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

function HeaderTotalPoints() {
  const t = useTranslations("Dashboard");
  const { data, isLoading, isError } = usePointsQuery();

  if (isError) {
    return null;
  }

  const total = data?.total ?? 0;
  const title = t("workshopTotalPointsTitle");

  return (
    <div
      className="inline-flex h-10 min-w-0 items-center gap-2 rounded-full border border-amber-500/25 bg-linear-to-r from-amber-400/15 via-amber-300/10 to-transparent p-1 shadow-sm backdrop-blur-sm sm:gap-2.5 dark:border-amber-400/25 dark:from-amber-400/15"
      title={t("myPointsTotalCardHint")}
      aria-label={`${title}: ${total}`}
    >
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-amber-400 to-orange-500 text-white shadow-[0_3px_10px_-3px_rgb(249_115_22/0.65)]"
        aria-hidden
      >
        <Award className="size-4" strokeWidth={2} />
      </span>
      <span className="sr-only text-sm font-semibold text-sidebar-foreground sm:not-sr-only sm:whitespace-nowrap">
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

function HeaderThemeToggle() {
  const t = useTranslations("Nav");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();
  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? t("switchToLightTheme") : t("switchToDarkTheme");
  const Icon = isDark ? Sun : Moon;

  return (
    <Button
      variant="unstyled"
      type="button"
      className={iconButtonClassName}
      disabled={!mounted}
      aria-label={label}
      title={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Icon className="size-4.5" strokeWidth={1.75} aria-hidden />
    </Button>
  );
}

type AppHeaderProps = {
  user: AuthUser;
  isLoggingOut: boolean;
  onLogout: () => void;
};

export function AppHeader({ user, isLoggingOut, onLogout }: AppHeaderProps) {
  const t = useTranslations("AppNav");
  const tNav = useTranslations("Nav");
  const pathname = usePathname();
  const { openMobile } = useSidebar();
  const helpActive =
    pathname === WORKSHOP_HELP_PATH ||
    pathname.startsWith(`${WORKSHOP_HELP_PATH}/`);

  return (
    <header className="sticky top-0 z-30 mx-auto w-full min-w-0 max-w-7xl px-3 pt-3 pb-3 2xs:px-4 sm:px-6 lg:top-4 lg:px-7 lg:pt-0">
      <div className="glass-surface flex h-14 min-w-0 items-center justify-between gap-2 rounded-2xl px-2 text-sidebar-foreground 2xs:px-3">
        <div className="flex min-w-0 items-center gap-2">
          <SidebarTrigger
            className="shrink-0 lg:hidden"
            aria-label={openMobile ? tNav("closeMenu") : tNav("openMenu")}
          />
          <BrandHomeLink
            href={WORKSHOP_PATH}
            label={tNav("brand")}
            className="hidden shrink-0 self-center text-sidebar-foreground sm:flex lg:hidden"
            iconClassName="size-8 shrink-0"
            showLabel={false}
          />
          <HeaderTotalPoints />
        </div>
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <NotificationsMenu triggerClassName={iconButtonClassName} />
          <Link
            href={WORKSHOP_HELP_PATH}
            className={cn(
              iconButtonClassName,
              helpActive && activeIconButtonClassName,
            )}
            aria-label={t("help")}
            aria-current={helpActive ? "page" : undefined}
            title={t("help")}
          >
            <CircleHelp className="size-4.5" strokeWidth={1.75} aria-hidden />
          </Link>
          <HeaderThemeToggle />
          <ProfileMenu
            user={user}
            isLoggingOut={isLoggingOut}
            onLogout={onLogout}
          />
        </div>
      </div>
    </header>
  );
}
