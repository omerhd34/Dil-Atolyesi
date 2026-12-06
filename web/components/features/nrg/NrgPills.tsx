"use client";

import { useTranslations } from "next-intl";
import { Coins, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNrgStore } from "@/store/nrgStore";

const pillClassName =
  "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-display text-base font-bold tabular-nums shadow-sm outline-none backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.25 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-0";

type NrgPillsProps = {
  className?: string;
  onClick: () => void;
};

export function NrgPills({ className, onClick }: NrgPillsProps) {
  const t = useTranslations("NRG");
  const data = useNrgStore((s) => s.data);

  if (!data) return null;

  return (
    <>
      <button
        type="button"
        className={cn(
          pillClassName,
          "border-sky-500/25 bg-sky-400/12 text-sky-700 hover:bg-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/15",
          className,
        )}
        aria-label={t("nrgAria", {
          nrg: data.nrg,
          max: data.nrgMax,
        })}
        title={t("nrg")}
        onClick={onClick}
      >
        <Zap className="size-4" aria-hidden />
        {data.nrg}
      </button>
      <button
        type="button"
        className={cn(
          pillClassName,
          "border-amber-500/25 bg-amber-400/12 text-amber-700 hover:bg-amber-400/20 dark:text-amber-300 dark:hover:bg-amber-400/15",
          className,
        )}
        aria-label={t("coinAria", { coins: data.coins })}
        title={t("coins")}
        onClick={onClick}
      >
        <Coins className="size-4" aria-hidden />
        {data.coins}
      </button>
    </>
  );
}
