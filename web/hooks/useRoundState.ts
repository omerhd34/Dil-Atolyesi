"use client";

import { useCallback, useState } from "react";

export function useRoundState<T>(index: number, initial: T) {
  const [byIndex, setByIndex] = useState<Record<number, T>>({});
  const state = byIndex[index] ?? initial;

  const updateState = useCallback(
    (update: (previous: T) => T) => {
      setByIndex((previous) => ({
        ...previous,
        [index]: update(previous[index] ?? initial),
      }));
    },
    [index, initial],
  );

  return [state, updateState] as const;
}
