export function playerLevelFromTotalXp(totalXp: number): number {
  if (totalXp <= 0) return 1;
  return Math.max(1, Math.floor(Math.sqrt(totalXp / 40)) + 1);
}
