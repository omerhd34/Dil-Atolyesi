export const FAQ_KEYS = [
  "what",
  "xp",
  "nrg",
  "jeton",
  "google",
  "contact",
] as const;

export type FaqKey = (typeof FAQ_KEYS)[number];
