"use client";

import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";

type NrgAmountTagProps = {
  amount: number | undefined;
};

export function NrgAmountTag({ amount }: NrgAmountTagProps) {
  const t = useTranslations("Gamification");

  if (!amount || amount <= 0) {
    return null;
  }

  return (
    <span className="inline-flex items-center gap-1 self-start text-xs font-semibold text-red-600 tabular-nums dark:text-red-400">
      <Zap className="size-3.5 shrink-0" aria-hidden />
      {t("gate.tag", { amount })}
    </span>
  );
}
