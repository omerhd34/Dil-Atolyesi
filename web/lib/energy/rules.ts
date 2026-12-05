export const ENERGY_MAX = 1000;
export const ENERGY_PER_ANSWER = 1;
export const ENERGY_REGEN_INTERVAL_MS = 15 * 60 * 1000;
export const ENERGY_REGEN_AMOUNT = 100;
export const ENERGY_REFILL_TOKEN_COST = 10;
export const DAILY_ANSWER_GOAL = 20;
export const DAILY_ANSWER_GOAL_TOKENS = 1;

export type EnergyState = {
  energy: number;
  updatedAt: Date;
};

export function regenerateEnergy(state: EnergyState, now: Date): EnergyState {
  const elapsed = Math.max(0, now.getTime() - state.updatedAt.getTime());
  const gained = Math.floor(elapsed / ENERGY_REGEN_INTERVAL_MS);
  const energy = Math.min(ENERGY_MAX, state.energy + gained);

  if (energy >= ENERGY_MAX) {
    return { energy: ENERGY_MAX, updatedAt: now };
  }

  return {
    energy,
    updatedAt: new Date(
      state.updatedAt.getTime() + gained * ENERGY_REGEN_INTERVAL_MS,
    ),
  };
}

export function msUntilNextEnergy(state: EnergyState, now: Date): number {
  if (state.energy >= ENERGY_MAX) {
    return 0;
  }
  return Math.max(
    0,
    state.updatedAt.getTime() + ENERGY_REGEN_INTERVAL_MS - now.getTime(),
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
): Array<{ days: number; tokens: number }> {
  const rewards = FIXED_STREAK_REWARDS.filter(
    ([days]) => currentStreak >= days,
  ).map(([days, tokens]) => ({ days, tokens }));

  for (let days = 100; days <= currentStreak; days += 50) {
    rewards.push({ days, tokens: 20 });
  }

  return rewards;
}
