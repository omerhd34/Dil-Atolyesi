"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function nextLocale(current: string): AppLocale {
  const locales = routing.locales as readonly AppLocale[];
  const index = locales.indexOf(current as AppLocale);
  return locales[(index + 1) % locales.length] ?? routing.defaultLocale;
}

type LanguageToggleProps = {
  variant?: "outline" | "header";
  className?: string;
};

export function LanguageToggle({
  variant = "outline",
  className,
}: LanguageToggleProps) {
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
      variant={variant === "header" ? "unstyled" : "outline"}
      size={variant === "header" ? undefined : "sm"}
      disabled={isPending}
      aria-label={label}
      title={label}
      onClick={handleClick}
      className={cn(
        "nav-icon-button h-9 shrink-0 gap-1 px-2",
        variant === "header" &&
          "inline-flex cursor-pointer items-center justify-center rounded-xl text-sidebar-foreground/80 outline-none hover:bg-sidebar-accent hover:text-sky-700 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:text-sky-300",
        className,
      )}
    >
      <Languages className="size-4" strokeWidth={1.75} aria-hidden />
      <span className="text-xs font-semibold uppercase tracking-wide">
        {target}
      </span>
    </Button>
  );
}
