export const FAQ_KEYS = [
  "what",
  "xp",
  "nrg",
  "coin",
  "google",
  "contact",
] as const;

export type FaqKey = (typeof FAQ_KEYS)[number];
