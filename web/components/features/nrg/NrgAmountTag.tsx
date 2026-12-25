"use client";

import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNrgStore } from "@/store/nrgStore";

type NrgAmountTagProps = {
  amount: number | undefined;
};

export function NrgAmountTag({ amount }: NrgAmountTagProps) {
  const t = useTranslations("Gamification");
  const nrg = useNrgStore((state) => state.data?.nrg);

  if (!amount || amount <= 0) {
    return null;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 self-start text-xs font-semibold tabular-nums",
        nrg !== undefined && nrg < amount
          ? "text-rose-700 dark:text-rose-300"
          : "text-sky-700 dark:text-sky-300",
      )}
    >
      <Zap className="size-3.5 shrink-0" aria-hidden />
      {t("gate.tag", { amount })}
    </span>
  );
}
