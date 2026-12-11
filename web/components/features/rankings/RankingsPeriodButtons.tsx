"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import type { RankingPeriodId } from "@/lib/rankings/constants";
import { RANKING_PERIOD_IDS } from "@/lib/rankings/constants";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";


type RankingsPeriodButtonsProps = {
  value: RankingPeriodId;
  onChange: (period: RankingPeriodId) => void;
  className?: string;
};

export function RankingsPeriodButtons({
  value,
  onChange,
  className,
}: RankingsPeriodButtonsProps) {
  const t = useTranslations("Rankings");

  return (
    <div
      role="radiogroup"
      aria-label={t("periodNavAria")}
      className={cn(
        "flex flex-wrap gap-1.5 rounded-2xl border border-(--glass-line) bg-(--glass-2)/45 p-1.5 sm:gap-2 sm:p-2",
        className,
      )}
    >
      {RANKING_PERIOD_IDS.map((period) => {
        const active = period === value;
        return (
          <Button
            key={period}
            type="button"
            size="sm"
            variant="ghost"
            data-btn-motion="off"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(period)}
            className={cn(
              "h-9 rounded-xl border px-3 text-sm font-semibold shadow-none",
              active
                ? "z-[1] border-amber-600/50 bg-amber-500 font-bold text-white shadow-[0_4px_14px_-4px] shadow-amber-600/55 ring-2 ring-amber-400/35 hover:bg-amber-500 hover:text-white dark:border-amber-300/45 dark:bg-amber-400 dark:text-amber-950 dark:shadow-amber-500/40 dark:ring-amber-300/30 dark:hover:bg-amber-400 dark:hover:text-amber-950"
                : "border-transparent bg-transparent text-muted-foreground hover:bg-(--glass-1)/60 hover:text-foreground",
            )}
          >
            {<BoldMessageText text={t(`periods.${period}`)} />}
          </Button>
        );
      })}
    </div>
  );
}
