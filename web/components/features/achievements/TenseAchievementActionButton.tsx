"use client";

import type { MouseEvent, PointerEvent } from "react";
import { BookOpen, Map } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { TenseAchievementAction } from "@/lib/achievements/tenseAchievementActions";
import { cn } from "@/lib/utils";

type TenseAchievementActionButtonProps = {
  action: TenseAchievementAction;
  goToLessonLabel: string;
  goToTenseMapLabel: string;
  accessible: boolean;
  size?: "sm" | "default";
  className?: string;
  onInteraction?: (event: MouseEvent | PointerEvent) => void;
};

export function TenseAchievementActionButton({
  action,
  goToLessonLabel,
  goToTenseMapLabel,
  accessible,
  size = "sm",
  className,
  onInteraction,
}: TenseAchievementActionButtonProps) {
  const label = action.kind === "lesson" ? goToLessonLabel : goToTenseMapLabel;
  const Icon = action.kind === "lesson" ? BookOpen : Map;
  const icon = <Icon className="size-3.5 shrink-0" aria-hidden />;

  if (action.kind === "lesson" && !accessible) {
    return (
      <Button
        type="button"
        size={size}
        variant="outline"
        disabled
        className={cn("gap-1.5", className)}
        onClick={onInteraction}
        onPointerDown={onInteraction}
      >
        {icon}
        {label}
      </Button>
    );
  }

  return (
    <ButtonLink
      href={action.href}
      size={size}
      variant="outline"
      className={cn("gap-1.5", className)}
      onClick={onInteraction}
      onPointerDown={onInteraction}
    >
      {icon}
      {label}
    </ButtonLink>
  );
}
