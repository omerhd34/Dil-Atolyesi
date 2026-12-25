"use client";

import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import { Button } from "@/components/ui/Button";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";

type GameStartCardProps = {
  roundCount: number;
  busy: boolean;
  onStart: () => void;
};

export function GameStartCard({
  roundCount,
  busy,
  onStart,
}: GameStartCardProps) {
  const t = useTranslations("Games");

  return (
    <div className="workshop-card flex flex-col items-center gap-4 p-6 text-center sm:p-8">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
        <Play className="size-5" aria-hidden />
      </span>
      <div className="space-y-1.5">
        <h2 className="section-title">{t("roundStartTitle")}</h2>
        <p className="page-subtitle mt-0">
          <BoldMessageText text={t("roundStartBody", { count: roundCount })} />
        </p>
      </div>
      <NrgEntryNotice amount={NRG_SPEND_COSTS.game} mode="cost" />
      <Button type="button" disabled={busy} onClick={onStart}>
        <Play className="size-4" aria-hidden />
        {t("play")}
      </Button>
    </div>
  );
}
