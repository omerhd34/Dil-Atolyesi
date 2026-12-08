"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type RankingScoreTextProps = {
  score: number;
  className?: string;
  prominent?: boolean;
};

export function RankingScoreText({
  score,
  className,
  prominent = false,
}: RankingScoreTextProps) {
  const t = useTranslations("Rankings");

  const label = t("scoreXp", { score });

  return (
    <span
      className={cn(
        "tabular-nums",
        prominent
          ? "text-lg font-bold text-foreground"
          : "text-sm font-semibold",
        className,
      )}
    >
      {label}
    </span>
  );
}
