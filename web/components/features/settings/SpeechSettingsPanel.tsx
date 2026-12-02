import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpeechSettingsPanelProps = {
  children: ReactNode;
  className?: string;
};

export function SpeechSettingsPanel({
  children,
  className,
}: SpeechSettingsPanelProps) {
  return (
    <div
      className={cn(
        "flex h-full min-w-0 flex-col rounded-xl border border-border/80 bg-background/60 p-4 dark:bg-brand-950/30",
        className,
      )}
    >
      {children}
    </div>
  );
}
