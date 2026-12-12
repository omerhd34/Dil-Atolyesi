"use client";

import { useSyncExternalStore } from "react";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import {
  PLACEMENT_LEVEL_EVENT,
  readPlacementLevel,
} from "@/lib/placementStorage";

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener(PLACEMENT_LEVEL_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(PLACEMENT_LEVEL_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function usePlacementLevel(): CefrLevel | null {
  return useSyncExternalStore(subscribe, readPlacementLevel, () => null);
}
