import { getPathname } from "@/i18n/navigation";
import { resolveAppLocale } from "@/lib/i18n/appLocale";
import { AppError } from "@/lib/server/AppError";
import { buildReminderEmail, sendMail } from "@/lib/server/mail";
import {
  recordReminderEmailDelivery,
  wasReminderEmailDelivered,
} from "@/lib/server/notifications/reminderEmailDelivery";
import { getPrisma } from "@/lib/server/prisma";
import type { ReminderEmailSlotId } from "@/lib/reminderEmailSchedule";
import type { SendNotificationEmailBody } from "@/validators/notifications.schema";
import { runWithLocale } from "@/lib/server/requestLocale";
import { serverT } from "@/lib/server/serverMessages";

const REMINDER_PATHS: Record<SendNotificationEmailBody["kind"], string> = {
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
      locale: true,
      notifyEmail: true,
      notifyLearnMissedDay: true,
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

  const locale = resolveAppLocale(user.locale);
  const actionPath = getPathname({ href: REMINDER_PATHS[input.kind], locale });
  const actionUrl = `${origin.replace(/\/$/, "")}${actionPath}`;
  const content = runWithLocale(locale, () =>
    buildReminderEmail({
      name: user.name,
      kind: input.kind,
      actionUrl,
    }),
  );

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
