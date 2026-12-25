"use client";

import { create } from "zustand";
import { apiRequest } from "@/lib/apiClient";
import {
  HINT_JETON_COST,
  NRG,
  NRG_SPEND_COSTS,
  type NrgEntryKind,
} from "@/lib/gamification/rules";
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
  trySpend: () => boolean;
  payEntry: (kind: NrgEntryKind) => Promise<NrgEntryResult>;
  checkRequirement: (required: number) => Promise<NrgEntryResult>;
  ensureNrg: (required: number) => boolean;
  trySpendHint: () => boolean;
  clear: () => void;
};

let spendChain: Promise<void> = Promise.resolve();
let pendingSpends = 0;
let lastBeatAt = 0;

function authToken(): string | null {
  return useAuthStore.getState().accessToken;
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

  trySpend: () => {
    const token = authToken();
    if (!token) return true;

    const { data } = get();
    if (data) {
      if (data.nrg < NRG.PER_ANSWER) {
        set({ dialogOpen: true });
        return false;
      }
      set({ data: { ...data, nrg: data.nrg - NRG.PER_ANSWER } });
    }

    pendingSpends += 1;
    spendChain = spendChain.then(async () => {
      try {
        const result = await apiRequest<{ spent: boolean }>(
          "/gamification/spend",
          {
            method: "POST",
            accessToken: token,
            body: { kind: "answer" },
          },
        );
        if (!result.spent) set({ dialogOpen: true });
      } catch {}
      pendingSpends -= 1;
      if (pendingSpends === 0) await get().fetchState();
    });
    return true;
  },

  payEntry: async (kind) => {
    const token = authToken();
    if (!token) return "ok";

    pendingSpends += 1;
    const payment = spendChain.then(async (): Promise<NrgEntryResult> => {
      try {
        const result = await apiRequest<{ spent: boolean }>(
          "/gamification/spend",
          { method: "POST", accessToken: token, body: { kind } },
        );
        return result.spent ? "ok" : "insufficient";
      } catch {
        return "error";
      } finally {
        pendingSpends -= 1;
      }
    });
    spendChain = payment.then(() => undefined);

    const result = await payment;
    await get().fetchState();
    if (result === "insufficient") {
      set({ dialogOpen: true, requiredNrg: NRG_SPEND_COSTS[kind] });
    }
    return result;
  },

  checkRequirement: async (required) => {
    if (!authToken() || required <= 0) return "ok";
    await spendChain;
    await get().fetchState();
    const { data } = get();
    if (!data) return "error";
    return get().ensureNrg(required) ? "ok" : "insufficient";
  },

  ensureNrg: (required) => {
    const { data } = get();
    if (!authToken() || !data || data.nrg >= required) return true;
    set({ dialogOpen: true, requiredNrg: required });
    return false;
  },

  trySpendHint: () => {
    const token = authToken();
    if (!token) return true;

    const { data } = get();
    if (data) {
      if (data.jetons < HINT_JETON_COST) return false;
      set({ data: { ...data, jetons: data.jetons - HINT_JETON_COST } });
    }

    pendingSpends += 1;
    spendChain = spendChain.then(async () => {
      try {
        await apiRequest("/gamification/hint", {
          method: "POST",
          accessToken: token,
        });
      } catch {}
      pendingSpends -= 1;
      if (pendingSpends === 0) await get().fetchState();
    });
    return true;
  },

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

export function ensureNrg(required: number): boolean {
  return useNrgStore.getState().ensureNrg(required);
}

export function trySpendNrg(): boolean {
  return useNrgStore.getState().trySpend();
}
