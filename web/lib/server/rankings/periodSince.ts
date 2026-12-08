import "server-only";

import { istanbulParts } from "@/lib/gamification/rules";
import type { RankingPeriodId } from "@/lib/rankings/constants";
import { getStartOfDayInTimeZone } from "@/lib/server/date";
import {
  getStartOfDayForPoints,
  getStartOfMonthInTimeZone,
  getStartOfWeekInTimeZone,
} from "@/lib/server/points/periods";

function calendarMonthWindowStartDayKey(
  dayKey: string,
  monthCount: number,
): string {
  const [yearStr, monthStr] = dayKey.split("-");
  let year = Number(yearStr);
  let month = Number(monthStr);
  month -= monthCount - 1;
  while (month < 1) {
    month += 12;
    year -= 1;
  }
  return `${year}-${String(month).padStart(2, "0")}-01`;
}

function monthWindowStartFromDayKey(dayKey: string, monthCount: number): Date {
  const startKey = calendarMonthWindowStartDayKey(dayKey, monthCount);
  const [yearStr, monthStr, dayStr] = startKey.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  return getStartOfDayInTimeZone(
    new Date(Date.UTC(year, month - 1, day, 12, 0, 0)),
  );
}

export function periodPointsSince(period: RankingPeriodId): Date | undefined {
  const now = new Date();
  if (period === "today") {
    return getStartOfDayForPoints(now);
  }
  if (period === "week") {
    return getStartOfWeekInTimeZone(now);
  }
  if (period === "month") {
    return getStartOfMonthInTimeZone(now);
  }
  if (period === "threeMonths") {
    return monthWindowStartFromDayKey(istanbulParts(now).dayKey, 3);
  }
  if (period === "sixMonths") {
    return monthWindowStartFromDayKey(istanbulParts(now).dayKey, 6);
  }
  if (period === "year") {
    return monthWindowStartFromDayKey(istanbulParts(now).dayKey, 12);
  }
  return undefined;
}
