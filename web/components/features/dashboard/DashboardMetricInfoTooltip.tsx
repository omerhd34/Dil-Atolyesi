"use client";

import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type DashboardMetricInfoTooltipProps = {
  description: string;
  className?: string;
  isolateFromParentClick?: boolean;
};

export function DashboardMetricInfoTooltip({
  description,
  className,
  isolateFromParentClick = false,
}: DashboardMetricInfoTooltipProps) {
  const accessibleDescription = description.replaceAll("**", "");

  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        className={cn(
          "inline-flex size-5 shrink-0 cursor-help items-center justify-center rounded-full text-brand-500/85 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 dark:text-brand-400/85 dark:hover:text-brand-200",
          className,
        )}
        aria-label={accessibleDescription}
        onPointerDown={
          isolateFromParentClick
            ? (e) => {
                e.preventDefault();
                e.stopPropagation();
              }
            : undefined
        }
        onClick={
          isolateFromParentClick
            ? (e) => {
                e.preventDefault();
                e.stopPropagation();
              }
            : undefined
        }
      >
        <Info className="size-3.5" strokeWidth={2} aria-hidden />
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="block max-w-xs text-left text-xs leading-relaxed whitespace-normal"
      >
        <span className="min-w-0">
          <BoldMessageText
            text={description}
            emphasisClassName="font-semibold"
          />
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
