export const ACHIEVEMENT_CATEGORY_IDS = [
  "learning",
  "tenses",
  "vocabulary",
  "games",
  "streak",
  "energy",
  "economy",
  "competition",
] as const;

export type AchievementCategoryId = (typeof ACHIEVEMENT_CATEGORY_IDS)[number];

/** @deprecated use ACHIEVEMENT_CATEGORY_IDS */
export const ACHIEVEMENT_UI_CATEGORY_IDS = ACHIEVEMENT_CATEGORY_IDS;
