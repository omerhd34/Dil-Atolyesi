"use client";

import { useTranslations } from "next-intl";
import { type ComponentType } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LetterF,
  LetterM,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useSpeechEnglishAccent } from "@/hooks/useSpeechEnglishAccent";
import { useSpeechRate } from "@/hooks/useSpeechRate";
import { useSpeechVoiceGender } from "@/hooks/useSpeechVoiceGender";
import {
  accentToSpeakLang,
  SPEECH_ENGLISH_ACCENTS,
} from "@/lib/speechEnglishAccent";
import {
  SPEECH_RATE_PRESETS,
  SPEECH_VOICE_GENDERS,
  speakText,
} from "@/lib/speakText";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const GENDER_LABEL_KEYS = {
  female: "speechVoiceFemale",
  male: "speechVoiceMale",
} as const;

const GENDER_ICONS: Record<keyof typeof GENDER_LABEL_KEYS, LucideIcon> = {
  female: LetterF,
  male: LetterM,
};

const ACCENT_LABEL_KEYS = {
  american: "speechAccentAmerican",
  british: "speechAccentBritish",
} as const;

const RATE_LABEL_KEYS = [
  "speechRateVerySlow",
  "speechRateSlow",
  "speechRateNormal",
  "speechRateFast",
  "speechRateFaster",
  "speechRateMax",
] as const;

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
}>;

function UsFlagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="28" height="20" fill="#fff" />
      <path
        d="M0 1.43h28M0 4.29h28M0 7.14h28M0 10h28M0 12.86h28M0 15.71h28M0 18.57h28"
        stroke="#B22234"
        strokeWidth="1.43"
      />
      <rect width="12" height="10.7" fill="#3C3B6E" />
      <g fill="#fff">
        <circle cx="2.2" cy="2.2" r=".7" />
        <circle cx="6" cy="2.2" r=".7" />
        <circle cx="9.8" cy="2.2" r=".7" />
        <circle cx="4.1" cy="5.3" r=".7" />
        <circle cx="7.9" cy="5.3" r=".7" />
        <circle cx="2.2" cy="8.4" r=".7" />
        <circle cx="6" cy="8.4" r=".7" />
        <circle cx="9.8" cy="8.4" r=".7" />
      </g>
    </svg>
  );
}

function UkFlagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <clipPath id="profile-speech-uk-flag-clip">
        <path d="M30 15h30v15zv15h-30zh-30v-15zv-15h30z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path
        d="M0 0L60 30M60 0L0 30"
        clipPath="url(#profile-speech-uk-flag-clip)"
        stroke="#C8102E"
        strokeWidth="4"
      />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

const ACCENT_ICONS: Record<keyof typeof ACCENT_LABEL_KEYS, IconComponent> = {
  american: UsFlagIcon,
  british: UkFlagIcon,
};

const FLAG_ICON_CLASS = "h-3.5 w-5 shrink-0";

type OptionGroupProps = {
  label: string;
  columns: string;
  options: {
    key: string;
    label: string;
    icon: IconComponent;
    iconClassName?: string;
    selected: boolean;
    onSelect: () => void;
  }[];
};

function OptionGroup({ label, columns, options }: OptionGroupProps) {
  return (
    <div className="flex flex-col gap-1.5" role="group" aria-label={label}>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className={cn("grid gap-1.5", columns)}>
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <Button
              key={option.key}
              variant="unstyled"
              type="button"
              data-btn-motion="off"
              aria-pressed={option.selected}
              onClick={option.onSelect}
              className={cn(
                "flex h-8 w-full cursor-pointer items-center justify-start gap-2 rounded-lg border px-3 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                option.selected
                  ? "border-sky-500/45 bg-sky-500/10 text-sky-700 dark:border-sky-400/40 dark:text-sky-300"
                  : "border-border hover:border-sky-500/35 hover:bg-sky-500/5",
              )}
            >
              <Icon
                className={option.iconClassName ?? "size-3.5 shrink-0"}
                aria-hidden
              />
              <span className="truncate">{option.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}

const stepButtonClassName =
  "size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-sky-700 outline-none hover:bg-sky-500/15 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:opacity-40 disabled:hover:bg-transparent dark:text-sky-300";

function RateStepper() {
  const t = useTranslations("Settings");
  const { rate, setRate } = useSpeechRate();
  const found = SPEECH_RATE_PRESETS.findIndex(
    (preset) => Math.abs(rate - preset) < 0.001,
  );
  const index = found < 0 ? SPEECH_RATE_PRESETS.indexOf(1) : found;
  const label = t("speechRateLabel");

  function selectRate(nextIndex: number) {
    const next = SPEECH_RATE_PRESETS[nextIndex];
    if (next === undefined) {
      return;
    }
    setRate(next);
  }

  return (
    <div
      className="flex items-center justify-between gap-3"
      role="group"
      aria-label={label}
    >
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex h-9 w-40 items-center justify-between rounded-full border border-sky-500/30 bg-sky-500/5 px-1 dark:border-sky-400/30">
        <Button
          variant="unstyled"
          type="button"
          data-btn-motion="off"
          className={stepButtonClassName}
          aria-label={`${label}: −`}
          disabled={index === 0}
          onClick={() => selectRate(index - 1)}
        >
          <ChevronLeft className="size-4" aria-hidden />
        </Button>
        <span
          className="min-w-0 flex-1 text-center text-sm font-semibold tabular-nums"
          aria-live="polite"
        >
          {<BoldMessageText text={t(RATE_LABEL_KEYS[index]!)} />}
        </span>
        <Button
          variant="unstyled"
          type="button"
          data-btn-motion="off"
          className={stepButtonClassName}
          aria-label={`${label}: +`}
          disabled={index === SPEECH_RATE_PRESETS.length - 1}
          onClick={() => selectRate(index + 1)}
        >
          <ChevronRight className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  );
}

export function ProfileSpeechSettings() {
  const t = useTranslations("Settings");
  const { gender, setGender } = useSpeechVoiceGender();
  const { accent, setAccent } = useSpeechEnglishAccent();
  const sample = () => t("speechRatePreviewSample");

  return (
    <div className="flex flex-col gap-3 border-t border-border px-4 py-3.5">
      <p className="text-sm font-semibold">Seslendirme</p>
      <OptionGroup
        label={t("speechVoiceGenderLabel")}
        columns="grid-cols-2"
        options={SPEECH_VOICE_GENDERS.map((option) => ({
          key: option,
          label: t(GENDER_LABEL_KEYS[option]),
          icon: GENDER_ICONS[option],
          selected: gender === option,
          onSelect: () => {
            setGender(option);
            speakText(sample(), "en-US");
          },
        }))}
      />
      <OptionGroup
        label={t("speechAccentLabel")}
        columns="grid-cols-2"
        options={SPEECH_ENGLISH_ACCENTS.map((option) => ({
          key: option,
          label: t(ACCENT_LABEL_KEYS[option]),
          icon: ACCENT_ICONS[option],
          iconClassName: FLAG_ICON_CLASS,
          selected: accent === option,
          onSelect: () => {
            setAccent(option);
            speakText(sample(), accentToSpeakLang(option));
          },
        }))}
      />
      <RateStepper />
    </div>
  );
}
