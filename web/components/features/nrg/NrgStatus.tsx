"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { toast } from "@/components/ui/toast";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { showBrowserNotification } from "@/lib/browserNotification";
import { istanbulParts, NRG } from "@/lib/gamification/rules";
import {
  dismissNotificationsOfType,
  ensureNotification,
} from "@/lib/notificationsStorage";
import { useAuthStore } from "@/store/authStore";
import { useNrgStore } from "@/store/nrgStore";
import { NrgPills } from "@/components/features/nrg/NrgPills";
import { NrgSystemDialog } from "@/components/features/nrg/NrgSystemDialog";

const HEARTBEAT_MS = NRG.HEARTBEAT_TICK_SEC * 1000;
const IDLE_LIMIT_MS = 120_000;

export function NrgStatus() {
  const g = useTranslations("Gamification");
  const authStatus = useAuthStore((s) => s.status);
  const userId = useAuthStore((s) => s.user?.id);
  const data = useNrgStore((s) => s.data);
  const dialogOpen = useNrgStore((s) => s.dialogOpen);
  const requiredNrg = useNrgStore((s) => s.requiredNrg);
  const busy = useNrgStore((s) => s.busy);
  const setDialogOpen = useNrgStore((s) => s.setDialogOpen);
  const lastInput = useRef(Date.now());
  const lastJetonsEarned = useRef<number | undefined>(undefined);
  const jetonsEarned = data?.jetonsEarned;
  const collectsToday = data?.collectsToday;
  const canCollect =
    data !== undefined && data.pendingCollects > 0 && data.nrg < data.nrgMax;

  useEffect(() => {
    if (!userId || collectsToday === undefined) {
      return;
    }
    if (!canCollect) {
      dismissNotificationsOfType("nrg_ready");
      return;
    }
    const now = new Date();
    const id = `nrg-ready-${userId}-${istanbulParts(now).dayKey}-${collectsToday}`;
    dismissNotificationsOfType("nrg_ready", id);
    const notification = {
      id,
      type: "nrg_ready" as const,
      title: g("nrg.readyNotificationTitle"),
      body: g("nrg.readyNotificationBody"),
      href: WORKSHOP_PATH,
      createdAt: now.toISOString(),
      read: false,
    };
    const { created } = ensureNotification(notification);
    if (created) {
      showBrowserNotification(notification, () =>
        useNrgStore.getState().setDialogOpen(true),
      );
    }
  }, [canCollect, collectsToday, g, userId]);

  useEffect(() => {
    const previous = lastJetonsEarned.current;
    lastJetonsEarned.current = jetonsEarned;
    if (
      previous === undefined ||
      jetonsEarned === undefined ||
      jetonsEarned <= previous
    ) {
      return;
    }
    toast.add({
      type: "success",
      title: g("jetonEarned", { count: jetonsEarned - previous }),
    });
  }, [g, jetonsEarned]);

  useEffect(() => {
    const mark = () => {
      lastInput.current = Date.now();
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, mark));
  }, []);

  useEffect(() => {
    if (authStatus === "anonymous") {
      useNrgStore.getState().clear();
      return;
    }
    if (authStatus !== "authenticated") {
      return;
    }
    const store = useNrgStore.getState;
    const refresh = () => void store().fetchState();
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      void refresh();
    };
    refresh();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastInput.current > IDLE_LIMIT_MS) return;
      void store().beat();
    }, HEARTBEAT_MS);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", refresh);
      window.clearInterval(timer);
    };
  }, [authStatus]);

  if (authStatus === "anonymous" && !data) {
    return null;
  }

  async function run(action: "collect" | "convert") {
    try {
      await useNrgStore.getState()[action]();
    } catch (error) {
      toast.add({
        type: "error",
        title: error instanceof Error ? error.message : g("nrg.errorGeneric"),
      });
    }
  }

  return (
    <>
      <NrgPills className="max-md:hidden" onClick={() => setDialogOpen(true)} />

      {data ? (
        <NrgSystemDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          g={g}
          data={data}
          requiredNrg={requiredNrg}
          canCollect={canCollect}
          canConvert={data.nrg >= NRG.PER_JETON}
          busy={busy}
          onCollect={() => void run("collect")}
          onConvert={() => void run("convert")}
        />
      ) : null}
    </>
  );
}
