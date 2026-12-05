"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, Coins, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { ENERGY } from "@/lib/gamification/rules";
import { formatDurationMmSs } from "@/lib/formatDuration";
import { useAuthStore } from "@/store/authStore";
import { useEnergyStore } from "@/store/energyStore";

const HEARTBEAT_MS = 30_000;
const IDLE_LIMIT_MS = 120_000;

const pillClassName =
  "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-display text-base font-bold tabular-nums shadow-sm outline-none backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-0";

function Bold({ text }: { text: string }) {
  return (
    <>
      {text
        .split("**")
        .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

export function EnergyStatus() {
  const t = useTranslations("Energy");
  const g = useTranslations("gamification");
  const authStatus = useAuthStore((s) => s.status);
  const data = useEnergyStore((s) => s.data);
  const receivedAt = useEnergyStore((s) => s.receivedAt);
  const dialogOpen = useEnergyStore((s) => s.dialogOpen);
  const busy = useEnergyStore((s) => s.busy);
  const setDialogOpen = useEnergyStore((s) => s.setDialogOpen);
  const [now, setNow] = useState(() => Date.now());
  const [helpOpen, setHelpOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const lastInput = useRef(Date.now());

  useEffect(() => {
    const mark = () => {
      lastInput.current = Date.now();
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, mark));
  }, []);

  useEffect(() => {
    if (authStatus !== "authenticated") {
      useEnergyStore.getState().clear();
      return;
    }
    const refresh = () => void useEnergyStore.getState().fetchState();
    refresh();
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastInput.current > IDLE_LIMIT_MS) return;
      void useEnergyStore.getState().beat();
    }, HEARTBEAT_MS);
    return () => {
      window.removeEventListener("focus", refresh);
      window.clearInterval(timer);
    };
  }, [authStatus]);

  useEffect(() => {
    if (!dialogOpen) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [dialogOpen]);

  if (!data) return null;

  const msLeft = Math.max(
    0,
    data.nextCollectInSec * 1000 - Math.max(0, now - receivedAt),
  );
  const canCollect = data.pendingCollects > 0 && data.energy < data.energyMax;
  const canConvert = data.energy >= NRG.PER_TOKEN;

  async function run(action: "collect" | "convert") {
    try {
      await useEnergyStore.getState()[action]();
    } catch (error) {
      toast.add({
        type: "error",
        title: error instanceof Error ? error.message : g("NRG.errorGeneric"),
      });
    }
  }

  const rows: Array<[string, string]> = [
    [g("tokenHelp.daily"), `+1 ${g("tokenHelp.perDay")}`],
    [g("tokenHelp.streakA"), "+5"],
    [g("tokenHelp.streakB"), "+10"],
    [g("tokenHelp.streakC"), "+20"],
    [g("tokenHelp.weeklyTop"), "+15 / +10 / +5"],
    [g("tokenHelp.weeklyRank"), "+2"],
    [g("tokenHelp.energy"), "+1"],
  ];

  return (
    <>
      <button
        type="button"
        className={`${pillClassName} border-sky-500/25 bg-sky-400/12 text-sky-700 hover:bg-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/15`}
        aria-label={t("energyAria", {
          energy: data.energy,
          max: data.energyMax,
        })}
        title={t("energy")}
        onClick={() => setDialogOpen(true)}
      >
        <Zap className="size-4" aria-hidden />
        {data.energy}
      </button>
      <button
        type="button"
        className={`${pillClassName} border-amber-500/25 bg-amber-400/12 text-amber-700 hover:bg-amber-400/20 dark:text-amber-300 dark:hover:bg-amber-400/15`}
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
            <DialogTitle>{g("NRG.title")}</DialogTitle>
            <DialogDescription>{g("NRG.subtitle")}</DialogDescription>
          </DialogHeader>

          <div className="space-y-3 rounded-xl border p-4">
            <div className="flex items-center justify-between font-semibold">
              <span>{g("NRG.label")}</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-sky-600 dark:text-sky-300">
                <Zap className="size-4" aria-hidden />
                {data.energy} / {data.energyMax}
              </span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full bg-brand-950/10 dark:bg-white/10"
              role="progressbar"
              aria-label={g("NRG.label")}
              aria-valuenow={data.energy}
              aria-valuemin={0}
              aria-valuemax={data.energyMax}
            >
              <div
                className="h-full rounded-full bg-sky-500 transition-[width]"
                style={{ width: `${(data.energy / data.energyMax) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-semibold">
              <span>{g("NRG.currentToken")}</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-amber-600 dark:text-amber-300">
                <Coins className="size-4" aria-hidden />
                {data.tokens}
              </span>
            </div>
          </div>

          <div className="space-y-2 rounded-xl border p-4">
            <div className="flex items-center justify-between font-semibold">
              <span>{g("NRG.activity")}</span>
              <span className="tabular-nums">
                {Math.min(data.activities, data.activityGoal)}/
                {data.activityGoal}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {g("NRG.activityHint")}
            </p>
            <div className="flex items-center justify-between border-t pt-2 text-sm text-muted-foreground">
              <span>{g("NRG.dailyCollect")}</span>
              <span className="tabular-nums">
                {data.collectsToday}/{data.collectCap}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="space-y-1 rounded-xl border border-sky-500/30 p-3">
              <div className="flex justify-between">
                <span>{g("NRG.collect")}</span>
                <span className="font-bold tabular-nums text-sky-600 dark:text-sky-300">
                  +{NRG.COLLECT_AMOUNT}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{g("NRG.interval")}</span>
                <span className="font-bold">{g("NRG.intervalValue")}</span>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-xl border border-amber-500/30 p-3">
              <div className="flex justify-between">
                <span>{g("NRG.conversion")}</span>
                <span className="font-bold text-amber-600 dark:text-amber-300">
                  {g("NRG.conversionValue")}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border">
            <button
              type="button"
              className="flex w-full items-center justify-between p-3 font-semibold text-amber-700 dark:text-amber-300"
              aria-expanded={helpOpen}
              onClick={() => setHelpOpen((v) => !v)}
            >
              <span className="inline-flex items-center gap-2">
                <Coins className="size-4" aria-hidden />
                {g("tokenHelp.title")}
              </span>
              <ChevronDown
                className={`size-4 transition-transform ${helpOpen ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>
            {helpOpen ? (
              <div className="space-y-2 border-t p-3 text-sm">
                <ul className="divide-y">
                  {rows.map(([label, value]) => (
                    <li key={label} className="flex justify-between py-1.5">
                      <span>{label}</span>
                      <span className="font-bold text-amber-600 dark:text-amber-300">
                        {value}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground">
                  {g("tokenHelp.note")}{" "}
                  <button
                    type="button"
                    className="font-semibold text-amber-600 underline dark:text-amber-300"
                    onClick={() => setDetailOpen((v) => !v)}
                  >
                    {g("tokenHelp.details")}
                  </button>
                </p>
                {detailOpen ? (
                  <div className="space-y-2 rounded-lg bg-brand-950/5 p-3 dark:bg-white/5">
                    <p className="font-semibold">
                      {g("tokenHelp.detailTitle")}
                    </p>
                    <p>
                      <Bold text={g("tokenHelp.detailIntro")} />
                    </p>
                    <p className="font-semibold">{g("xpHelp.title")}</p>
                    <p>
                      <Bold text={g("xpHelp.body")} />
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              disabled={busy || !canCollect}
              onClick={() => void run("collect")}
            >
              {g("NRG.collectButton")}
              {data.pendingCollects > 0
                ? ` +${data.pendingCollects * NRG.COLLECT_AMOUNT}`
                : ""}
            </Button>
            <Button
              type="button"
              disabled={busy || !canConvert}
              onClick={() => void run("convert")}
            >
              {g("NRG.getToken")}
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            {data.pendingCollects === 0 && data.energy < data.energyMax
              ? `${g("NRG.waitHint")} ${g("NRG.nextCollect", { time: formatDurationMmSs(msLeft) })}`
              : g("NRG.waitHint")}
          </p>
          <Button type="button" onClick={() => setDialogOpen(false)}>
            {g("NRG.close")}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
