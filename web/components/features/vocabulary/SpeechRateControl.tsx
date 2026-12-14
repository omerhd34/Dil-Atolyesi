"use client";

import { useTranslations } from "next-intl";
import { Check, Volume2 } from "lucide-react";
import { useSpeechRate } from "@/hooks/useSpeechRate";
import {
  SPEECH_RATE_PRESETS,
  speakText,
  type SpeechRatePreset,
} from "@/lib/speakText";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const RATE_LABEL_KEYS = [
  "speechRateVerySlow",
  "speechRateSlow",
  "speechRateNormal",
  "speechRateFast",
  "speechRateFaster",
  "speechRateMax",
] as const;

const RATE_OPTIONS = SPEECH_RATE_PRESETS.map((rate, index) => ({
  rate,
  labelKey: RATE_LABEL_KEYS[index]!,
})) satisfies ReadonlyArray<{
  rate: SpeechRatePreset;
  labelKey: (typeof RATE_LABEL_KEYS)[number];
}>;

type SpeechRateControlProps = {
  className?: string;
  variant?: "default" | "settings";
};

export function SpeechRateControl({
  className,
  variant = "default",
}: SpeechRateControlProps) {
  const t = useTranslations("Settings");
  const { rate, setRate } = useSpeechRate();
  const isSettings = variant === "settings";

  return (
    <fieldset
      className={cn(
        "flex min-w-0 flex-col gap-3 border-0 p-0",
        !isSettings && "h-full",
        className,
      )}
    >
      <legend className="text-md font-medium text-brand-950 dark:text-brand-100">
        {<BoldMessageText text={t("speechRateLabel")} />}
      </legend>
      {isSettings ? (
        <p className="text-sm leading-relaxed text-brand-600 dark:text-brand-400">
          {<BoldMessageText text={t("speechRateHint")} />}
        </p>
      ) : null}
      <ul
        className={cn(
          "grid gap-3",
          !isSettings && "mt-auto",
          isSettings ? "grid-cols-2 @md:grid-cols-3" : "grid-cols-2",
        )}
        role="group"
        aria-label={t("speechRateLabel")}
      >
        {RATE_OPTIONS.map((option) => {
          const selected = Math.abs(rate - option.rate) < 0.001;
          const label = t(option.labelKey);
          return (
            <li key={option.rate} className="min-w-0">
              <button
                type="button"
                aria-pressed={selected}
                aria-label={t("speechRatePreview", { rate: label })}
                onClick={() => {
                  setRate(option.rate);
                  speakText(t("speechRatePreviewSample"), "en-US", option.rate);
                }}
                className={cn(
                  "settings-tile-button interaction-motion group/settings-tile flex h-full w-full min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                  selected
                    ? "border-sky-500/45 bg-sky-500/5 dark:border-sky-400/40 dark:bg-sky-400/10"
                    : "border-border bg-background/80 hover:border-sky-500/45 hover:bg-sky-500/5 dark:bg-brand-950/40",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors duration-950 ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/settings-tile:text-sky-700 dark:bg-brand-900 dark:text-brand-200 dark:group-hover/settings-tile:text-sky-300",
                    isSettings && "@max-sm:hidden",
                  )}
                >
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
