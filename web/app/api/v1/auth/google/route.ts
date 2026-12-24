import { withRequestLocale } from "@/lib/server/requestLocale";
import { NextResponse } from "next/server";
import { AppError } from "@/lib/server/AppError";
import { handleRouteError } from "@/lib/server/apiResponse";
import {
  buildGoogleAuthorizationUrl,
  createSignedGoogleOAuthState,
} from "@/lib/server/auth/google";
import { redirectToGoogleAuthError } from "@/lib/server/auth/googleRedirect";
import { getGoogleOAuthEnv } from "@/lib/server/auth/googleEnv";
import { getPublicOrigin } from "@/lib/server/requestOrigin";
import { routing, type AppLocale } from "@/i18n/routing";
import { serverT } from "@/lib/server/serverMessages";

function resolveLocale(value: string | null): AppLocale {
  if (value && routing.locales.includes(value as AppLocale)) {
    return value as AppLocale;
  }
  return routing.defaultLocale;
}
export const GET = withRequestLocale(async (request: Request) => {
  try {
    if (!getGoogleOAuthEnv()) {
      throw new AppError(
        serverT("google.disabled"),
        503,
        "GOOGLE_AUTH_DISABLED",
      );
    }
    const { searchParams } = new URL(request.url);
    const locale = resolveLocale(searchParams.get("locale"));
    const origin = getPublicOrigin(request);
    const state = createSignedGoogleOAuthState(locale);
    const authorizationUrl = buildGoogleAuthorizationUrl(state, origin);
    return NextResponse.redirect(authorizationUrl);
  } catch (error) {
    const fallback = redirectToGoogleAuthError(
      routing.defaultLocale,
      "generic",
      getPublicOrigin(request),
    );
    if (error instanceof AppError && error.code === "GOOGLE_AUTH_DISABLED") {
      return fallback;
    }
    return handleRouteError(error);
  }
});
