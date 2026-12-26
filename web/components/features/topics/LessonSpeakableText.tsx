"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { VocabularyLookupPopover } from "@/components/features/vocabulary/VocabularyLookupPopover";
import { PopoverTrigger } from "@/components/ui/popover";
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
  const [open, setOpen] = useState(false);

  return (
    <VocabularyLookupPopover
      text={text}
      spoken={spoken}
      open={open}
      onOpenChange={setOpen}
    >
      <PopoverTrigger
        nativeButton={false}
        render={<span />}
        data-btn-motion="off"
        aria-label={t("speakItem", { text })}
        className={cn(
          "cursor-pointer rounded-sm underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-sky-500/40 focus-visible:outline-none",
          open && "underline",
          className,
        )}
      >
        {text}
      </PopoverTrigger>
    </VocabularyLookupPopover>
  );
}
