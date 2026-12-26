"use client";

import { useCallback, useRef, useState } from "react";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { trySpendNrg, useNrgStore } from "@/store/nrgStore";

type HintPayment = {
  payForHint: (questionKey: string) => boolean;
  deniedKey: string | null;
};

export function useHintPayment(): HintPayment {
  const paidRef = useRef(new Set<string>());
  const [deniedKey, setDeniedKey] = useState<string | null>(null);
  const canAfford = useNrgStore(
    (state) => !state.data || state.data.nrg >= NRG_SPEND_COSTS.hint,
  );

  const payForHint = useCallback((questionKey: string) => {
    if (paidRef.current.has(questionKey)) {
      return true;
    }
    const { data } = useNrgStore.getState();
    if (data && data.nrg < NRG_SPEND_COSTS.hint) {
      setDeniedKey(questionKey);
      return false;
    }
    if (!trySpendNrg("hint")) {
      return false;
    }
    setDeniedKey(null);
    paidRef.current.add(questionKey);
    return true;
  }, []);

  return { payForHint, deniedKey: canAfford ? null : deniedKey };
}
