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

export type FaqKey = (typeof FAQ_KEYS)[number];
