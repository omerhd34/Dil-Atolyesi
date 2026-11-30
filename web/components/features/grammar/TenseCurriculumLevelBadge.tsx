"use client";

import { getTenseTopicLevel } from "@/lib/grammar/tenseTopicLevel";
import { getCefrLevelBadgeClass } from "@/lib/topicAccess";
import { cn } from "@/lib/utils";

const TENSE_LEVEL_BADGE_SIZE_CLASS = {
  default: "rounded-md px-2 py-0.5 text-[11px] tracking-[0.14em] uppercase",
  lg: "rounded-lg px-3 py-1.5 text-sm font-extrabold tracking-wide uppercase sm:px-3.5 sm:py-2 sm:text-base",
} as const;

type TenseCurriculumLevelBadgeProps = {
  topicId: string;
  className?: string;
  size?: keyof typeof TENSE_LEVEL_BADGE_SIZE_CLASS;
};

export function TenseCurriculumLevelBadge({
  topicId,
  className,
  size = "default",
}: TenseCurriculumLevelBadgeProps) {
  const level = getTenseTopicLevel(topicId);

  return (
    <span
      className={cn(
        "inline-flex w-fit font-bold",
        TENSE_LEVEL_BADGE_SIZE_CLASS[size],
        getCefrLevelBadgeClass(level),
        className,
      )}
    >
      {level}
    </span>
  );
}
