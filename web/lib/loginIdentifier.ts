export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 18;

export const LOGIN_USERNAME_PATTERN = new RegExp(
  `^[a-zA-Z0-9_]{${USERNAME_MIN_LENGTH},${USERNAME_MAX_LENGTH}}$`,
);

export function isEmailLoginIdentifier(value: string): boolean {
  return value.includes("@");
}

export function normalizeLoginIdentifier(value: string): string {
  const trimmed = value.trim();
  return isEmailLoginIdentifier(trimmed) ? trimmed.toLowerCase() : trimmed;
}
