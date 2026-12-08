"use client";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type AchievementProgressBarProps = {
  progress: number;
  target: number;
  className?: string;
  accentClassName?: string;
};

export function AchievementProgressBar({
  progress,
  target,
  className,
  accentClassName,
}: AchievementProgressBarProps) {
  const safeTarget = Math.max(1, target);
  const percent = Math.min(100, (progress / safeTarget) * 100);

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground tabular-nums">
        <span>
          {progress}/{target}
        </span>
        <span>%{percent < 10 ? percent.toFixed(1) : Math.round(percent)}</span>
      </div>
      <Progress
        value={percent}
        className={cn("h-2 bg-muted/50", accentClassName)}
      />
    </div>
  );
}
