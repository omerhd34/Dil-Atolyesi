"use client";

import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { useTranslations } from "next-intl";
import { useBrowserSpeechVoices } from "@/hooks/useBrowserSpeechVoices";
import { getTurkishFemaleMissingMessageKey } from "@/lib/browserSpeechHint";
import { hasTurkishFemaleSpeechVoice } from "@/lib/speechVoiceGender";

export function SpeechBrowserVoiceHint() {
  const t = useTranslations("Settings");
  const voices = useBrowserSpeechVoices();
  const turkishFemaleLocal =
    voices.length === 0 || hasTurkishFemaleSpeechVoice(voices);

  if (turkishFemaleLocal) {
    return null;
  }

  return (
    <p
      className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3.5 py-3 text-xs leading-relaxed text-amber-950 dark:text-amber-100"
      role="status"
    >
      <BoldMessageText text={t(getTurkishFemaleMissingMessageKey())} />
    </p>
  );
}
