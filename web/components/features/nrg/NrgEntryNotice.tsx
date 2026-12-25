"use client";

import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { cn } from "@/lib/utils";
import { useNrgStore } from "@/store/nrgStore";

type NrgEntryNoticeProps = {
  amount: number;
  mode: "cost" | "requirement";
  className?: string;
};

export function NrgEntryNotice({
  amount,
  mode,
  className,
}: NrgEntryNoticeProps) {
  const t = useTranslations("Gamification");
  const nrg = useNrgStore((state) => state.data?.nrg);

  if (amount <= 0) {
    return null;
  }

  const insufficient = nrg !== undefined && nrg < amount;
  const text = insufficient
    ? t("gate.insufficient", { amount, current: nrg })
    : t(mode === "cost" ? "gate.cost" : "gate.requirement", { amount });

  return (
    <p
      role="status"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm",
        insufficient
          ? "border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-100"
          : "border-sky-500/25 bg-sky-500/8 text-sky-900 dark:text-sky-100",
        className,
      )}
    >
      <Zap className="size-3.5 shrink-0" aria-hidden />
      <span>
        <BoldMessageText text={text} />
      </span>
    </p>
  );
}
