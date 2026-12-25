"use client";

import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { HINT_JETON_COST } from "@/lib/gamification/rules";
import { cn } from "@/lib/utils";

type HintNoJetonNoticeProps = {
  className?: string;
};

export function HintNoJetonNotice({ className }: HintNoJetonNoticeProps) {
  const t = useTranslations("Exercises");

  return (
    <p
      role="status"
      className={cn(
        "rounded-[12px] border border-rose-500/40 bg-rose-500/10 px-3 py-[7px] text-sm leading-5 text-rose-900 dark:text-rose-100",
        className,
      )}
    >
      <BoldMessageText text={t("hintNoJeton", { cost: HINT_JETON_COST })} />
    </p>
  );
}
