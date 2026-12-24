import { AppError } from "@/lib/server/AppError";
import {
  exchangeGoogleAuthCode,
  verifySignedGoogleOAuthState,
} from "@/lib/server/auth/google";
import {
  redirectAfterGoogleAuth,
  redirectToGoogleAuthError,
} from "@/lib/server/auth/googleRedirect";
import {
  setRefreshCookie,
  setSessionHintCookie,
} from "@/lib/server/auth/cookies";
import { loginWithGoogle } from "@/lib/server/auth/service";
import { isDatabaseConnectionError } from "@/lib/server/databaseConnection";
import { withPrisma } from "@/lib/server/prisma";
import { runWithLocale } from "@/lib/server/requestLocale";
import { getPublicOrigin } from "@/lib/server/requestOrigin";
import { routing, type AppLocale } from "@/i18n/routing";

function mapGoogleAuthErrorParam(error: string): string {
  if (error === "access_denied") {
    return "denied";
  }
  if (error === "disallowed_useragent") {
    return "webview";
  }
  return "generic";
}

export async function GET(request: Request) {
  const origin = getPublicOrigin(request);
  const defaultLocale = routing.defaultLocale;
  const { searchParams } = new URL(request.url);
  const error = searchParams.get("error");

  if (error) {
    return redirectToGoogleAuthError(
      defaultLocale,
      mapGoogleAuthErrorParam(error),
      origin,
    );
  }

  const returnedState = searchParams.get("state");
  const code = searchParams.get("code");
  const verified = returnedState
    ? verifySignedGoogleOAuthState(returnedState)
    : null;

  if (!verified || !code) {
    return redirectToGoogleAuthError(defaultLocale, "state_invalid", origin);
  }

  const locale: AppLocale = verified.locale;

  try {
    const result = await runWithLocale(locale, async () => {
      const profile = await exchangeGoogleAuthCode(code, origin);
      return withPrisma(() => loginWithGoogle(profile));
    });

    const response = redirectAfterGoogleAuth(locale, origin);
    const cookieContext = { request };
    setRefreshCookie(response, result.refreshToken, cookieContext);
    setSessionHintCookie(response, result.user, cookieContext);

    return response;
  } catch (callbackError) {
    console.error("Google OAuth callback failed:", callbackError);

    if (isDatabaseConnectionError(callbackError)) {
      return redirectToGoogleAuthError(locale, "database_unavailable", origin);
    }

    if (callbackError instanceof AppError) {
      if (callbackError.code === "GOOGLE_EMAIL_UNVERIFIED") {
        return redirectToGoogleAuthError(locale, "email_unverified", origin);
      }
      if (callbackError.code === "GOOGLE_REDIRECT_MISMATCH") {
        return redirectToGoogleAuthError(locale, "redirect_mismatch", origin);
      }
      if (callbackError.code === "GOOGLE_AUTH_FAILED") {
        return redirectToGoogleAuthError(locale, "token_failed", origin);
      }
      if (callbackError.code === "GOOGLE_ACCOUNT_MISMATCH") {
        return redirectToGoogleAuthError(locale, "account_mismatch", origin);
      }
    }

    return redirectToGoogleAuthError(locale, "generic", origin);
  }
}
