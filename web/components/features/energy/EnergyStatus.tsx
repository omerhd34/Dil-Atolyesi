"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Coins, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import {
  DAILY_ANSWER_GOAL,
  DAILY_ANSWER_GOAL_TOKENS,
  ENERGY_PER_ANSWER,
  ENERGY_REFILL_TOKEN_COST,
  ENERGY_REGEN_INTERVAL_MS,
} from "@/lib/energy/rules";
import { formatDurationMmSs } from "@/lib/formatDuration";
import { useAuthStore } from "@/store/authStore";
import { useEnergyStore } from "@/store/energyStore";

const pillClassName =
  "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-display text-base font-bold tabular-nums shadow-sm outline-none backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-ring/50";

export function EnergyStatus() {
  const t = useTranslations("Energy");
  const authStatus = useAuthStore((state) => state.status);
  const data = useEnergyStore((state) => state.data);
  const receivedAt = useEnergyStore((state) => state.receivedAt);
  const dialogOpen = useEnergyStore((state) => state.dialogOpen);
  const setDialogOpen = useEnergyStore((state) => state.setDialogOpen);
  const [now, setNow] = useState(() => Date.now());
  const [isRefilling, setIsRefilling] = useState(false);

  useEffect(() => {
    if (authStatus !== "authenticated") {
      useEnergyStore.getState().clear();
      return;
    }
    const refresh = () => void useEnergyStore.getState().fetchEnergy();
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [authStatus]);

  const msLeft = data?.msUntilNext
    ? Math.max(0, data.msUntilNext - Math.max(0, now - receivedAt))
    : 0;

  useEffect(() => {
    if (!data?.msUntilNext) {
      return;
    }
    const timer = window.setInterval(() => {
      setNow(Date.now());
      if (Date.now() - receivedAt >= data.msUntilNext) {
        void useEnergyStore.getState().fetchEnergy();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [data, receivedAt]);

  if (!data) {
    return null;
  }

  const isEmpty = data.energy < ENERGY_PER_ANSWER;
  const isFull = data.energy >= data.maxEnergy;

  async function handleRefill() {
    setIsRefilling(true);
    try {
      await useEnergyStore.getState().refill();
    } catch (error) {
      toast.add({
        type: "error",
        title: error instanceof Error ? error.message : t("refillFailed"),
      });
    } finally {
      setIsRefilling(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={`${pillClassName} border-sky-500/25 bg-sky-400/12 text-sky-700 dark:text-sky-300`}
        aria-label={t("energyAria", {
          energy: data.energy,
          max: data.maxEnergy,
        })}
        title={t("energy")}
        onClick={() => setDialogOpen(true)}
      >
        <Zap className="size-4" aria-hidden />
        {data.energy}
      </button>
      <button
        type="button"
        className={`${pillClassName} border-amber-500/25 bg-amber-400/12 text-amber-700 dark:text-amber-300`}
        aria-label={t("tokenAria", { tokens: data.tokens })}
        title={t("tokens")}
        onClick={() => setDialogOpen(true)}
      >
        <Coins className="size-4" aria-hidden />
        {data.tokens}
      </button>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isEmpty ? t("emptyTitle") : t("title")}</DialogTitle>
            <DialogDescription>
              {t("description", { cost: ENERGY_PER_ANSWER })}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <div className="flex items-center justify-between font-semibold">
              <span>{t("energy")}</span>
              <span className="tabular-nums">
                {data.energy} / {data.maxEnergy}
              </span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full bg-brand-950/10 dark:bg-white/10"
              role="progressbar"
              aria-label={t("energy")}
              aria-valuenow={data.energy}
              aria-valuemin={0}
              aria-valuemax={data.maxEnergy}
            >
              <div
                className="h-full rounded-full bg-sky-500 transition-[width]"
                style={{ width: `${(data.energy / data.maxEnergy) * 100}%` }}
              />
            </div>
            <p className="text-muted-foreground">
              {isFull
                ? t("full")
                : t("nextIn", {
                    time: formatDurationMmSs(msLeft),
                    minutes: ENERGY_REGEN_INTERVAL_MS / 60_000,
                  })}
            </p>
          </div>
          <div className="flex items-center justify-between font-semibold">
            <span>{t("tokens")}</span>
            <span className="tabular-nums">{data.tokens}</span>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            <li>
              {t("earnDaily", {
                goal: DAILY_ANSWER_GOAL,
                tokens: DAILY_ANSWER_GOAL_TOKENS,
                done: Math.min(data.dailyAnswers, DAILY_ANSWER_GOAL),
              })}
            </li>
            <li>{t("earnStreak")}</li>
          </ul>

          <Button
            type="button"
            disabled={
              isRefilling || isFull || data.tokens < ENERGY_REFILL_TOKEN_COST
            }
            onClick={() => void handleRefill()}
          >
            {t("refill", { cost: ENERGY_REFILL_TOKEN_COST })}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
