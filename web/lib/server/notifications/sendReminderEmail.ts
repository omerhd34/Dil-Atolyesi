import { AppError } from "@/lib/server/AppError";
import { buildReminderEmail, sendMail } from "@/lib/server/mail";
import {
  recordReminderEmailDelivery,
  wasReminderEmailDelivered,
} from "@/lib/server/notifications/reminderEmailDelivery";
import { getPrisma } from "@/lib/server/prisma";
import type { ReminderEmailSlotId } from "@/lib/reminderEmailSchedule";
import type { SendNotificationEmailBody } from "@/validators/notifications.schema";
import { serverT } from "@/lib/server/serverMessages";

const REMINDER_PATHS: Record<SendNotificationEmailBody["kind"], string> = {
  quiz_ready: "/vocabulary/word-notebook",
  learn_missed_day: "/vocabulary",
};

export type ReminderEmailDispatch = {
  dateKey: string;
  slot: ReminderEmailSlotId;
};

export async function sendUserReminderEmail(
  userId: string,
  input: SendNotificationEmailBody,
  origin: string,
  dispatch: ReminderEmailDispatch,
): Promise<{ sent: true; delivered: boolean }> {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      email: true,
      name: true,
      emailVerifiedAt: true,
      notifyEmail: true,
      notifyLearnMissedDay: true,
      notifyQuizReady: true,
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

  if (!user.notifyEmail) {
    throw new AppError(
      serverT("notifications.emailDisabled"),
      403,
      "EMAIL_DISABLED",
    );
  }

  if (input.kind === "learn_missed_day" && !user.notifyLearnMissedDay) {
    throw new AppError(
      serverT("notifications.emailDisabled"),
      403,
      "EMAIL_DISABLED",
    );
  }

  if (input.kind === "quiz_ready" && !user.notifyQuizReady) {
    throw new AppError(
      serverT("notifications.emailDisabled"),
      403,
      "EMAIL_DISABLED",
    );
  }

  if (
    await wasReminderEmailDelivered(
      userId,
      input.kind,
      dispatch.dateKey,
      dispatch.slot,
    )
  ) {
    return { sent: true, delivered: false };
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

  await recordReminderEmailDelivery(
    userId,
    input.kind,
    dispatch.dateKey,
    dispatch.slot,
  );

  return { sent: true, delivered: true };
}
