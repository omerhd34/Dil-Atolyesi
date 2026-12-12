"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { useXpRewardStore } from "@/store/xpRewardStore";
import { cn } from "@/lib/utils";

const DISPLAY_MS = 1600;

export function XpRewardOverlay() {
  const active = useXpRewardStore((state) => state.active);
  const dismiss = useXpRewardStore((state) => state.dismiss);
  const [phase, setPhase] = useState<"enter" | "exit" | null>(null);

  useEffect(() => {
    if (!active) {
      setPhase(null);
      return;
    }

    const enterFrame = window.requestAnimationFrame(() => {
      setPhase("enter");
    });
    const exitTimer = window.setTimeout(() => {
      setPhase("exit");
    }, DISPLAY_MS - 280);

    const endTimer = window.setTimeout(() => {
      dismiss(active.id);
    }, DISPLAY_MS);

    return () => {
      window.cancelAnimationFrame(enterFrame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(endTimer);
    };
  }, [active, dismiss]);

  if (!active) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center"
      aria-live="polite"
      aria-atomic
    >
      <div
        className={cn(
          "rounded-3xl border border-amber-500/45 bg-amber-50/90 px-10 py-6 shadow-lg shadow-amber-500/15 backdrop-blur-md transition-all duration-300 ease-out",
          "dark:border-amber-400/40 dark:bg-amber-950/75 dark:shadow-amber-900/40",
          phase === "enter" && "scale-100 opacity-100",
          phase === "exit" && "scale-105 opacity-0",
          phase === null && "scale-90 opacity-0",
        )}
        role="status"
      >
        <p className="inline-flex items-center justify-center gap-2 font-display text-center text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
          <Sparkles
            className="size-8 text-amber-600 sm:size-10 dark:text-amber-400"
            aria-hidden
          />
          <span className="text-amber-600 dark:text-amber-400">
            +{active.amount}
          </span>{" "}
          <span className="text-brand-900 dark:text-brand-50">XP</span>
        </p>
      </div>
    </div>
  );
}
