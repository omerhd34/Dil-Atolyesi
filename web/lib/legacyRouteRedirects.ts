import {
  AUTH_ACCOUNT_PATH,
  LEGACY_ACCOUNT_LOGIN_PATH,
  LEGACY_WORKSHOP_REDIRECT_PREFIX,
  WORKSHOP_PATH,
} from "./appPaths";

const WORKSHOP_GRAMMAR_PATH = "/grammar";
const WORKSHOP_GRAMMAR_VERBS_PATH = "/grammar/verbs";
const LEGACY_VOCABULARY_VERBS_PATH = "/vocabulary/verbs";

export function getLegacyRouteRedirects() {
  return [
    {
      source: "/vocabulary/exam",
      destination: "/vocabulary/word-notebook/practice",
      permanent: true,
    },
    {
      source: "/:locale/vocabulary/exam",
      destination: "/:locale/vocabulary/word-notebook/practice",
      permanent: true,
    },
    {
      source: LEGACY_WORKSHOP_REDIRECT_PREFIX,
      destination: WORKSHOP_PATH,
      permanent: true,
    },
    {
      source: `${LEGACY_WORKSHOP_REDIRECT_PREFIX}/:path*`,
      destination: "/:path*",
      permanent: true,
    },
    {
      source: "/help",
      destination: "/faq",
      permanent: true,
    },
    {
      source: "/:locale/help",
      destination: "/:locale/faq",
      permanent: true,
    },
    {
      source: "/progress",
      destination: WORKSHOP_PATH,
      permanent: true,
    },
    {
      source: "/:locale/progress",
      destination: `/:locale${WORKSHOP_PATH}`,
      permanent: true,
    },
    {
      source: LEGACY_ACCOUNT_LOGIN_PATH,
      destination: AUTH_ACCOUNT_PATH,
      permanent: true,
    },
    {
      source: `${WORKSHOP_GRAMMAR_PATH}/tenses`,
      destination: `${WORKSHOP_GRAMMAR_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `${WORKSHOP_GRAMMAR_PATH}/tenses/:path*`,
      destination: `${WORKSHOP_GRAMMAR_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `/:locale${WORKSHOP_GRAMMAR_PATH}/tenses`,
      destination: `/:locale${WORKSHOP_GRAMMAR_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `/:locale${WORKSHOP_GRAMMAR_PATH}/tenses/:path*`,
      destination: `/:locale${WORKSHOP_GRAMMAR_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `${WORKSHOP_GRAMMAR_PATH}/times`,
      destination: `${WORKSHOP_GRAMMAR_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `/:locale${WORKSHOP_GRAMMAR_PATH}/times`,
      destination: `/:locale${WORKSHOP_GRAMMAR_PATH}/time-map`,
      permanent: true,
    },
    {
      source: LEGACY_VOCABULARY_VERBS_PATH,
      destination: WORKSHOP_GRAMMAR_VERBS_PATH,
      permanent: true,
    },
    {
      source: `${LEGACY_VOCABULARY_VERBS_PATH}/:path*`,
      destination: WORKSHOP_GRAMMAR_VERBS_PATH,
      permanent: true,
    },
    {
      source: `/:locale${LEGACY_VOCABULARY_VERBS_PATH}`,
      destination: `/:locale${WORKSHOP_GRAMMAR_VERBS_PATH}`,
      permanent: true,
    },
    {
      source: `/:locale${LEGACY_VOCABULARY_VERBS_PATH}/:path*`,
      destination: `/:locale${WORKSHOP_GRAMMAR_VERBS_PATH}`,
      permanent: true,
    },
  ];
}
