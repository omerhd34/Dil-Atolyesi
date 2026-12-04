"use client";

import { create } from "zustand";

type XpRewardToast = {
  id: string;
  amount: number;
};

type XpRewardState = {
  active: XpRewardToast | null;
  queue: number[];
  push: (amount: number) => void;
  dismiss: (id: string) => void;
};

export const useXpRewardStore = create<XpRewardState>((set, get) => ({
  active: null,
  queue: [],

  push(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      return;
    }

    const { active, queue } = get();
    if (!active) {
      set({
        active: { id: crypto.randomUUID(), amount },
      });
      return;
    }

    set({ queue: [...queue, amount] });
  },

  dismiss(id) {
    const { active, queue } = get();
    if (!active || active.id !== id) {
      return;
    }

    if (queue.length === 0) {
      set({ active: null, queue: [] });
      return;
    }

    const [next, ...rest] = queue;
    set({
      active: { id: crypto.randomUUID(), amount: next },
      queue: rest,
    });
  },
}));
