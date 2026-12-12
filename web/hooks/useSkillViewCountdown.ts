"use client";

import { useEffect, useState } from "react";
import { minutesToMs } from "@/lib/points/xpAmounts";
import {
  SKILL_VIEW_TIME_CHANGED_EVENT,
  addSkillViewMs,
  getSkillViewRemainingMs,
} from "@/lib/skillViewTimeStorage";

const TICK_MS = 1000;
const MAX_TICK_DELTA_MS = TICK_MS;

function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function useSkillViewCountdown(
  storageKey: string,
  viewMinutes: number,
): string {
  const requiredMs = minutesToMs(viewMinutes);
  const [remainingMs, setRemainingMs] = useState(() =>
    getSkillViewRemainingMs(storageKey, requiredMs),
  );

  useEffect(() => {
    setRemainingMs(getSkillViewRemainingMs(storageKey, requiredMs));
    if (requiredMs <= 0) {
      return;
    }

    let lastTick = Date.now();

    function flush(now: number, maxDeltaMs = MAX_TICK_DELTA_MS) {
      if (document.visibilityState !== "visible") {
        lastTick = now;
        return;
      }
      const delta = Math.min(Math.max(0, now - lastTick), maxDeltaMs);
      lastTick = now;
      if (delta <= 0) {
        return;
      }
      addSkillViewMs(storageKey, delta, requiredMs);
      setRemainingMs(getSkillViewRemainingMs(storageKey, requiredMs));
    }

    const intervalId = window.setInterval(() => {
      flush(Date.now());
    }, TICK_MS);

    function onVisibility() {
      const now = Date.now();
      if (document.visibilityState === "visible") {
        lastTick = now;
        return;
      }
      flush(now, MAX_TICK_DELTA_MS);
    }

    function onProgress() {
      setRemainingMs(getSkillViewRemainingMs(storageKey, requiredMs));
    }

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener(SKILL_VIEW_TIME_CHANGED_EVENT, onProgress);

    return () => {
      flush(Date.now(), MAX_TICK_DELTA_MS);
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(SKILL_VIEW_TIME_CHANGED_EVENT, onProgress);
    };
  }, [requiredMs, storageKey]);

  return formatRemaining(remainingMs);
}
