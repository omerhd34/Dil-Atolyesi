"use client";

import { create } from "zustand";
import { apiRequest } from "@/lib/apiClient";
import { ENERGY_PER_ANSWER } from "@/lib/energy/rules";
import { useAuthStore } from "@/store/authStore";
import type { EnergyPayload, SpendEnergyPayload } from "@/types/api";

type EnergyStoreState = {
  data: EnergyPayload | undefined;
  receivedAt: number;
  dialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
  fetchEnergy: () => Promise<void>;
  trySpend: () => boolean;
  refill: () => Promise<void>;
  clear: () => void;
};

let spendChain: Promise<void> = Promise.resolve();
let pendingSpends = 0;

function authToken(): string | null {
  return useAuthStore.getState().accessToken;
}

export const useEnergyStore = create<EnergyStoreState>((set, get) => {
  const apply = (data: EnergyPayload) => set({ data, receivedAt: Date.now() });

  return {
    data: undefined,
    receivedAt: 0,
    dialogOpen: false,
    setDialogOpen: (dialogOpen) => set({ dialogOpen }),
    fetchEnergy: async () => {
      const token = authToken();
      if (!token || pendingSpends > 0) {
        return;
      }
      try {
        const data = await apiRequest<EnergyPayload>("/energy", {
          accessToken: token,
        });
        if (pendingSpends === 0) {
          apply(data);
        }
      } catch {}
    },
    trySpend: () => {
      const token = authToken();
      if (!token) {
        return true;
      }

      const { data, receivedAt } = get();
      if (data) {
        const refilled =
          data.msUntilNext > 0 && Date.now() - receivedAt >= data.msUntilNext;
        if (data.energy < ENERGY_PER_ANSWER && !refilled) {
          set({ dialogOpen: true });
          return false;
        }
        set({
          data: {
            ...data,
            energy: Math.max(0, data.energy - ENERGY_PER_ANSWER),
          },
        });
      }

      pendingSpends += 1;
      spendChain = spendChain.then(async () => {
        let result: SpendEnergyPayload | undefined;
        try {
          result = await apiRequest<SpendEnergyPayload>("/energy/spend", {
            method: "POST",
            accessToken: token,
          });
        } catch {}
        pendingSpends -= 1;
        if (pendingSpends > 0) {
          return;
        }
        if (result) {
          apply(result);
        } else {
          await get().fetchEnergy();
        }
      });
      return true;
    },
    refill: async () => {
      const token = authToken();
      if (!token) {
        return;
      }
      await spendChain;
      apply(
        await apiRequest<EnergyPayload>("/energy/refill", {
          method: "POST",
          accessToken: token,
        }),
      );
    },

    clear: () => set({ data: undefined, receivedAt: 0, dialogOpen: false }),
  };
});

export function trySpendEnergy(): boolean {
  return useEnergyStore.getState().trySpend();
}
