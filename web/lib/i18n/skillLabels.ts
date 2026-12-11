export const SKILL_MESSAGE_IDS = [
  "grammar",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
  "games",
  "rankings",
] as const;

export type SkillMessageId = (typeof SKILL_MESSAGE_IDS)[number];

export type SkillLang = "tr" | "en";

const NAV_SKILL = {
  topics: "grammar",
  vocabulary: "vocabulary",
  reading: "reading",
  listening: "listening",
  writing: "writing",
  speaking: "speaking",
  games: "games",
  rankings: "rankings",
} as const;

export type NavSkillLabelKey = keyof typeof NAV_SKILL;

export function isNavSkillLabelKey(key: string): key is NavSkillLabelKey {
  return Object.prototype.hasOwnProperty.call(NAV_SKILL, key);
}

export function skillIdFromNavKey(key: NavSkillLabelKey): SkillMessageId {
  return NAV_SKILL[key];
}

export function skillLabelKey<T extends SkillMessageId>(
  id: T,
  lang: SkillLang,
): `${T}.${SkillLang}` {
  return `${id}.${lang}`;
}
