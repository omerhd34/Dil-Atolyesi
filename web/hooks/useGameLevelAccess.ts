"use client";

import { useCallback, useEffect, useState } from "react";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import { canAccessGameLevel } from "@/lib/gameAccess";
import { PASSED_LEVEL_EXAMS_CHANGED_EVENT } from "@/lib/levelExamStorage";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";

export function useGameLevelUnlockedCheck(): (level: CefrLevel) => boolean {
  const passedExams = usePassedLevelExams();

  return useCallback(
    (level: CefrLevel) => canAccessGameLevel(level, passedExams),
    [passedExams],
  );
}

export function useCanAccessGameLevel(level: CefrLevel): boolean {
  const passedExams = usePassedLevelExams();
  const [unlocked, setUnlocked] = useState(() =>
    canAccessGameLevel(level, passedExams),
  );

  useEffect(() => {
    function refresh() {
      setUnlocked(canAccessGameLevel(level, passedExams));
    }

    refresh();
    window.addEventListener(PASSED_LEVEL_EXAMS_CHANGED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(PASSED_LEVEL_EXAMS_CHANGED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [level, passedExams]);

  return unlocked;
}
