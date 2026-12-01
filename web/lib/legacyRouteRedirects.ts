import {
  AUTH_ACCOUNT_PATH,
  LEGACY_ACCOUNT_LOGIN_PATH,
  LEGACY_WORKSHOP_REDIRECT_PREFIX,
  WORKSHOP_PATH,
} from "./appPaths";

const WORKSHOP_GRAMMER_PATH = "/grammer";

export function getLegacyRouteRedirects() {
  return [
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
      source: `${WORKSHOP_GRAMMER_PATH}/tenses`,
      destination: `${WORKSHOP_GRAMMER_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `${WORKSHOP_GRAMMER_PATH}/tenses/:path*`,
      destination: `${WORKSHOP_GRAMMER_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `/:locale${WORKSHOP_GRAMMER_PATH}/tenses`,
      destination: `/:locale${WORKSHOP_GRAMMER_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `/:locale${WORKSHOP_GRAMMER_PATH}/tenses/:path*`,
      destination: `/:locale${WORKSHOP_GRAMMER_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `${WORKSHOP_GRAMMER_PATH}/times`,
      destination: `${WORKSHOP_GRAMMER_PATH}/time-map`,
      permanent: true,
    },
    {
      source: `/:locale${WORKSHOP_GRAMMER_PATH}/times`,
      destination: `/:locale${WORKSHOP_GRAMMER_PATH}/time-map`,
      permanent: true,
    },
  ];
}
