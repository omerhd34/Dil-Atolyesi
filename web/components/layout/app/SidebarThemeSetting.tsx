"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { ThemeSetting } from "@/components/features/settings/ThemeSetting";
import { sidebarNavButtonClassName } from "@/components/layout/app/sidebarNavButton";
import { SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";

const subscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

function SidebarThemeToggleButton() {
  const t = useTranslations("AppNav");
  const tNav = useTranslations("Nav");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();
  const isDark = mounted && resolvedTheme === "dark";
  const tooltip = isDark
    ? tNav("switchToLightTheme")
    : tNav("switchToDarkTheme");

  return (
    <SidebarMenuButton
      type="button"
      tooltip={tooltip}
      className={sidebarNavButtonClassName}
      disabled={!mounted}
      aria-label={t("appearance")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {mounted && isDark ? (
        <Sun className="size-4" strokeWidth={1.75} aria-hidden />
      ) : (
        <Moon className="size-4" strokeWidth={1.75} aria-hidden />
      )}
    </SidebarMenuButton>
  );
}

export function SidebarThemeSetting() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  if (collapsed) {
    return <SidebarThemeToggleButton />;
  }

  return (
    <div className="w-full min-w-0 pb-1">
      <ThemeSetting iconsOnly />
    </div>
  );
}
