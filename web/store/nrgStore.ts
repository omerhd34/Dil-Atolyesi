"use client";

import { create } from "zustand";
import { apiRequest } from "@/lib/apiClient";
import { NRG_SPEND_COSTS, type NrgSpendKind } from "@/lib/gamification/rules";
import { sectionUnlockSpendKind } from "@/lib/sectionEntry/scopes";
import { useAuthStore } from "@/store/authStore";

export type GamificationState = {
  xp: number;
  nrg: number;
  nrgMax: number;
  jetons: number;
  jetonsEarned: number;
  pendingCollects: number;
  collectsToday: number;
  collectCap: number;
  nextCollectInSec: number;
  dailyTasks: string[];
  dailyTaskTotal: number;
  doubleXp: boolean;
};

export type NrgEntryResult = "ok" | "insufficient" | "error";

type NrgStoreState = {
  data: GamificationState | undefined;
  receivedAt: number;
  beatAt: number;
  dialogOpen: boolean;
  requiredNrg: number | null;
  busy: boolean;
  setDialogOpen: (open: boolean) => void;
  fetchState: () => Promise<void>;
  fetchNrg: () => Promise<void>;
  beat: () => Promise<void>;
  collect: () => Promise<void>;
  convert: () => Promise<void>;
  trySpend: (kind: NrgSpendKind) => boolean;
  payEntry: (kind: NrgSpendKind) => Promise<NrgEntryResult>;
  payUnlock: (section: string) => Promise<NrgEntryResult>;
  clear: () => void;
};

let spendChain: Promise<void> = Promise.resolve();
let pendingSpends = 0;
let lastBeatAt = 0;

function authToken(): string | null {
  return useAuthStore.getState().accessToken;
}

async function pay(
  path: string,
  body: Record<string, string>,
  kind: NrgSpendKind,
): Promise<NrgEntryResult> {
  pendingSpends += 1;
  const payment = spendChain.then(async (): Promise<NrgEntryResult> => {
    try {
      const result = await apiRequest<{ spent: boolean }>(path, {
        method: "POST",
        accessToken: authToken(),
        body,
      });
      return result.spent ? "ok" : "insufficient";
    } catch {
      return "error";
    } finally {
      pendingSpends -= 1;
    }
  });
  spendChain = payment.then(() => undefined);

  const result = await payment;
  await useNrgStore.getState().fetchState();
  if (result === "insufficient") {
    useNrgStore.setState({
      dialogOpen: true,
      requiredNrg: NRG_SPEND_COSTS[kind],
    });
  }
  return result;
}

export const useNrgStore = create<NrgStoreState>((set, get) => ({
  data: undefined,
  receivedAt: 0,
  beatAt: 0,
  dialogOpen: false,
  requiredNrg: null,
  busy: false,
  setDialogOpen: (dialogOpen) => set({ dialogOpen, requiredNrg: null }),

  fetchState: async () => {
    const token = authToken();
    if (!token || pendingSpends > 0) return;
    if (lastBeatAt === 0) lastBeatAt = Date.now();
    try {
      const data = await apiRequest<GamificationState>("/gamification/state", {
        accessToken: token,
      });
      if (pendingSpends === 0) {
        set({ data, receivedAt: Date.now(), beatAt: lastBeatAt });
      }
    } catch {}
  },
  fetchNrg: () => get().fetchState(),

  beat: async () => {
    const token = authToken();
    if (!token) return;
    if (
      typeof document !== "undefined" &&
      document.visibilityState !== "visible"
    ) {
      return;
    }
    const startedAt = Date.now();
    try {
      await apiRequest<{ earned: number }>("/gamification/heartbeat", {
        method: "POST",
        accessToken: token,
      });
      lastBeatAt = startedAt;
      await get().fetchState();
    } catch {}
  },

  collect: async () => {
    const token = authToken();
    if (!token) return;
    set({ busy: true });
    try {
      await spendChain;
      await apiRequest("/gamification/collect", {
        method: "POST",
        accessToken: token,
      });
      await get().fetchState();
    } finally {
      set({ busy: false });
    }
  },

  convert: async () => {
    const token = authToken();
    if (!token) return;
    set({ busy: true });
    try {
      await spendChain;
      await apiRequest("/gamification/convert", {
        method: "POST",
        accessToken: token,
      });
      await get().fetchState();
    } finally {
      set({ busy: false });
    }
  },

  trySpend: (kind) => {
    const token = authToken();
    if (!token) return true;

    const cost = NRG_SPEND_COSTS[kind];
    const { data } = get();
    if (data) {
      if (data.nrg < cost) {
        set({ dialogOpen: true, requiredNrg: cost });
        return false;
      }
      set({ data: { ...data, nrg: data.nrg - cost } });
    }

    pendingSpends += 1;
    spendChain = spendChain.then(async () => {
      try {
        const result = await apiRequest<{ spent: boolean }>(
          "/gamification/spend",
          {
            method: "POST",
            accessToken: token,
            body: { kind },
          },
        );
        if (!result.spent) set({ dialogOpen: true, requiredNrg: cost });
      } catch {}
      pendingSpends -= 1;
      if (pendingSpends === 0) await get().fetchState();
    });
    return true;
  },

  payEntry: async (kind) =>
    authToken() ? pay("/gamification/spend", { kind }, kind) : "ok",

  payUnlock: async (section) =>
    authToken()
      ? pay(
          "/gamification/unlocks",
          { section },
          sectionUnlockSpendKind(section),
        )
      : "error",

  clear: () => {
    lastBeatAt = 0;
    set({
      data: undefined,
      receivedAt: 0,
      beatAt: 0,
      dialogOpen: false,
      requiredNrg: null,
      busy: false,
    });
  },
}));

export function trySpendNrg(kind: NrgSpendKind): boolean {
  return useNrgStore.getState().trySpend(kind);
}
