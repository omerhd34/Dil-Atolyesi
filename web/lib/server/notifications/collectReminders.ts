import type { Prisma } from "@prisma/client";
import { getLearnMissedDayNoticeAtSlot } from "@/lib/learnMissedDay";
import { REMINDER_EMAIL_TIME_ZONE } from "@/lib/reminderEmailSchedule";
import type { ReminderEmailItem } from "@/lib/server/mail";
import { getVocabularyTestReadiness } from "@/lib/server/vocabulary/testReadiness";
import { getStreakAtRiskNotice } from "@/lib/streakAtRisk";
import { getStudyBreakNotice } from "@/lib/studyBreak";

export const REMINDER_USER_SELECT = {
  id: true,
  createdAt: true,
  notifyLearnMissedDay: true,
  notifyStreakAtRisk: true,
  notifyStudyBreak: true,
  notifyTestReady: true,
  vocabularyLearnLastSelectedAt: true,
  vocabularyLearnLastUnlockedAt: true,
  vocabularyLearnLockedUntil: true,
  streak: { select: { currentStreak: true, lastActivityAt: true } },
} satisfies Prisma.UserSelect;

export type ReminderUser = Prisma.UserGetPayload<{
  select: typeof REMINDER_USER_SELECT;
}>;

export async function collectRemindersForUser(
  user: ReminderUser,
  hour: number,
  nowMs: number,
): Promise<ReminderEmailItem[]> {
  const items: ReminderEmailItem[] = [];
  const lastActivityAt = user.streak?.lastActivityAt?.toISOString() ?? null;
  const accountCreatedAt = user.createdAt.toISOString();

  if (user.notifyStreakAtRisk) {
    const notice = getStreakAtRiskNotice(
      {
        nowMs,
        currentStreak: user.streak?.currentStreak ?? 0,
        lastActivityAt,
      },
      hour,
    );
    if (notice) {
      items.push({ kind: "streak_at_risk", values: { days: notice.days } });
    }
  }

  if (user.notifyStudyBreak) {
    const notice = getStudyBreakNotice(
      { nowMs, lastActivityAt, accountCreatedAt },
      hour,
    );
    if (notice) {
      items.push({ kind: "study_break", values: { days: notice.days } });
    }
  }

  if (user.notifyTestReady) {
    const readiness = await getVocabularyTestReadiness(
      user.id,
      new Date(nowMs),
    );
    if (readiness.ready) {
      items.push({
        kind: "test_ready",
        values: { count: readiness.wordCount },
      });
    }
  }

  if (user.notifyLearnMissedDay) {
    const lockedUntil = user.vocabularyLearnLockedUntil;
    const notice = getLearnMissedDayNoticeAtSlot(
      {
        nowMs,
        lastSelectedAt:
          user.vocabularyLearnLastSelectedAt?.toISOString() ?? null,
        learnUnlockedAt:
          user.vocabularyLearnLastUnlockedAt?.toISOString() ?? null,
        lockedUntil:
          lockedUntil && lockedUntil.getTime() > nowMs
            ? lockedUntil.toISOString()
            : null,
        accountCreatedAt,
        timeZone: REMINDER_EMAIL_TIME_ZONE,
      },
      hour,
      0,
    );
    if (notice) {
      items.push({ kind: "learn_missed_day", values: {} });
    }
  }

  return items;
}
