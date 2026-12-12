"use client";

import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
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
        "inline-flex items-center gap-1 tabular-nums",
        prominent
          ? "text-lg font-bold text-foreground"
          : "text-sm font-semibold",
        className,
      )}
    >
      <Sparkles
        className={cn("shrink-0", prominent ? "size-4" : "size-3.5")}
        aria-hidden
      />
      {label}
    </span>
  );
}
