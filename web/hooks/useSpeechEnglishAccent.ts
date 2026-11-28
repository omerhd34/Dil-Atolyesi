"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_SPEECH_ENGLISH_ACCENT,
  getSpeechEnglishAccent,
  setSpeechEnglishAccent,
  SPEECH_ENGLISH_ACCENT_CHANGED_EVENT,
  type SpeechEnglishAccent,
} from "@/lib/speechEnglishAccent";

export function useSpeechEnglishAccent() {
  const [accent, setAccent] = useState<SpeechEnglishAccent>(
    DEFAULT_SPEECH_ENGLISH_ACCENT,
  );

  useEffect(() => {
    setAccent(getSpeechEnglishAccent());

    function handleChange(event: Event) {
      const custom = event as CustomEvent<{ accent?: SpeechEnglishAccent }>;
      const next = custom.detail?.accent;
      setAccent(next ?? getSpeechEnglishAccent());
    }

    window.addEventListener(SPEECH_ENGLISH_ACCENT_CHANGED_EVENT, handleChange);
    return () => {
      window.removeEventListener(
        SPEECH_ENGLISH_ACCENT_CHANGED_EVENT,
        handleChange,
      );
    };
  }, []);

  function updateAccent(next: SpeechEnglishAccent) {
    setSpeechEnglishAccent(next);
    setAccent(next);
  }

  return { accent, setAccent: updateAccent };
}
