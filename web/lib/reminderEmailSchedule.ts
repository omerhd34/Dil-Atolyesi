export const REMINDER_EMAIL_TIME_ZONE = "Europe/Istanbul";

export const REMINDER_EMAIL_SLOTS = [
  { id: "morning", hour: 10, minute: 0 },
  { id: "evening", hour: 22, minute: 0 },
] as const;

export type ReminderEmailSlotId = (typeof REMINDER_EMAIL_SLOTS)[number]["id"];

export function isReminderEmailSlotId(
  value: string,
): value is ReminderEmailSlotId {
  return REMINDER_EMAIL_SLOTS.some((slot) => slot.id === value);
}

export function getReminderEmailSlot(
  slotId: ReminderEmailSlotId,
): (typeof REMINDER_EMAIL_SLOTS)[number] {
  const slot = REMINDER_EMAIL_SLOTS.find((item) => item.id === slotId);
  if (!slot) {
    throw new Error(`Unknown reminder email slot: ${slotId}`);
  }
  return slot;
}
