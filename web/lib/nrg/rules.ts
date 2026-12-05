export const NRG_MAX = 1000;
export const NRG_PER_ANSWER = 1;
export const NRG_REGEN_INTERVAL_MS = 15 * 60 * 1000;
export const NRG_REGEN_AMOUNT = 100;
export const NRG_REFILL_COIN_COST = 10;
export const DAILY_ANSWER_GOAL = 20;
export const DAILY_ANSWER_GOAL_COINS = 1;

export type NrgState = {
  nrg: number;
  updatedAt: Date;
};

export function regenerateNrg(state: NrgState, now: Date): NrgState {
  const elapsed = Math.max(0, now.getTime() - state.updatedAt.getTime());
  const gained = Math.floor(elapsed / NRG_REGEN_INTERVAL_MS);
  const nrg = Math.min(NRG_MAX, state.nrg + gained);

  if (nrg >= NRG_MAX) {
    return { nrg: NRG_MAX, updatedAt: now };
  }

  return {
    nrg,
    updatedAt: new Date(
      state.updatedAt.getTime() + gained * NRG_REGEN_INTERVAL_MS,
    ),
  };
}

export function msUntilNextNrg(state: NrgState, now: Date): number {
  if (state.nrg >= NRG_MAX) {
    return 0;
  }
  return Math.max(
    0,
    state.updatedAt.getTime() + NRG_REGEN_INTERVAL_MS - now.getTime(),
  );
}

const FIXED_STREAK_REWARDS: ReadonlyArray<readonly [number, number]> = [
  [7, 5],
  [14, 5],
  [30, 10],
  [50, 10],
];

export function reachedStreakRewards(
  currentStreak: number,
): Array<{ days: number; coins: number }> {
  const rewards = FIXED_STREAK_REWARDS.filter(
    ([days]) => currentStreak >= days,
  ).map(([days, coins]) => ({ days, coins }));

  for (let days = 100; days <= currentStreak; days += 50) {
    rewards.push({ days, coins: 20 });
  }

  return rewards;
}
