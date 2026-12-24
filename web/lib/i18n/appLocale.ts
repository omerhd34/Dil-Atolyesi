import { hasLocale } from "next-intl";
import { routing, type AppLocale } from "@/i18n/routing";

export const LOCALE_HEADER = "x-app-locale";

export function parseAppLocale(
  value: string | null | undefined,
): AppLocale | null {
  return hasLocale(routing.locales, value) ? value : null;
}

export function resolveAppLocale(value: string | null | undefined): AppLocale {
  return parseAppLocale(value) ?? routing.defaultLocale;
}

export function documentLocaleHeaders(): Record<string, string> {
  if (typeof document === "undefined") {
    return {};
  }
  return { [LOCALE_HEADER]: resolveAppLocale(document.documentElement.lang) };
}
