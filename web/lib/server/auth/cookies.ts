import type { NextResponse } from "next/server";
import {
  LEGACY_SESSION_HINT_COOKIES,
  serializeSessionHint,
  SESSION_HINT_COOKIE,
  SESSION_HINT_MAX_AGE,
  type SessionHint,
} from "@/lib/sessionHint";
import { getServerEnv } from "@/lib/server/env";
import { isSecureRequest } from "@/lib/server/requestOrigin";

export const REFRESH_COOKIE_NAME = "refreshToken";

const COOKIE_PATH = "/";
const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

export type AuthCookieContext = {
  request?: Request;
};

function resolveCookieSecure(context?: AuthCookieContext): boolean {
  const env = getServerEnv();
  if (context?.request && isSecureRequest(context.request)) {
    return true;
  }
  return env.COOKIE_SECURE;
}

export function setRefreshCookie(
  response: NextResponse,
  refreshToken: string,
  context?: AuthCookieContext,
): void {
  const secure = resolveCookieSecure(context);

  response.cookies.set(REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: MAX_AGE_SECONDS,
  });
}

export function clearRefreshCookie(
  response: NextResponse,
  context?: AuthCookieContext,
): void {
  const secure = resolveCookieSecure(context);

  response.cookies.set(REFRESH_COOKIE_NAME, "", {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: 0,
  });
}

export function setSessionHintCookie(
  response: NextResponse,
  user: SessionHint,
  context?: AuthCookieContext,
): void {
  const secure = resolveCookieSecure(context);

  response.cookies.set(SESSION_HINT_COOKIE, serializeSessionHint(user), {
    httpOnly: false,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HINT_MAX_AGE,
  });
}

export function clearSessionHintCookie(
  response: NextResponse,
  context?: AuthCookieContext,
): void {
  const secure = resolveCookieSecure(context);

  const clearOpts = {
    httpOnly: false,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };

  response.cookies.set(SESSION_HINT_COOKIE, "", clearOpts);
  for (const legacy of LEGACY_SESSION_HINT_COOKIES) {
    response.cookies.set(legacy, "", clearOpts);
  }
}
