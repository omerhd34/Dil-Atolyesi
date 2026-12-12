"use client";

import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSpeechRate } from "@/hooks/useSpeechRate";
import { SPEECH_RATE_PRESETS, type SpeechRatePreset } from "@/lib/speakText";

const RATE_LABEL_KEYS = [
  "speechRateVerySlow",
  "speechRateSlow",
  "speechRateNormal",
  "speechRateFast",
  "speechRateFaster",
  "speechRateMax",
] as const;

function isSpeechRatePreset(value: number): value is SpeechRatePreset {
  return SPEECH_RATE_PRESETS.some((preset) => preset === value);
}

export function PlacementListeningRate() {
  const t = useTranslations("Settings");
  const { rate, setRate } = useSpeechRate();
  const items = SPEECH_RATE_PRESETS.map((preset, index) => ({
    value: String(preset),
    label: t(RATE_LABEL_KEYS[index]!),
  }));

  return (
    <Select
      items={items}
      value={String(rate)}
      onValueChange={(value) => {
        if (value == null) {
          return;
        }
        const next = Number(value);
        if (isSpeechRatePreset(next)) {
          setRate(next);
        }
      }}
    >
      <SelectTrigger size="sm" aria-label={t("speechRateLabel")}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {SPEECH_RATE_PRESETS.map((preset, index) => (
          <SelectItem key={preset} value={String(preset)}>
            {t(RATE_LABEL_KEYS[index]!)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
