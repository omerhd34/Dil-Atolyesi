"use client";

import type { ReactElement } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const statPillTooltipClassName =
  "pointer-events-none rounded-lg border-0 bg-background px-2.5 py-1 text-xs font-semibold text-foreground shadow-[inset_0_1px_0_var(--glass-edge),inset_0_0_0_1px_var(--glass-edge-2),0_0_0_1px_var(--glass-line),var(--glass-shadow)]";

type StatPillTooltipProps = {
  label: string;
  children: ReactElement;
};

export function StatPillTooltip({ label, children }: StatPillTooltipProps) {
  return (
    <Tooltip disableHoverablePopup>
      <TooltipTrigger delay={0} render={children} />
      <TooltipContent
        side="bottom"
        sideOffset={6}
        className={statPillTooltipClassName}
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
