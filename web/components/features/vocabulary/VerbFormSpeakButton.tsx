"use client";

import { Button } from "@/components/ui/Button";

import { Volume2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { speakText } from "@/lib/speakText";
import { speakIconButtonClassName } from "@/lib/speakIconButton";
import { cn } from "@/lib/utils";

type VerbFormSpeakButtonProps = {
  form: string;
  className?: string;
  lang?: string;
};

function toSpokenForm(form: string): string {
  const parts = form
    .split("/")
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (parts.length === 0) {
    return form.trim();
  }
  return parts.join(", ");
}

export function VerbFormSpeakButton({
  form,
  className,
  lang = "en-US",
}: VerbFormSpeakButtonProps) {
  const t = useTranslations("Vocabulary");
  const spoken = toSpokenForm(form);

  return (
    <Button
      variant="unstyled"
      type="button"
      data-btn-motion="off"
      onClick={() => speakText(spoken, lang)}
      className={cn(
        "vocabulary-speak-button inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 p-0 leading-none",
        "bg-sky-500/10 hover:bg-sky-500/20 dark:bg-sky-400/15 dark:hover:bg-sky-400/25",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/40",
        "[&_svg]:block [&_svg]:shrink-0 [&_svg]:text-current",
        speakIconButtonClassName,
        className,
      )}
      aria-label={t("verbsSpeakForm", { form: spoken })}
    >
      <Volume2 className="size-4 text-current" aria-hidden />
    </Button>
  );
}
