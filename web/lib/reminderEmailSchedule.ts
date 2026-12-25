export const REMINDER_EMAIL_TIME_ZONE = "Europe/Istanbul";

export const DEFAULT_REMINDER_HOUR = 13;

export const REMINDER_HOURS: readonly number[] = Array.from(
  { length: 24 },
  (_, hour) => hour,
);

export function isReminderHour(value: unknown): value is number {
  return typeof value === "number" && REMINDER_HOURS.includes(value);
}

export function formatReminderHour(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}
