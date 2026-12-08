export function rankingTitleKey(level: number): string {
  if (level >= 40) return "titleLegend";
  if (level >= 30) return "titleArchitect";
  if (level >= 22) return "titleMaster";
  if (level >= 14) return "titleCollector";
  if (level >= 8) return "titleStreakHero";
  return "titleRookie";
}
