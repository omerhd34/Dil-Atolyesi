import {
  formatLocalDateKey,
  getLocalTimeSlotMs,
  getStartOfLocalDayMs,
} from "@/lib/localDateTime";
import { REMINDER_EMAIL_TIME_ZONE } from "@/lib/reminderEmailSchedule";

export type StreakAtRiskInput = {
  nowMs: number;
  currentStreak: number;
  lastActivityAt: string | null;
};

export type StreakAtRiskNotice = {
  id: string;
  days: number;
  notifyAtMs: number;
};

function getPreviousStreakDayRange(nowMs: number): {
  start: Date;
  end: Date;
} {
  const todayStartMs = getStartOfLocalDayMs(nowMs, REMINDER_EMAIL_TIME_ZONE);
  return {
    start: new Date(
      getStartOfLocalDayMs(todayStartMs - 1, REMINDER_EMAIL_TIME_ZONE),
    ),
    end: new Date(todayStartMs),
  };
}

export function getStreakAtRiskNotice(
  input: StreakAtRiskInput,
  hour: number,
): StreakAtRiskNotice | null {
  if (input.currentStreak <= 0 || !input.lastActivityAt) {
    return null;
  }

  const lastActivityMs = Date.parse(input.lastActivityAt);
  const { start, end } = getPreviousStreakDayRange(input.nowMs);
  if (
    Number.isNaN(lastActivityMs) ||
    lastActivityMs < start.getTime() ||
    lastActivityMs >= end.getTime()
  ) {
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
  return {
    id: `streak-at-risk-${dateKey}`,
    days: input.currentStreak,
    notifyAtMs,
  };
}
