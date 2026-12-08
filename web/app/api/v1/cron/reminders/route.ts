import { NextResponse } from "next/server";
import { getLearnMissedDayNoticeAtSlot } from "@/lib/learnMissedDay";
import { formatLocalDateKey } from "@/lib/localDateTime";
import {
  getReminderEmailSlot,
  isReminderEmailSlotId,
  REMINDER_EMAIL_TIME_ZONE,
} from "@/lib/reminderEmailSchedule";
import { getPrisma } from "@/lib/server/prisma";
import { sendUserReminderEmail } from "@/lib/server/notifications/sendReminderEmail";
import { getVocabularyQuizForUser } from "@/lib/server/vocabulary/quizService";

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

  const slotParam = new URL(request.url).searchParams.get("slot");
  if (!slotParam || !isReminderEmailSlotId(slotParam)) {
    return NextResponse.json(
      { error: "slot query must be morning or evening" },
      { status: 400 },
    );
  }

  const slot = getReminderEmailSlot(slotParam);
  const prisma = getPrisma();
  const nowMs = Date.now();
  const dateKey = formatLocalDateKey(new Date(nowMs), REMINDER_EMAIL_TIME_ZONE);
  const dispatch = { dateKey, slot: slot.id };

  const users = await prisma.user.findMany({
    where: {
      emailVerifiedAt: { not: null },
      notifyEmail: true,
    },
    select: {
      id: true,
      createdAt: true,
      notifyLearnMissedDay: true,
      notifyQuizReady: true,
      vocabularyLearnLastSelectedAt: true,
      vocabularyLearnLastUnlockedAt: true,
      vocabularyLearnLockedUntil: true,
    },
  });

  let sentLearnMissed = 0;
  let sentQuizReady = 0;

  for (const u of users) {
    try {
      if (u.notifyLearnMissedDay) {
        const lockedUntil =
          u.vocabularyLearnLockedUntil &&
          u.vocabularyLearnLockedUntil.getTime() > nowMs
            ? u.vocabularyLearnLockedUntil.toISOString()
            : null;

        const notice = getLearnMissedDayNoticeAtSlot(
          {
            nowMs,
            lastSelectedAt:
              u.vocabularyLearnLastSelectedAt?.toISOString() ?? null,
            learnUnlockedAt:
              u.vocabularyLearnLastUnlockedAt?.toISOString() ?? null,
            lockedUntil,
            accountCreatedAt: u.createdAt.toISOString(),
            timeZone: REMINDER_EMAIL_TIME_ZONE,
          },
          slot.hour,
          slot.minute,
          slot.id,
        );

        if (notice) {
          const result = await sendUserReminderEmail(
            u.id,
            {
              kind: "learn_missed_day",
              notificationId: notice.id,
            },
            origin,
            dispatch,
          );
          if (result.delivered) {
            sentLearnMissed++;
          }
        }
      }

      if (u.notifyQuizReady) {
        const quiz = await getVocabularyQuizForUser(u.id);
        if (quiz.dueCount > 0) {
          const result = await sendUserReminderEmail(
            u.id,
            {
              kind: "quiz_ready",
              notificationId: `quiz-ready-${dateKey}-${slot.id}`,
              wordCount: quiz.dueCount,
            },
            origin,
            dispatch,
          );
          if (result.delivered) {
            sentQuizReady++;
          }
        }
      }
    } catch (error) {
      console.error("reminder failed", u.id, error);
    }
  }

  return NextResponse.json({
    ok: true,
    slot: slot.id,
    sentLearnMissed,
    sentQuizReady,
  });
}
