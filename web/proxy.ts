import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import {
  LEGACY_WORKSHOP_GRAMMAR_VERBS_PATH,
  WORKSHOP_GRAMMAR_VERBS_PATH,
  WORKSHOP_VOCABULARY_PATH,
} from "./lib/workshopSectionRoutes";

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

function redirectLegacyGrammarVerbsPath(
  request: NextRequest,
): NextResponse | null {
  const { pathname, search } = request.nextUrl;
  const match = pathname.match(/^(\/tr)?(\/grammar\/verbs)\/?$/);
  if (!match || match[2] !== LEGACY_WORKSHOP_GRAMMAR_VERBS_PATH) {
    return null;
  }

  const localePrefix = match[1] ?? "";
  const referer = request.headers.get("referer");
  let fromVocabulary = false;
  if (referer) {
    try {
      const refererUrl = new URL(referer);
      fromVocabulary =
        refererUrl.origin === request.nextUrl.origin &&
        /^(\/tr)?\/vocabulary(?:\/|$)/.test(refererUrl.pathname);
    } catch {
      fromVocabulary = false;
    }
  }

  const targetPath = fromVocabulary
    ? `${WORKSHOP_VOCABULARY_PATH}/verbs`
    : WORKSHOP_GRAMMAR_VERBS_PATH;
  const target = new URL(`${localePrefix}${targetPath}${search}`, request.url);
  const response = NextResponse.redirect(target, 307);
  response.headers.set("Clear-Site-Data", '"cache"');
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export default function proxy(request: NextRequest) {
  const legacyRedirect = redirectLegacyEnglishPath(request);
  if (legacyRedirect) {
    return legacyRedirect;
  }
  const legacyVerbsRedirect = redirectLegacyGrammarVerbsPath(request);
  if (legacyVerbsRedirect) {
    return legacyVerbsRedirect;
  }
  return handleI18nRouting(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
