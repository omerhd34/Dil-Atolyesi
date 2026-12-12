/* eslint-disable react-hooks/refs */
"use client";

import { useEffect, useRef, useState } from "react";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { CEFR_LEVEL_ORDER } from "@/lib/topicAccess";

export function useClientSkillPercents(
  read: (level: CefrLevel) => number,
  deps: readonly unknown[],
  events: readonly string[] = [],
): Partial<Record<CefrLevel, number>> {
  const readRef = useRef(read);
  readRef.current = read;
  const [percents, setPercents] = useState<Partial<Record<CefrLevel, number>>>(
    {},
  );
  const depsKey = JSON.stringify(deps);
  const eventsKey = events.join("|");

  useEffect(() => {
    function refresh() {
      const next: Partial<Record<CefrLevel, number>> = {};
      for (const level of CEFR_LEVEL_ORDER) {
        next[level] = readRef.current(level);
      }
      setPercents(next);
    }

    refresh();
    const names = eventsKey.length > 0 ? eventsKey.split("|") : [];
    for (const name of names) {
      window.addEventListener(name, refresh);
    }
    window.addEventListener("storage", refresh);

    return () => {
      for (const name of names) {
        window.removeEventListener(name, refresh);
      }
      window.removeEventListener("storage", refresh);
    };
  }, [depsKey, eventsKey]);

  return percents;
}
