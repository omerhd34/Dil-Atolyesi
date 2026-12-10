import type { GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import {
  canAccessLevel,
  CEFR_LEVEL_ORDER,
  getRequiredLevelToUnlock,
  isLevelExamPassed,
} from "@/lib/topicAccess";
import { UNLOCK_ALL_CONTENT } from "@/lib/contentLocks";

export const GAME_LEVEL_ORDER = CEFR_LEVEL_ORDER;

const GAMES_UNLOCK_AFTER_A1 = new Set<GameId>([
  "tense-finder",
  "tense-changer",
]);

export function getRequiredCompletedLevelForGame(
  gameId: GameId,
): CefrLevel | null {
  if (UNLOCK_ALL_CONTENT) {
    return null;
  }
  if (GAMES_UNLOCK_AFTER_A1.has(gameId)) {
    return "A1";
  }
  return null;
}

export function canAccessGame(
  gameId: GameId,
  passedExams: readonly CefrLevel[] = [],
): boolean {
  if (UNLOCK_ALL_CONTENT) {
    return true;
  }
  const required = getRequiredCompletedLevelForGame(gameId);
  if (!required) {
    return true;
  }
  return isLevelExamPassed(required, passedExams);
}

export function canAccessGameLevel(
  level: CefrLevel,
  passedExams: readonly CefrLevel[] = [],
): boolean {
  return canAccessLevel(level, passedExams);
}

export function getRequiredGameLevelToUnlock(
  level: CefrLevel,
): CefrLevel | null {
  return getRequiredLevelToUnlock(level);
}
