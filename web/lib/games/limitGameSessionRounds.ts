import type { GamePack } from "@/data/games/types";
import { shuffleRandom } from "@/lib/seededRandom";

export const GAME_SESSION_ROUND_LIMIT = 10;

export function limitGamePackRounds<P extends GamePack>(
  pack: P,
  limit: number = GAME_SESSION_ROUND_LIMIT,
): P {
  if (pack.rounds.length <= limit) {
    return pack;
  }
  const rounds = shuffleRandom(
    pack.rounds as readonly P["rounds"][number][],
  ).slice(0, limit) as P["rounds"];
  return { ...pack, rounds };
}
