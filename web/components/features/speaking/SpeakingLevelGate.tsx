"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { SpeakingLevel } from "@/data/speakings/types";
import { useSpeakingLevelUnlockedCheck } from "@/hooks/useSpeakingLevelAccess";

type SpeakingLevelGateProps = {
  level: SpeakingLevel;
  locked: ReactNode;
  children: ReactNode;
};

const subscribe = () => () => {};

export function SpeakingLevelGate({
  level,
  locked,
  children,
}: SpeakingLevelGateProps) {
  const isUnlocked = useSpeakingLevelUnlockedCheck();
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
