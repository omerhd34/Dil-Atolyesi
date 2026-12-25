const FALLBACK_TIME_ZONE = "Europe/Istanbul";

export function resolveLocalTimeZone(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return zone || FALLBACK_TIME_ZONE;
  } catch {
    return FALLBACK_TIME_ZONE;
  }
}

type ZonedParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

function readZonedParts(date: Date, timeZone: string): ZonedParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? "0");

  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
  };
}

export function formatLocalDateKey(
  date: Date,
  timeZone: string = resolveLocalTimeZone(),
): string {
  const { year, month, day } = readZonedParts(date, timeZone);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getStartOfLocalDayMs(
  ms: number,
  timeZone: string = resolveLocalTimeZone(),
): number {
  const date = new Date(ms);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "0";

  const asUtc = Date.UTC(
    Number(get("year")),
    Number(get("month")) - 1,
    Number(get("day")),
    Number(get("hour")),
    Number(get("minute")),
    Number(get("second")),
  );

  const offsetMs = asUtc - Math.floor(date.getTime() / 1000) * 1000;
  const localMidnightAsUtc = Date.UTC(
    Number(get("year")),
    Number(get("month")) - 1,
    Number(get("day")),
    0,
    0,
    0,
  );

  return localMidnightAsUtc - offsetMs;
}

export function getLocalTimeSlotMs(
  nowMs: number,
  hour: number,
  minute: number,
  timeZone: string = resolveLocalTimeZone(),
): number | null {
  const dateKey = formatLocalDateKey(new Date(nowMs), timeZone);
  const dayStartMs = getStartOfLocalDayMs(nowMs, timeZone);
  let candidate = dayStartMs + (hour * 60 + minute) * 60 * 1000;

  for (let attempt = 0; attempt < 6; attempt++) {
    const local = readZonedParts(new Date(candidate), timeZone);
    const localKey = `${local.year}-${String(local.month).padStart(2, "0")}-${String(local.day).padStart(2, "0")}`;

    if (
      localKey === dateKey &&
      local.hour === hour &&
      local.minute === minute
    ) {
      return nowMs >= candidate ? candidate : null;
    }

    const targetMinutes = hour * 60 + minute;
    const actualMinutes = local.hour * 60 + local.minute;
    candidate += (targetMinutes - actualMinutes) * 60 * 1000;
  }

  return nowMs >= candidate ? candidate : null;
}
