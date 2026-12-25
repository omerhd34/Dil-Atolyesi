import {
  AUTH_ACCOUNT_PATH,
  LEGACY_ACCOUNT_LOGIN_PATH,
  LEGACY_WORKSHOP_REDIRECT_PREFIX,
  WORKSHOP_PATH,
} from "./appPaths";

const WORKSHOP_GRAMMAR_PATH = "/grammar";
const LOCALE_PARAM = ":locale(tr|en)";
const WORD_CLASS_PARAM =
  ":wordClass(verbs|nouns|adjectives|adverbs|pronouns|prepositions|conjunctions|determiners|exclamations|numbers|phrases)";
const LEVEL_PARAM = ":level(A1|A2|B1|B2|C1|C2)";

export function getLegacyRouteRedirects() {
  return [
    {
      source: `/vocabulary/${WORD_CLASS_PARAM}`,
      destination: "/vocabulary",
      permanent: false,
    },
    {
      source: `/${LOCALE_PARAM}/vocabulary/${WORD_CLASS_PARAM}`,
      destination: "/:locale/vocabulary",
      permanent: false,
    },
    {
      source: `/vocabulary/${WORD_CLASS_PARAM}/${LEVEL_PARAM}/:path*`,
      destination: "/vocabulary/:level/:wordClass/:path*",
      permanent: true,
    },
    {
      source: `/${LOCALE_PARAM}/vocabulary/${WORD_CLASS_PARAM}/${LEVEL_PARAM}/:path*`,
      destination: "/:locale/vocabulary/:level/:wordClass/:path*",
      permanent: true,
    },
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
  ];
}
