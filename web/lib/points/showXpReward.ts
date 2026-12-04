export function showXpReward(amount: number): void {
  if (typeof window === "undefined") {
    return;
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return;
  }
  void import("@/store/xpRewardStore").then(({ useXpRewardStore }) => {
    useXpRewardStore.getState().push(amount);
  });
}
