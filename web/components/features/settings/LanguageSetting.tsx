"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const LANGUAGE_NAMES: Record<AppLocale, string> = {
  tr: "Türkçe",
  en: "English",
};

export function LanguageSetting() {
  const t = useTranslations("Settings");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function handleSelect(target: AppLocale) {
    if (target === locale) return;
    const { search, hash } = window.location;
    startTransition(() => {
      router.replace(`${pathname}${search}${hash}`, {
        locale: target,
        scroll: false,
      });
    });
  }

  return (
    <ul
      className="grid grid-cols-1 gap-2 @xs:grid-cols-2"
      role="group"
      aria-label={t("language")}
    >
      {routing.locales.map((option) => {
        const selected = option === locale;

        return (
          <li key={option} className="min-w-0">
            <Button
              variant="unstyled"
              type="button"
              lang={option}
              aria-pressed={selected}
              disabled={isPending}
              onClick={() => handleSelect(option)}
              className={cn(
                "settings-tile-button interaction-motion group/settings-tile flex h-full w-full min-w-0 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left focus-visible:ring-2 focus-visible:ring-sky-500/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60",
                selected
                  ? "border-sky-500/45 bg-sky-500/5 dark:border-sky-400/40 dark:bg-sky-400/10"
                  : "border-border bg-background/80 hover:border-sky-500/45 hover:bg-sky-500/5 dark:bg-brand-950/40 dark:hover:text-sky-300",
              )}
            >
              <span
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-xs font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200"
                aria-hidden
              >
                {option === "tr" ? "TR" : "EN"}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-brand-950 dark:text-brand-100">
                {LANGUAGE_NAMES[option]}
              </span>
              <span
                className={cn(
                  "settings-tile-check inline-flex size-5 shrink-0 items-center justify-center rounded-full transition-colors",
                  selected
                    ? "bg-sky-600 text-white dark:bg-sky-500 dark:text-sky-950"
                    : "bg-brand-100 text-transparent dark:bg-brand-900",
                )}
                aria-hidden
              >
                <Check className="size-3" strokeWidth={2.5} />
              </span>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
