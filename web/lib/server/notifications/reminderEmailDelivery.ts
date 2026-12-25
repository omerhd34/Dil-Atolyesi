import type { ReminderEmailKind } from "@/lib/server/mail";
import { getPrisma } from "@/lib/server/prisma";

export async function wasReminderEmailDelivered(
  userId: string,
  dateKey: string,
): Promise<boolean> {
  const existing = await getPrisma().reminderEmailDelivery.findFirst({
    where: { userId, dateKey },
    select: { id: true },
  });
  return existing != null;
}

export async function recordReminderEmailDelivery(
  userId: string,
  kinds: readonly ReminderEmailKind[],
  dateKey: string,
  slot: string,
): Promise<void> {
  await getPrisma().reminderEmailDelivery.createMany({
    data: kinds.map((kind) => ({ userId, kind, dateKey, slot })),
  });
}
