"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { ListeningLevel } from "@/data/listenings/types";
import { useListeningLevelUnlockedCheck } from "@/hooks/useListeningLevelAccess";

type ListeningLevelGateProps = {
  level: ListeningLevel;
  locked: ReactNode;
  children: ReactNode;
};

const subscribe = () => () => {};

export function ListeningLevelGate({
  level,
  locked,
  children,
}: ListeningLevelGateProps) {
  const isUnlocked = useListeningLevelUnlockedCheck();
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
