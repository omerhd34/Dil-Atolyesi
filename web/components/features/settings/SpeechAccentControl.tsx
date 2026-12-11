"use client";

import { useTranslations } from "next-intl";
import { Check, CircleHelp, Volume2 } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSpeechEnglishAccent } from "@/hooks/useSpeechEnglishAccent";
import {
  accentToSpeakLang,
  SPEECH_ENGLISH_ACCENTS,
  type SpeechEnglishAccent,
} from "@/lib/speechEnglishAccent";
import { speakText } from "@/lib/speakText";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const ACCENT_LABEL_KEYS = {
  american: "speechAccentAmerican",
  british: "speechAccentBritish",
} as const satisfies Record<SpeechEnglishAccent, string>;

type SpeechAccentControlProps = {
  className?: string;
  variant?: "default" | "settings";
};

export function SpeechAccentControl({
  className,
  variant = "default",
}: SpeechAccentControlProps) {
  const t = useTranslations("Settings");
  const { accent, setAccent } = useSpeechEnglishAccent();
  const isSettings = variant === "settings";

  function previewAccent(option: SpeechEnglishAccent) {
    speakText(t("speechRatePreviewSample"), accentToSpeakLang(option));
  }

  return (
    <fieldset
      className={cn(
        "flex min-w-0 flex-col gap-3 border-0 p-0",
        !isSettings && "h-full",
        className,
      )}
    >
      <legend className="text-md font-medium text-brand-950 dark:text-brand-100">
        <span className="inline-flex items-center gap-1.5">
          {<BoldMessageText text={t("speechAccentLabel")} />}
          <Tooltip>
            <TooltipTrigger
              type="button"
              className="inline-flex size-6 cursor-help items-center justify-center rounded-full text-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 dark:text-brand-400 dark:hover:text-brand-200"
              aria-label={t("speechAccentHelp")}
            >
              <CircleHelp className="size-3.5" aria-hidden />
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="max-w-xs text-xs leading-relaxed"
            >
              {<BoldMessageText text={t("speechAccentHelp")} />}
            </TooltipContent>
          </Tooltip>
        </span>
      </legend>
      <p className="text-sm leading-relaxed text-brand-600 dark:text-brand-400">
        {<BoldMessageText text={t("speechAccentHint")} />}
      </p>
      <ul
        className={cn(
          "grid gap-3",
          !isSettings && "mt-auto",
          isSettings ? "grid-cols-1" : "grid-cols-2",
        )}
        role="group"
        aria-label={t("speechAccentLabel")}
      >
        {SPEECH_ENGLISH_ACCENTS.map((option) => {
          const selected = accent === option;
          const label = t(ACCENT_LABEL_KEYS[option]);
          return (
            <li key={option} className="min-w-0">
              <button
                type="button"
                aria-pressed={selected}
                aria-label={t("speechAccentPreview", { accent: label })}
                onClick={() => {
                  setAccent(option);
                  previewAccent(option);
                }}
                className={cn(
                  "settings-tile-button interaction-motion group/settings-tile flex h-full w-full min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                  selected
                    ? "border-sky-500/45 bg-sky-500/5 dark:border-sky-400/40 dark:bg-sky-400/10"
                    : "border-border bg-background/80 hover:border-sky-500/45 hover:bg-sky-500/5 dark:bg-brand-950/40",
                )}
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors duration-950 ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/settings-tile:text-sky-700 dark:bg-brand-900 dark:text-brand-200 dark:group-hover/settings-tile:text-sky-300">
                  <Volume2 className="size-3.5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-brand-950 dark:text-brand-100">
                  {label}
                </span>
                <span
                  className={cn(
                    "settings-tile-check inline-flex size-5 shrink-0 items-center justify-center rounded-full transition-colors",
                    selected
                      ? "bg-sky-600 text-white dark:bg-sky-500 dark:text-sky-950"
                      : "bg-brand-100 text-transparent dark:bg-brand-900",
                  )}
                  aria-hidden
                >
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
