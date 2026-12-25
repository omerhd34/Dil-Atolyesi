import type { GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import { awardPointsActivityAsync } from "@/lib/points/award";

export const GAME_WIN_MIN_RATIO = 0.7;

export function isGameWin(correct: number, total: number): boolean {
  return total > 0 && correct / total >= GAME_WIN_MIN_RATIO;
}

export async function awardGameSession(
  gameId: GameId,
  level: CefrLevel,
  correct: number,
  total: number,
): Promise<void> {
  await awardPointsActivityAsync(
    "GAME_COMPLETE",
    `game:complete:${gameId}:${level.toLowerCase()}`,
  );
  if (!isGameWin(correct, total)) {
    return;
  }
  await awardPointsActivityAsync(
    "GAME_COMPLETE",
    `game:mastery:${gameId}:${level.toLowerCase()}`,
  );
  const result = await awardPointsActivityAsync(
    "GAME_WIN",
    `game:win:${gameId}:${crypto.randomUUID()}`,
    undefined,
    undefined,
    { refreshAchievements: true },
  );
  if (result?.awarded) {
    const { usePointsStore } = await import("@/store/pointsStore");
    void usePointsStore.getState().fetchPoints({ force: true });
  }
}
