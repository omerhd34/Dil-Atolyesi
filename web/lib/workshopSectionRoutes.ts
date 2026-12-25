import { WORKSHOP_PATH } from "@/lib/appPaths";
import type { ContinueActivitySkill } from "@/lib/continueActivityStorage";

export const WORKSHOP_GRAMMAR_PATH = "/grammar";
export const WORKSHOP_GRAMMAR_TIME_MAP_PATH = "/grammar/time-map";
export const WORKSHOP_GRAMMAR_VERBS_PATH = "/grammar/ri-verb";
export const LEGACY_WORKSHOP_GRAMMAR_VERBS_PATH = "/grammar/verbs";
export const WORKSHOP_VOCABULARY_PATH = "/vocabulary";
export const WORKSHOP_VOCABULARY_PRACTICE_PATH =
  "/vocabulary/word-notebook/practice";
export const WORKSHOP_READING_PATH = "/reading";
export const WORKSHOP_LISTENING_PATH = "/listening";
export const WORKSHOP_WRITING_PATH = "/writing";
export const WORKSHOP_SPEAKING_PATH = "/speaking";
export const WORKSHOP_GAMES_PATH = "/games";
export const WORKSHOP_PLACEMENT_PATH = "/placement";
export const WORKSHOP_RANKINGS_PATH = "/rankings";
export const WORKSHOP_ACHIEVEMENTS_PATH = "/achievements";
export const WORKSHOP_NOTIFICATIONS_PATH = "/notifications";
export const WORKSHOP_SETTINGS_PATH = "/settings";
export const WORKSHOP_FAQ_PATH = "/faq";

export const LEGACY_WORKSHOP_HASH_TO_SEGMENT: Record<string, string> = {
  grammar: "grammar",
  vocabulary: "vocabulary",
  reading: "reading",
  listening: "listening",
  writing: "writing",
  speaking: "speaking",
  games: "games",
  progress: "dashboard",
  help: "faq",
};

const SEGMENT_TO_SKILL: Record<string, ContinueActivitySkill> = {
  grammar: "topics",
  vocabulary: "vocabulary",
  reading: "reading",
  listening: "listening",
  writing: "writing",
  speaking: "speaking",
  games: "games",
};

const SKILL_TO_SECTION_PATH: Record<ContinueActivitySkill, string> = {
  topics: WORKSHOP_GRAMMAR_PATH,
  vocabulary: WORKSHOP_VOCABULARY_PATH,
  reading: WORKSHOP_READING_PATH,
  listening: WORKSHOP_LISTENING_PATH,
  writing: WORKSHOP_WRITING_PATH,
  speaking: WORKSHOP_SPEAKING_PATH,
  games: WORKSHOP_GAMES_PATH,
};

export function workshopSkillHubPath(skill: ContinueActivitySkill): string {
  return SKILL_TO_SECTION_PATH[skill];
}

export function parseWorkshopSkillHubSegment(
  pathname: string,
): ContinueActivitySkill | null {
  const match = pathname.match(/^\/([^/]+)$/);
  if (!match) {
    return null;
  }
  const segment = match[1];
  if (segment === "dashboard") {
    return null;
  }
  return SEGMENT_TO_SKILL[segment] ?? null;
}

export function resolveLegacyWorkshopHref(href: string): string {
  const hashIndex = href.indexOf("#");
  if (hashIndex < 0) {
    return href;
  }

  const path = href.slice(0, hashIndex) || WORKSHOP_PATH;
  const section = href.slice(hashIndex + 1);
  const segment = LEGACY_WORKSHOP_HASH_TO_SEGMENT[section];

  if ((path === WORKSHOP_PATH || path === "/") && segment) {
    return `/${segment}`;
  }

  return href;
}
