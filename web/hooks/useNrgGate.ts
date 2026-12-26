"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "@/components/ui/toast";
import type { NrgSpendKind } from "@/lib/gamification/rules";
import { useNrgStore, type NrgEntryResult } from "@/store/nrgStore";

export function useNrgGate() {
  const t = useTranslations("Gamification");
  const busyRef = useRef(false);
  const [busy, setBusy] = useState(false);

  const run = useCallback(
    async (request: () => Promise<NrgEntryResult>): Promise<boolean> => {
      if (busyRef.current) {
        return false;
      }
      busyRef.current = true;
      setBusy(true);
      try {
        const result = await request();
        if (result === "error") {
          toast.add({ type: "error", title: t("nrg.errorGeneric") });
        }
        return result === "ok";
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [t],
  );

  const payEntry = useCallback(
    (kind: NrgSpendKind) => run(() => useNrgStore.getState().payEntry(kind)),
    [run],
  );

  const payUnlock = useCallback(
    (section: string) => run(() => useNrgStore.getState().payUnlock(section)),
    [run],
  );

  return { busy, payEntry, payUnlock };
}
