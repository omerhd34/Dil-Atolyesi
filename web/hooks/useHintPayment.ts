"use client";

import { useCallback, useRef, useState } from "react";
import { HINT_JETON_COST } from "@/lib/gamification/rules";
import { useNrgStore } from "@/store/nrgStore";

type HintPayment = {
  payForHint: (questionKey: string) => boolean;
  deniedKey: string | null;
};

export function useHintPayment(): HintPayment {
  const paidRef = useRef(new Set<string>());
  const [deniedKey, setDeniedKey] = useState<string | null>(null);
  const canAfford = useNrgStore(
    (state) => !state.data || state.data.jetons >= HINT_JETON_COST,
  );

  const payForHint = useCallback((questionKey: string) => {
    if (paidRef.current.has(questionKey)) {
      return true;
    }
    if (!useNrgStore.getState().trySpendHint()) {
      setDeniedKey(questionKey);
      return false;
    }
    setDeniedKey(null);
    paidRef.current.add(questionKey);
    return true;
  }, []);

  return { payForHint, deniedKey: canAfford ? null : deniedKey };
}
