"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { useRouter } from "@/i18n/navigation";
import { skillLevelPath } from "@/lib/cefrPaths";
import { canAccessCombinedExercise } from "@/lib/topicItemAccess";

type CombinedExerciseAccessGateProps = {
  combinedId: string;
  level: CefrLevel;
  children: ReactNode;
};

export function CombinedExerciseAccessGate({
  combinedId,
  level,
  children,
}: CombinedExerciseAccessGateProps) {
  const router = useRouter();
  const accessVersion = useTopicItemAccessVersion();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const canAccess = canAccessCombinedExercise(combinedId);
    setAllowed(canAccess);
    if (!canAccess) {
      router.replace(skillLevelPath("/grammar", level));
    }
  }, [accessVersion, combinedId, level, router]);

  return allowed ? children : null;
}
