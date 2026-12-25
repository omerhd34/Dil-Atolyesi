import { NextResponse } from "next/server";
import { formatLocalDateKey } from "@/lib/localDateTime";
import {
  formatReminderHour,
  isReminderHour,
  REMINDER_EMAIL_TIME_ZONE,
} from "@/lib/reminderEmailSchedule";
import { getPrisma } from "@/lib/server/prisma";
import {
  collectRemindersForUser,
  REMINDER_USER_SELECT,
} from "@/lib/server/notifications/collectReminders";
import { sendUserReminderEmail } from "@/lib/server/notifications/sendReminderEmail";

export async function GET(request: Request) {
  if (
    request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const origin = process.env.APP_URL;
  if (!origin) {
    return NextResponse.json({ error: "APP_URL missing" }, { status: 500 });
  }

  const hourParam = new URL(request.url).searchParams.get("hour");
  const hour = hourParam ? Number(hourParam) : null;
  if (!isReminderHour(hour)) {
    return NextResponse.json(
      { error: "hour query must be between 0 and 23" },
      { status: 400 },
    );
  }

  const slot = formatReminderHour(hour);
  const prisma = getPrisma();
  const nowMs = Date.now();
  const dateKey = formatLocalDateKey(new Date(nowMs), REMINDER_EMAIL_TIME_ZONE);
  const dispatch = { dateKey, slot };

  const users = await prisma.user.findMany({
    where: {
      emailVerifiedAt: { not: null },
      notifyEmail: true,
      reminderHour: hour,
    },
    select: REMINDER_USER_SELECT,
  });

  let sentEmails = 0;
  let sentReminders = 0;

  for (const user of users) {
    try {
      const items = await collectRemindersForUser(user, hour, nowMs);
      if (items.length === 0) {
        continue;
      }
      const { delivered } = await sendUserReminderEmail(
        user.id,
        items,
        origin,
        dispatch,
      );
      if (delivered) {
        sentEmails++;
        sentReminders += items.length;
      }
    } catch (error) {
      console.error("reminder failed", user.id, error);
    }
  }

  return NextResponse.json({ ok: true, slot, sentEmails, sentReminders });
}
