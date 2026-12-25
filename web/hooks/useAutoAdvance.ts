"use client";

import { useEffect, useEffectEvent, useState } from "react";

const ADVANCE_DELAY_MS = 1000;

type AutoAdvanceOptions = {
  ready: boolean;
  index: number;
  total: number;
  goTo: (nextIndex: number) => void;
};

export function useAutoAdvance({
  ready,
  index,
  total,
  goTo,
}: AutoAdvanceOptions) {
  const advance = useEffectEvent(() => goTo(index + 1));
  const [entry, setEntry] = useState({ index, ready });

  if (entry.index !== index) {
    setEntry({ index, ready });
  }

  const shouldAdvance = ready && !entry.ready && index < total - 1;

  useEffect(() => {
    if (!shouldAdvance) {
      return;
    }
    const timeoutId = window.setTimeout(() => advance(), ADVANCE_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, [shouldAdvance, index]);
}
