export const TZ = "Europe/Istanbul";

export const NRG = {
  MAX: 1000,
  COLLECT_AMOUNT: 100,
  COLLECT_INTERVAL_SEC: 10 * 60,
  DAILY_COLLECT_CAP: 100,
  PER_COIN: 1000,
  HEARTBEAT_TICK_SEC: 30,
  PER_ANSWER: 1,
  START: 50,
} as const;

export function previewNrgCollectAmount(
  nrg: number,
  pendingCollects: number,
): number {
  let room = Math.max(NRG.MAX - nrg, 0);
  let pending = pendingCollects;
  let total = 0;
  while (pending > 0 && room > 0) {
    const chunk = Math.min(NRG.COLLECT_AMOUNT, room);
    total += chunk;
    room -= chunk;
    pending -= 1;
  }
  return total;
}

export const DAILY_TASKS = ["vocabulary", "grammar", "skills", "game"] as const;
export const DAILY_TASK_BONUS = { xp: 200 } as const;
export const ACTIVITY_TYPES = ["quiz", "game", "story"] as const;
export const ACTIVITY_GOAL = 3;

export const STREAK_MILESTONE_REWARDS = [
  { days: 7, coins: 5 },
  { days: 14, coins: 10 },
  { days: 21, coins: 12 },
  { days: 42, coins: 18 },
] as const;

export const STREAK_LEGEND_START_DAYS = 90;
export const STREAK_LEGEND_STEP_DAYS = 30;
export const STREAK_LEGEND_COINS = 25;

export const STREAK_COIN_HELP_GROUPS = [
  {
    milestones: [STREAK_MILESTONE_REWARDS[0], STREAK_MILESTONE_REWARDS[1]],
  },
  {
    milestones: [STREAK_MILESTONE_REWARDS[2], STREAK_MILESTONE_REWARDS[3]],
  },
] as const;

export function streakCoinReward(days: number): number {
  const fixed = STREAK_MILESTONE_REWARDS.find((m) => m.days === days);
  if (fixed) return fixed.coins;
  if (
    days >= STREAK_LEGEND_START_DAYS &&
    (days - STREAK_LEGEND_START_DAYS) % STREAK_LEGEND_STEP_DAYS === 0
  ) {
    return STREAK_LEGEND_COINS;
  }
  return 0;
}

export function reachedStreakRewards(
  currentStreak: number,
): Array<{ days: number; coins: number }> {
  const rewards: Array<{ days: number; coins: number }> =
    STREAK_MILESTONE_REWARDS.filter(({ days }) => currentStreak >= days).map(
      ({ days, coins }) => ({ days, coins }),
    );

  for (
    let days = STREAK_LEGEND_START_DAYS;
    days <= currentStreak;
    days += STREAK_LEGEND_STEP_DAYS
  ) {
    rewards.push({ days, coins: STREAK_LEGEND_COINS });
  }

  return rewards;
}

export function formatStreakCoinAmounts(
  milestones: ReadonlyArray<{ coins: number }>,
): string {
  return milestones.map((m) => `+${m.coins}`).join(" / ");
}

export const WEEKLY_TOP_RANK_REWARDS = [
  { rank: 1, coins: 15 },
  { rank: 2, coins: 10 },
  { rank: 3, coins: 5 },
  { rank: 4, coins: 4 },
] as const;

export const WEEKLY_RANK_MID_MIN = 5;
export const WEEKLY_RANK_MID_MAX = 10;
export const WEEKLY_RANK_PARTICIPANT_COINS = 2;

export function weeklyRankCoinReward(rank: number): number {
  const top = WEEKLY_TOP_RANK_REWARDS.find((entry) => entry.rank === rank);
  if (top) return top.coins;
  if (rank >= WEEKLY_RANK_MID_MIN && rank <= WEEKLY_RANK_MID_MAX) {
    return WEEKLY_RANK_PARTICIPANT_COINS;
  }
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
