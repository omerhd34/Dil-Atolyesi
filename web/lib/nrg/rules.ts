export const NRG_MAX = 1000;
export const NRG_PER_ANSWER = 1;
export const NRG_REGEN_INTERVAL_MS = 10 * 60 * 1000;
export const NRG_REGEN_AMOUNT = 100;
export const NRG_REFILL_JETON_COST = 10;
export const DAILY_ANSWER_GOAL = 20;
export const DAILY_ANSWER_GOAL_JETONS = 1;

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

export { reachedStreakRewards } from "@/lib/gamification/rules";
