"use client";

import { create } from "zustand";
import { apiRequest } from "@/lib/apiClient";
import { ENERGY } from "@/lib/gamification/rules";
import { useAuthStore } from "@/store/authStore";

export type GamificationState = {
  xp: number;
  energy: number;
  energyMax: number;
  tokens: number;
  pendingCollects: number;
  collectsToday: number;
  collectCap: number;
  nextCollectInSec: number;
  activities: number;
  activityGoal: number;
  dailyTasks: string[];
  dailyTaskTotal: number;
  doubleXp: boolean;
};

type EnergyStoreState = {
  data: GamificationState | undefined;
  receivedAt: number;
  dialogOpen: boolean;
  busy: boolean;
  setDialogOpen: (open: boolean) => void;
  fetchState: () => Promise<void>;
  fetchEnergy: () => Promise<void>;
  beat: () => Promise<void>;
  collect: () => Promise<void>;
  convert: () => Promise<void>;
  trySpend: (options?: { game?: boolean }) => boolean;
  clear: () => void;
};

let spendChain: Promise<void> = Promise.resolve();
let pendingSpends = 0;

function authToken(): string | null {
  return useAuthStore.getState().accessToken;
}

export const useEnergyStore = create<EnergyStoreState>((set, get) => ({
  data: undefined,
  receivedAt: 0,
  dialogOpen: false,
  busy: false,
  setDialogOpen: (dialogOpen) => set({ dialogOpen }),

  fetchState: async () => {
    const token = authToken();
    if (!token || pendingSpends > 0) return;
    try {
      const data = await apiRequest<GamificationState>("/gamification/state", {
        accessToken: token,
      });
      if (pendingSpends === 0) set({ data, receivedAt: Date.now() });
    } catch {}
  },
  fetchEnergy: () => get().fetchState(),

  beat: async () => {
    const token = authToken();
    if (!token) return;
    try {
      const res = await apiRequest<{ earned: number }>(
        "/gamification/heartbeat",
        {
          method: "POST",
          accessToken: token,
        },
      );
      if (res.earned > 0) await get().fetchState();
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

  trySpend: (options) => {
    if (options?.game) return true;
    const token = authToken();
    if (!token) return true;

    const { data } = get();
    if (data) {
      if (data.energy < ENERGY.PER_ANSWER) {
        set({ dialogOpen: true });
        return false;
      }
      set({ data: { ...data, energy: data.energy - ENERGY.PER_ANSWER } });
    }

    pendingSpends += 1;
    spendChain = spendChain.then(async () => {
      try {
        await apiRequest("/gamification/spend", {
          method: "POST",
          accessToken: token,
        });
      } catch {}
      pendingSpends -= 1;
      if (pendingSpends === 0) await get().fetchState();
    });
    return true;
  },

  clear: () =>
    set({ data: undefined, receivedAt: 0, dialogOpen: false, busy: false }),
}));

export function trySpendEnergy(options?: { game?: boolean }): boolean {
  return useEnergyStore.getState().trySpend(options);
}
