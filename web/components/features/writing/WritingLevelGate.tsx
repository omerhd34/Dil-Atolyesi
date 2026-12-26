"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { WritingLevel } from "@/data/writings/types";
import { useWritingLevelUnlockedCheck } from "@/hooks/useWritingLevelAccess";

type WritingLevelGateProps = {
  level: WritingLevel;
  locked: ReactNode;
  children: ReactNode;
};

const subscribe = () => () => {};

export function WritingLevelGate({
  level,
  locked,
  children,
}: WritingLevelGateProps) {
  const isUnlocked = useWritingLevelUnlockedCheck();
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
