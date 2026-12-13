export const FAQ_KEYS = [
  "what",
  "level",
  "time",
  "xp",
  "nrg",
  "jeton",
  "streak",
  "google",
  "contact",
] as const;

export const FAQ_CATEGORIES = [
  { key: "start", items: ["what", "level", "time"] },
  {
    key: "rules",
    items: [
      "levelLock",
      "grammarOrder",
      "vocabularyWindow",
      "wordPractice",
      "wordQuota",
      "skillsCompletion",
    ],
  },
  { key: "points", items: ["xp", "nrg", "jeton", "streak"] },
  { key: "account", items: ["google", "contact"] },
] as const;

export type FaqKey = (typeof FAQ_CATEGORIES)[number]["items"][number];
export type FaqCategoryKey = (typeof FAQ_CATEGORIES)[number]["key"];
