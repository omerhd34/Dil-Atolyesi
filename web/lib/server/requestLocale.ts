import { AsyncLocalStorage } from "node:async_hooks";
import { routing, type AppLocale } from "@/i18n/routing";
import { LOCALE_HEADER, parseAppLocale } from "@/lib/i18n/appLocale";

const LOCALE_COOKIE = "NEXT_LOCALE";
const localeStorage = new AsyncLocalStorage<AppLocale>();

type RouteHandler<Rest extends unknown[]> = (
  request: Request,
  ...rest: Rest
) => Response | Promise<Response>;

function readLocaleCookie(request: Request): string | null {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${LOCALE_COOKIE}=`));
  return cookie?.slice(LOCALE_COOKIE.length + 1) ?? null;
}

export function resolveRequestLocale(request: Request): AppLocale {
  return (
    parseAppLocale(request.headers.get(LOCALE_HEADER)) ??
    parseAppLocale(readLocaleCookie(request)) ??
    routing.defaultLocale
  );
}

export function getRequestLocale(): AppLocale {
  return localeStorage.getStore() ?? routing.defaultLocale;
}

export function runWithLocale<T>(locale: AppLocale, callback: () => T): T {
  return localeStorage.run(locale, callback);
}

export function withRequestLocale<Rest extends unknown[]>(
  handler: RouteHandler<Rest>,
): RouteHandler<Rest> {
  return (request, ...rest) =>
    runWithLocale(resolveRequestLocale(request), () =>
      handler(request, ...rest),
    );
}
