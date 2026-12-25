export const TZ = "Europe/Istanbul";

export const NRG = {
  MAX: 1000,
  COLLECT_AMOUNT: 100,
  COLLECT_INTERVAL_SEC: 10 * 60,
  DAILY_COLLECT_CAP: 100,
  PER_JETON: 1000,
  HEARTBEAT_TICK_SEC: 30,
  PER_ANSWER: 1,
  START: 100,
} as const;

export const NRG_SPEND_KINDS = [
  "answer",
  "game",
  "sprint",
  "wordQuiz",
] as const;

export type NrgSpendKind = (typeof NRG_SPEND_KINDS)[number];
export type NrgEntryKind = Exclude<NrgSpendKind, "answer">;

export const NRG_SPEND_COSTS: Record<NrgSpendKind, number> = {
  answer: NRG.PER_ANSWER,
  game: 15,
  sprint: 20,
  wordQuiz: 5,
};

export const LEVEL_EXAM_MIN_NRG = 100;
export const VOCABULARY_TEST_MAX_REQUIRED_NRG = 100;
export const VOCABULARY_TEST_QUESTIONS_PER_WORD = 4;

export function requiredNrgForQuestions(questionCount: number): number {
  return Math.min(NRG.MAX, Math.max(questionCount, 0) * NRG.PER_ANSWER);
}

export function requiredNrgForLevelExam(questionCount: number): number {
  return Math.max(LEVEL_EXAM_MIN_NRG, requiredNrgForQuestions(questionCount));
}

export function remainingNrgForSlots(
  questionCount: number,
  slots: ReadonlyArray<{ checked: boolean }> | undefined,
): number {
  const checked =
    slots && slots.length === questionCount
      ? slots.filter((slot) => slot.checked).length
      : 0;
  return requiredNrgForQuestions(questionCount - checked);
}

export function requiredNrgForVocabularyTest(wordCount: number): number {
  return Math.min(
    VOCABULARY_TEST_MAX_REQUIRED_NRG,
    requiredNrgForQuestions(wordCount * VOCABULARY_TEST_QUESTIONS_PER_WORD),
  );
}

export function previewNrgCollectAmount(
  nrg: number,
  pendingCollects: number,
): number {
  if (pendingCollects <= 0) return 0;
  return Math.min(NRG.COLLECT_AMOUNT, Math.max(NRG.MAX - nrg, 0));
}

export const HINT_JETON_COST = 1;

export const DAILY_TASKS = ["vocabulary", "grammar", "skills", "game"] as const;
export const DAILY_TASK_BONUS = { xp: 200, jetons: 1 } as const;
export const TOPIC_EXAM_JETONS = 1;
export const LEVEL_EXAM_JETONS = 10;

export type JetonReward = { sourceKey: string; jetons: number };

export function examJetonReward(
  reason: string,
  sourceKey: string,
): JetonReward | null {
  if (reason === "GRAMMAR_TOPIC_EXAM") {
    const topicId = /^grammar:topic-exam:(\d{1,3})(?!\d)/.exec(sourceKey)?.[1];
    return topicId
      ? { sourceKey: `exam:topic:${topicId}`, jetons: TOPIC_EXAM_JETONS }
      : null;
  }
  if (reason === "GRAMMAR_LEVEL_EXAM") {
    const level = /^grammar:(?:level:|level-exam:exam-)([abc][12])/i.exec(
      sourceKey,
    )?.[1];
    return level
      ? {
          sourceKey: `exam:level:${level.toLowerCase()}`,
          jetons: LEVEL_EXAM_JETONS,
        }
      : null;
  }
  return null;
}

export const STREAK_MILESTONE_REWARDS = [
  { days: 7, jetons: 5 },
  { days: 14, jetons: 10 },
  { days: 21, jetons: 12 },
  { days: 42, jetons: 18 },
] as const;

export const STREAK_LEGEND_START_DAYS = 90;
export const STREAK_LEGEND_STEP_DAYS = 30;
export const STREAK_LEGEND_JETONS = 25;

export const STREAK_JETON_HELP_GROUPS = [
  {
    milestones: [STREAK_MILESTONE_REWARDS[0], STREAK_MILESTONE_REWARDS[1]],
  },
  {
    milestones: [STREAK_MILESTONE_REWARDS[2], STREAK_MILESTONE_REWARDS[3]],
  },
] as const;

export function streakJetonReward(days: number): number {
  const fixed = STREAK_MILESTONE_REWARDS.find((m) => m.days === days);
  if (fixed) return fixed.jetons;
  if (
    days >= STREAK_LEGEND_START_DAYS &&
    (days - STREAK_LEGEND_START_DAYS) % STREAK_LEGEND_STEP_DAYS === 0
  ) {
    return STREAK_LEGEND_JETONS;
  }
  return 0;
}

export function reachedStreakRewards(
  currentStreak: number,
): Array<{ days: number; jetons: number }> {
  const rewards: Array<{ days: number; jetons: number }> =
    STREAK_MILESTONE_REWARDS.filter(({ days }) => currentStreak >= days).map(
      ({ days, jetons }) => ({ days, jetons }),
    );

  for (
    let days = STREAK_LEGEND_START_DAYS;
    days <= currentStreak;
    days += STREAK_LEGEND_STEP_DAYS
  ) {
    rewards.push({ days, jetons: STREAK_LEGEND_JETONS });
  }

  return rewards;
}

export function formatStreakJetonAmounts(
  milestones: ReadonlyArray<{ jetons: number }>,
): string {
  return milestones.map((m) => `+${m.jetons}`).join(" / ");
}

export const WEEKLY_TOP_RANK_REWARDS = [
  { rank: 1, jetons: 15 },
  { rank: 2, jetons: 10 },
  { rank: 3, jetons: 5 },
  { rank: 4, jetons: 4 },
] as const;

export const WEEKLY_RANK_MID_MIN = 5;
export const WEEKLY_RANK_MID_MAX = 10;
export const WEEKLY_RANK_PARTICIPANT_JETONS = 2;

export function weeklyRankJetonReward(rank: number): number {
  const top = WEEKLY_TOP_RANK_REWARDS.find((entry) => entry.rank === rank);
  if (top) return top.jetons;
  if (rank >= WEEKLY_RANK_MID_MIN && rank <= WEEKLY_RANK_MID_MAX) {
    return WEEKLY_RANK_PARTICIPANT_JETONS;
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
