import type { ReminderEmailSlotId } from "@/lib/reminderEmailSchedule";
import { getPrisma } from "@/lib/server/prisma";
import type { SendNotificationEmailBody } from "@/validators/notifications.schema";

export type ReminderEmailKind = SendNotificationEmailBody["kind"];

export async function wasReminderEmailDelivered(
  userId: string,
  kind: ReminderEmailKind,
  dateKey: string,
  slot: ReminderEmailSlotId,
): Promise<boolean> {
  const prisma = getPrisma();
  const existing = await prisma.reminderEmailDelivery.findUnique({
    where: {
      userId_kind_dateKey_slot: {
        userId,
        kind,
        dateKey,
        slot,
      },
    },
    select: { id: true },
  });
  return existing != null;
}

export async function recordReminderEmailDelivery(
  userId: string,
  kind: ReminderEmailKind,
  dateKey: string,
  slot: ReminderEmailSlotId,
): Promise<void> {
  const prisma = getPrisma();
  await prisma.reminderEmailDelivery.create({
    data: {
      userId,
      kind,
      dateKey,
      slot,
    },
  });
}
