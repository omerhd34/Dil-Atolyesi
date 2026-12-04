"use client";

import { CircleCheck } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { cn } from "@/lib/utils";

type PointsOnceEarnedHintProps = {
  text: string;
  className?: string;
};

export function PointsOnceEarnedHint({
  text,
  className,
}: PointsOnceEarnedHintProps) {
  return (
    <p
      className={cn(
        "mx-auto inline-flex max-w-md items-start gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/5 px-3 py-2 text-left text-sm text-foreground/90 dark:bg-emerald-500/10",
        className,
      )}
    >
      <CircleCheck
        className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
        aria-hidden
      />
      <BoldMessageText text={text} />
    </p>
  );
}
