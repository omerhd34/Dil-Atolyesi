"use client";

import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AchievementMilestone } from "@/lib/achievements/types";

type AchievementMilestoneRewardsProps = {
  progress: number;
  milestones: AchievementMilestone[];
  formatReward: (xp: number) => string;
  formatMilestoneAria: (wins: number, xp: number) => string;
  size?: "sm" | "md";
  className?: string;
};

export function AchievementMilestoneRewards({
  progress,
  milestones,
  formatReward,
  formatMilestoneAria,
  size = "sm",
  className,
}: AchievementMilestoneRewardsProps) {
  const pillClass =
    size === "md"
      ? "px-2.5 py-1 text-xs xs:px-3 xs:py-1.5 xs:text-sm"
      : "px-2.5 py-1 text-xs";

  return (
    <ul
      className={cn(
        "m-0 flex list-none flex-wrap justify-start gap-1.5 p-0",
        className,
      )}
    >
      {milestones.map((milestone) => {
        const earned = progress >= milestone.target;
        return (
          <li key={milestone.target}>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border font-semibold",
                pillClass,
                earned
                  ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100"
                  : "border-amber-500/35 bg-amber-500/12 text-amber-900 dark:text-amber-100",
              )}
              aria-label={formatMilestoneAria(
                milestone.target,
                milestone.rewardXp,
              )}
            >
              {earned ? (
                <Check className="size-3.5 shrink-0" aria-hidden />
              ) : (
                <Sparkles className="size-3.5 shrink-0" aria-hidden />
              )}
              {formatReward(milestone.rewardXp)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
