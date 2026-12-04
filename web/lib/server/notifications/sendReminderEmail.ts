import { AppError } from "@/lib/server/AppError";
import { buildReminderEmail, sendMail } from "@/lib/server/mail";
import { getPrisma } from "@/lib/server/prisma";
import type { SendNotificationEmailBody } from "@/validators/notifications.schema";
import { serverT } from "@/lib/server/serverMessages";

const REMINDER_PATHS: Record<SendNotificationEmailBody["kind"], string> = {
  quiz_ready: "/vocabulary/today-worked",
  learn_missed_day: "/vocabulary",
};

export async function sendUserReminderEmail(
  userId: string,
  input: SendNotificationEmailBody,
  origin: string,
): Promise<{ sent: true }> {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      email: true,
      name: true,
      emailVerifiedAt: true,
    },
  });

  if (!user) {
    throw new AppError(serverT("common.userNotFound"), 404, "NOT_FOUND");
  }

  if (!user.emailVerifiedAt) {
    throw new AppError(
      serverT("notifications.emailNotVerified"),
      403,
      "EMAIL_NOT_VERIFIED",
    );
  }

  const actionUrl = `${origin.replace(/\/$/, "")}${REMINDER_PATHS[input.kind]}`;
  const content = buildReminderEmail({
    name: user.name,
    kind: input.kind,
    actionUrl,
    wordCount: input.wordCount,
  });

  await sendMail({
    to: user.email,
    ...content,
  });

  return { sent: true };
}
