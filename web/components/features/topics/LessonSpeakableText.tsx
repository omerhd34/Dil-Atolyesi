"use client";

import type { KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { speakText } from "@/lib/speakText";
import { cn } from "@/lib/utils";

type LessonSpeakableTextProps = {
  text: string;
  spoken: string;
  className?: string;
};

export function LessonSpeakableText({
  text,
  spoken,
  className,
}: LessonSpeakableTextProps) {
  const t = useTranslations("Topic");

  function handleKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    event.preventDefault();
    speakText(spoken, "en-US");
  }

  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={t("speakItem", { text })}
      onClick={() => speakText(spoken, "en-US")}
      onKeyDown={handleKeyDown}
      className={cn(
        "cursor-pointer rounded-sm underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-sky-500/40 focus-visible:outline-none",
        className,
      )}
    >
      {text}
    </span>
  );
}
