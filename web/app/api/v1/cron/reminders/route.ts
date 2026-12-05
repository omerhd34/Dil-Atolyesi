import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/server/prisma";
import { sendUserReminderEmail } from "@/lib/server/notifications/sendReminderEmail";
import { getLearnMissedDayNotice } from "@/lib/learnMissedDay";
import { formatLocalDateKey } from "@/lib/localDateTime";

const TIME_ZONE = "Europe/Istanbul";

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

  const prisma = getPrisma();
  const nowMs = Date.now();
  const todayKey = formatLocalDateKey(new Date(nowMs), TIME_ZONE);

  const users = await prisma.user.findMany({
    where: {
      emailVerifiedAt: { not: null },
      notifyLearnMissedDay: true,
      notifyEmail: true,
    },
    select: {
      id: true,
      createdAt: true,
      vocabularyLearnLastSelectedAt: true,
      vocabularyLearnLastUnlockedAt: true,
      vocabularyLearnLockedUntil: true,
      learnMissedEmailLastSentAt: true,
    },
  });

  let sent = 0;
  for (const u of users) {
    try {
      if (
        u.learnMissedEmailLastSentAt &&
        formatLocalDateKey(u.learnMissedEmailLastSentAt, TIME_ZONE) === todayKey
      ) {
        continue;
      }

      const lockedUntil =
        u.vocabularyLearnLockedUntil &&
        u.vocabularyLearnLockedUntil.getTime() > nowMs
          ? u.vocabularyLearnLockedUntil.toISOString()
          : null;

      const notice = getLearnMissedDayNotice({
        nowMs,
        lastSelectedAt: u.vocabularyLearnLastSelectedAt?.toISOString() ?? null,
        learnUnlockedAt: u.vocabularyLearnLastUnlockedAt?.toISOString() ?? null,
        lockedUntil,
        accountCreatedAt: u.createdAt.toISOString(),
        timeZone: TIME_ZONE,
      });
      if (!notice) continue;

      await sendUserReminderEmail(
        u.id,
        { kind: "learn_missed_day", notificationId: notice.id },
        origin,
      );
      await prisma.user.update({
        where: { id: u.id },
        data: { learnMissedEmailLastSentAt: new Date(nowMs) },
      });
      sent++;
    } catch (error) {
      console.error("reminder failed", u.id, error);
    }
  }

  return NextResponse.json({ ok: true, sent });
}
