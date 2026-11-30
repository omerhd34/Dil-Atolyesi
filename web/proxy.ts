import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

function redirectLegacyEnglishPath(request: NextRequest): NextResponse | null {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const stripped = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    const target = new URL(`${stripped}${search}`, request.url);
    return NextResponse.redirect(target, 308);
  }
  return null;
}

export default function proxy(request: NextRequest) {
  const legacyRedirect = redirectLegacyEnglishPath(request);
  if (legacyRedirect) {
    return legacyRedirect;
  }
  return handleI18nRouting(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
