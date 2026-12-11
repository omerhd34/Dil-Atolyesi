"use client";

import { useTranslations } from "next-intl";
import { Coins as JetonIcon, Zap } from "lucide-react";
import { StatPillTooltip } from "@/components/features/stats/StatPillTooltip";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { useNrgStore } from "@/store/nrgStore";

const pillClassName =
  "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 font-display text-base font-bold tabular-nums shadow-sm outline-none backdrop-blur-sm transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-ring/50";

const pillInteractiveClassName =
  "cursor-pointer hover:-translate-y-0.25 hover:shadow-md active:translate-y-0";

type NrgPillsProps = {
  className?: string;
  onClick: () => void;
};

export function NrgPills({ className, onClick }: NrgPillsProps) {
  const t = useTranslations("NRG");
  const data = useNrgStore((s) => s.data);
  const authStatus = useAuthStore((s) => s.status);

  if (authStatus === "anonymous" && !data) {
    return null;
  }

  const loading = !data;

  return (
    <>
      <StatPillTooltip label={t("nrg")}>
        <button
          type="button"
          disabled={loading}
          className={cn(
            pillClassName,
            "border-sky-500/25 bg-sky-400/12 text-sky-700 dark:text-sky-300",
            !loading && [
              pillInteractiveClassName,
              "hover:bg-sky-400/20 dark:hover:bg-sky-400/15",
            ],
            loading && "cursor-default opacity-90",
            className,
          )}
          aria-label={
            data
              ? t("nrgAria", {
                  nrg: data.nrg,
                  max: data.nrgMax,
                })
              : t("nrg")
          }
          aria-busy={loading}
          onClick={loading ? undefined : onClick}
        >
          <Zap className="size-4" aria-hidden />
          {data?.nrg ?? 0}
        </button>
      </StatPillTooltip>
      <StatPillTooltip label={t("jetons")}>
        <button
          type="button"
          disabled={loading}
          className={cn(
            pillClassName,
            "border-amber-500/25 bg-amber-400/12 text-amber-700 dark:text-amber-300",
            !loading && [
              pillInteractiveClassName,
              "hover:bg-amber-400/20 dark:hover:bg-amber-400/15",
            ],
            loading && "cursor-default opacity-90",
            className,
          )}
          aria-label={
            data ? t("jetonAria", { jetons: data.jetons }) : t("jetons")
          }
          aria-busy={loading}
          onClick={loading ? undefined : onClick}
        >
          <JetonIcon className="size-4" aria-hidden />
          {data?.jetons ?? 0}
        </button>
      </StatPillTooltip>
    </>
  );
}
