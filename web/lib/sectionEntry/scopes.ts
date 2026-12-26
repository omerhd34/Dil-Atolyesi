export const UNLOCK_SCOPES = [
  "grammar",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
] as const;

export type UnlockScope = (typeof UNLOCK_SCOPES)[number];

export function sectionUnlockKey(scope: UnlockScope, id: string): string {
  return `${scope}/${id}`;
}

export const SECTION_UNLOCK_KEY_PATTERN = new RegExp(
  `^(?:${UNLOCK_SCOPES.join("|")})/[A-Za-z0-9_:-]{1,120}$`,
);
