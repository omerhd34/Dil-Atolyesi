"use client";

import { useMemo } from "react";
import type { GameId } from "@/data/games/catalog";
import { canAccessGame } from "@/lib/gameAccess";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";

export function useCanAccessGame(gameId: GameId): boolean {
  const passedExams = usePassedLevelExams();
  return useMemo(
    () => canAccessGame(gameId, passedExams),
    [gameId, passedExams],
  );
}
