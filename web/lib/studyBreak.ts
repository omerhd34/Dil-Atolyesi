import {
  formatLocalDateKey,
  getLocalTimeSlotMs,
  getStartOfLocalDayMs,
} from "@/lib/localDateTime";
import { REMINDER_EMAIL_TIME_ZONE } from "@/lib/reminderEmailSchedule";

const DAY_MS = 24 * 60 * 60 * 1000;

export const STUDY_BREAK_REMINDER_DAYS: readonly number[] = [3, 7, 14];

export type StudyBreakInput = {
  nowMs: number;
  lastActivityAt: string | null;
  accountCreatedAt: string;
};

export type StudyBreakNotice = {
  id: string;
  days: number;
  notifyAtMs: number;
};

export function getStudyBreakNotice(
  input: StudyBreakInput,
  hour: number,
): StudyBreakNotice | null {
  const anchorMs = Date.parse(input.lastActivityAt ?? input.accountCreatedAt);
  if (Number.isNaN(anchorMs)) {
    return null;
  }

  const days = Math.round(
    (getStartOfLocalDayMs(input.nowMs, REMINDER_EMAIL_TIME_ZONE) -
      getStartOfLocalDayMs(anchorMs, REMINDER_EMAIL_TIME_ZONE)) /
      DAY_MS,
  );
  if (!STUDY_BREAK_REMINDER_DAYS.includes(days)) {
    return null;
  }

  const notifyAtMs = getLocalTimeSlotMs(
    input.nowMs,
    hour,
    0,
    REMINDER_EMAIL_TIME_ZONE,
  );
  if (notifyAtMs == null) {
    return null;
  }

  const dateKey = formatLocalDateKey(
    new Date(notifyAtMs),
    REMINDER_EMAIL_TIME_ZONE,
  );
  return { id: `study-break-${dateKey}`, days, notifyAtMs };
}
