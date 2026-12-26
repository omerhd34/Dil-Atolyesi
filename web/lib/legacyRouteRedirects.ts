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

const MERGED_VOCABULARY_SECTIONS = [
  { wordClass: "verbs", slug: "MainVerbs" },
  { wordClass: "nouns", slug: "Nouns" },
  { wordClass: "adjectives", slug: "Adjectives" },
  { wordClass: "phrases", slug: "Phrases" },
] as const;

function getMergedVocabularySectionRedirects() {
  return MERGED_VOCABULARY_SECTIONS.flatMap(({ wordClass, slug }) =>
    [
      { source: "", destination: "" },
      { source: `/${LOCALE_PARAM}`, destination: "/:locale" },
    ].flatMap((prefix) => {
      const source = `${prefix.source}/vocabulary/${LEVEL_PARAM}/${wordClass}/${slug}`;
      const destination = `${prefix.destination}/vocabulary/:level/${wordClass}/${slug}`;
      return [
        {
          source: `${source}1/:path*`,
          destination: `${destination}/:path*`,
          permanent: false,
        },
        {
          source: `${source}:part([2-6])/:path*`,
          destination,
          permanent: false,
        },
      ];
    }),
  );
}

export function getLegacyRouteRedirects() {
  return [
    ...getMergedVocabularySectionRedirects(),
    {
      source: "/vocabulary/A1/nouns/Nouns1/:path*",
      destination: "/vocabulary/A1/nouns/Nouns/:path*",
      permanent: false,
    },
    {
      source: "/vocabulary/A1/nouns/Nouns2/:path*",
      destination: "/vocabulary/A1/nouns/Nouns",
      permanent: false,
    },
    {
      source: `/${LOCALE_PARAM}/vocabulary/A1/nouns/Nouns1/:path*`,
      destination: "/:locale/vocabulary/A1/nouns/Nouns/:path*",
      permanent: false,
    },
    {
      source: `/${LOCALE_PARAM}/vocabulary/A1/nouns/Nouns2/:path*`,
      destination: "/:locale/vocabulary/A1/nouns/Nouns",
      permanent: false,
    },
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
