"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { CircleHelp, Moon, Sun } from "lucide-react";
import { BrandHomeLink } from "@/components/brand/BrandHomeLink";
import { NotificationsMenu } from "@/components/features/dashboard/NotificationsMenu";
import { TotalPointsPill } from "@/components/features/points/TotalPointsPill";
import { ProfileMenu } from "@/components/layout/app/ProfileMenu";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Button } from "@/components/ui/Button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Link, usePathname } from "@/i18n/navigation";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { cn } from "@/lib/utils";
import { WORKSHOP_FAQ_PATH } from "@/lib/workshopSectionRoutes";
import type { AuthUser } from "@/types/api";
import { NrgStatus } from "@/components/features/nrg/NrgStatus";

const iconButtonClassName =
  "nav-icon-button inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-sidebar-foreground/80 outline-none hover:bg-sidebar-accent hover:text-sky-700 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:text-sky-300";

const activeIconButtonClassName = "text-sky-600 dark:text-sky-300";

const subscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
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
  const faqActive =
    pathname === WORKSHOP_FAQ_PATH ||
    pathname.startsWith(`${WORKSHOP_FAQ_PATH}/`);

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
            className="flex shrink-0 self-center text-sidebar-foreground lg:hidden"
            iconClassName="size-10 shrink-0"
            showLabel={false}
          />
          <TotalPointsPill className="max-md:hidden" />
          <NrgStatus />
        </div>
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <NotificationsMenu triggerClassName={iconButtonClassName} />
          <Link
            href={WORKSHOP_FAQ_PATH}
            className={cn(
              iconButtonClassName,
              faqActive && activeIconButtonClassName,
            )}
            aria-label={t("faq")}
            aria-current={faqActive ? "page" : undefined}
            title={t("faq")}
          >
            <CircleHelp className="size-4.5" strokeWidth={1.75} aria-hidden />
          </Link>
          <LanguageToggle variant="header" />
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
