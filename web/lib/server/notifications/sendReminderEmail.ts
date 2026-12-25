import { getPathname } from "@/i18n/navigation";
import { resolveAppLocale } from "@/lib/i18n/appLocale";
import { AppError } from "@/lib/server/AppError";
import {
  buildReminderEmail,
  sendMail,
  type ReminderEmailItem,
  type ReminderEmailKind,
} from "@/lib/server/mail";
import {
  recordReminderEmailDelivery,
  wasReminderEmailDelivered,
} from "@/lib/server/notifications/reminderEmailDelivery";
import { getPrisma } from "@/lib/server/prisma";
import { runWithLocale } from "@/lib/server/requestLocale";
import { serverT } from "@/lib/server/serverMessages";

const REMINDER_PATHS: Record<ReminderEmailKind, string> = {
  learn_missed_day: "/vocabulary",
  streak_at_risk: "/dashboard",
  study_break: "/dashboard",
  test_ready: "/vocabulary/word-notebook/practice",
};

export type ReminderEmailDispatch = {
  dateKey: string;
  slot: string;
};

export async function sendUserReminderEmail(
  userId: string,
  items: readonly ReminderEmailItem[],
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

  if (await wasReminderEmailDelivered(userId, dispatch.dateKey)) {
    return { sent: true, delivered: false };
  }

  const locale = resolveAppLocale(user.locale);
  const baseUrl = origin.replace(/\/$/, "");
  const content = runWithLocale(locale, () =>
    buildReminderEmail({
      name: user.name,
      items: items.map((item) => ({
        ...item,
        actionUrl: `${baseUrl}${getPathname({
          href: REMINDER_PATHS[item.kind],
          locale,
        })}`,
      })),
    }),
  );

  await sendMail({
    to: user.email,
    ...content,
  });

  await recordReminderEmailDelivery(
    userId,
    items.map((item) => item.kind),
    dispatch.dateKey,
    dispatch.slot,
  );

  return { sent: true, delivered: true };
}
