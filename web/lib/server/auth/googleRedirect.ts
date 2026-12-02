import { NextResponse } from "next/server";
import { getPathname } from "@/i18n/navigation";
import { type AppLocale } from "@/i18n/routing";
import { AUTH_ACCOUNT_PATH, WORKSHOP_PATH } from "@/lib/appPaths";
import { getServerEnv } from "@/lib/server/env";

function resolveOrigin(origin?: string): string {
  return (origin ?? getServerEnv().APP_URL).replace(/\/$/, "");
}

export function redirectToGoogleAuthError(
  locale: AppLocale,
  code: string,
  origin?: string,
): NextResponse {
  const accountPath = getPathname({
    href: AUTH_ACCOUNT_PATH,
    locale,
  });
  const url = new URL(accountPath, `${resolveOrigin(origin)}/`);
  url.searchParams.set("google_error", code);
  return NextResponse.redirect(url);
}

export function redirectAfterGoogleAuth(
  locale: AppLocale,
  origin?: string,
): NextResponse {
  const workshopPath = getPathname({
    href: WORKSHOP_PATH,
    locale,
  });
  return NextResponse.redirect(
    new URL(workshopPath, `${resolveOrigin(origin)}/`),
  );
}
