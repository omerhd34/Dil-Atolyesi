"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";

function nextLocale(current: string): AppLocale {
  const locales = routing.locales as readonly AppLocale[];
  const index = locales.indexOf(current as AppLocale);
  return locales[(index + 1) % locales.length] ?? routing.defaultLocale;
}

export function LanguageToggle() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const target = nextLocale(locale);
  const label = target === "en" ? t("switchToEnglish") : t("switchToTurkish");

  function handleClick() {
    const { search, hash } = window.location;
    startTransition(() => {
      router.replace(`${pathname}${search}${hash}`, {
        locale: target,
        scroll: false,
      });
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={isPending}
      aria-label={label}
      title={label}
      onClick={handleClick}
      className="nav-icon-button h-9 shrink-0 gap-1 px-2"
    >
      <Languages className="size-4" strokeWidth={1.75} aria-hidden />
      <span className="text-xs font-semibold uppercase tracking-wide">
        {target}
      </span>
    </Button>
  );
}
