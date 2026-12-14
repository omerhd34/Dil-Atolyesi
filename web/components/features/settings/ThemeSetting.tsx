"use client";

import { Button } from "@/components/ui/Button";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { Check, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

type ThemeSettingProps = {
  iconsOnly?: boolean;
};

export function ThemeSetting({ iconsOnly = false }: ThemeSettingProps) {
  const t = useTranslations("Settings");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const options = [
    {
      id: "light" as const,
      selected: mounted && !isDark,
      title: t("themeLight"),
      icon: <Sun className="size-3.5" aria-hidden />,
    },
    {
      id: "dark" as const,
      selected: isDark,
      title: t("themeDark"),
      icon: <Moon className="size-3.5" aria-hidden />,
    },
  ];

  return (
    <ul
      className={cn(iconsOnly ? "flex w-full gap-2" : "grid grid-cols-2 gap-2")}
      role="group"
      aria-label={t("appearance")}
    >
      {options.map((option) => (
        <li key={option.id} className={cn("min-w-0", iconsOnly && "flex-1")}>
          <Button
            variant="unstyled"
            type="button"
            aria-pressed={option.selected}
            aria-label={option.title}
            title={iconsOnly ? option.title : undefined}
            disabled={!mounted}
            onClick={() => setTheme(option.id)}
            className={cn(
              "cursor-pointer focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60",
              iconsOnly
                ? cn(
                    "flex h-10 w-full min-w-0 items-center justify-center rounded-[13px] border transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-ring/50",
                    option.selected
                      ? "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-300"
                      : cn(
                          "border-transparent bg-(--glass-2) text-sidebar-foreground/75",
                          "shadow-[inset_0_0_0_1px_var(--glass-line)]",
                          "hover:border-sky-500/25 hover:bg-sidebar-accent hover:text-sky-700 dark:hover:text-sky-300",
                        ),
                  )
                : cn(
                    "settings-tile-button interaction-motion group/settings-tile flex h-full w-full min-w-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-left focus-visible:ring-2 focus-visible:ring-sky-500/40",
                    option.selected
                      ? "border-sky-500/45 bg-sky-500/5 dark:border-sky-400/40 dark:bg-sky-400/10"
                      : "border-border bg-background/80 hover:border-sky-500/45 hover:bg-sky-500/5 dark:bg-brand-950/40 dark:hover:text-sky-300",
                  ),
            )}
          >
            {iconsOnly ? (
              option.id === "light" ? (
                <Sun
                  className="size-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden
                />
              ) : (
                <Moon
                  className="size-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden
                />
              )
            ) : (
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors duration-950 ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/settings-tile:text-sky-700 dark:bg-brand-900 dark:text-brand-200 dark:group-hover/settings-tile:text-sky-300">
                {option.icon}
              </span>
            )}
            {iconsOnly ? null : (
              <>
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-brand-950 dark:text-brand-100">
                  {option.title}
                </span>
                <span
                  className={cn(
                    "settings-tile-check inline-flex size-5 shrink-0 items-center justify-center rounded-full transition-colors",
                    option.selected
                      ? "bg-sky-600 text-white dark:bg-sky-500 dark:text-sky-950"
                      : "bg-brand-100 text-transparent dark:bg-brand-900",
                  )}
                  aria-hidden
                >
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
              </>
            )}
          </Button>
        </li>
      ))}
    </ul>
  );
}
