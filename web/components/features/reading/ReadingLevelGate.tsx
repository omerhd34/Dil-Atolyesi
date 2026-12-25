"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { ReadingLevel } from "@/data/readings/types";
import { useReadingLevelUnlockedCheck } from "@/hooks/useReadingLevelAccess";

type ReadingLevelGateProps = {
  level: ReadingLevel;
  locked: ReactNode;
  children: ReactNode;
};

const subscribe = () => () => {};

export function ReadingLevelGate({
  level,
  locked,
  children,
}: ReadingLevelGateProps) {
  const isUnlocked = useReadingLevelUnlockedCheck();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (level === "A1") {
    return children;
  }
  if (!hydrated) {
    return null;
  }
  return isUnlocked(level) ? children : locked;
}
