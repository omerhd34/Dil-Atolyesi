"use client";

import { useSyncExternalStore } from "react";

function subscribeNoop(): () => void {
  return () => {};
}

export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}
