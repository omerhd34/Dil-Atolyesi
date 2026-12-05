export const TZ = "Europe/Istanbul";

export const ENERGY = {
  MAX: 1000,
  COLLECT_AMOUNT: 100,
  COLLECT_INTERVAL_SEC: 15 * 60,
  DAILY_COLLECT_CAP: 50,
  PER_TOKEN: 1000,
  HEARTBEAT_MAX_GAP_SEC: 90,
  PER_ANSWER: 1,
  START: 50,
} as const;

export const DAILY_TASKS = ["vocabulary", "grammar", "skills", "game"] as const;
export const DAILY_TASK_BONUS = { xp: 200, tokens: 1 } as const;
export const ACTIVITY_TYPES = ["quiz", "game", "story"] as const;
export const ACTIVITY_GOAL = 3;

export const STREAK_STEP_AFTER_100 = 50;
export function streakTokenReward(days: number): number {
  if (days === 7 || days === 14) return 5;
  if (days === 30 || days === 50) return 10;
  if (days >= 100 && (days - 100) % STREAK_STEP_AFTER_100 === 0) return 20;
  return 0;
}

export function weeklyRankTokenReward(rank: number): number {
  if (rank === 1) return 15;
  if (rank === 2) return 10;
  if (rank === 3) return 5;
  if (rank >= 4 && rank <= 20) return 2;
  return 0;
}

export function istanbulParts(d: Date) {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const p = Object.fromEntries(
    f.formatToParts(d).map((x) => [x.type, x.value]),
  );
  return {
    dayKey: `${p.year}-${p.month}-${p.day}`,
    minutes: Number(p.hour) * 60 + Number(p.minute),
  };
}

export function weekKeyOf(dayKey: string): string {
  const d = new Date(`${dayKey}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

export function shiftDay(dayKey: string, days: number): string {
  const d = new Date(`${dayKey}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function doubleXpWindows(dayKey: string): Array<[number, number]> {
  let h = 0;
  for (const c of dayKey) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = 8 * 60 + (h % 240);
  const b = 15 * 60 + ((h >>> 8) % 360);
  return [
    [a, a + 30],
    [b, b + 30],
  ];
}

export function xpMultiplier(now = new Date()): 1 | 2 {
  const { dayKey, minutes } = istanbulParts(now);
  return doubleXpWindows(dayKey).some(([s, e]) => minutes >= s && minutes < e)
    ? 2
    : 1;
}
