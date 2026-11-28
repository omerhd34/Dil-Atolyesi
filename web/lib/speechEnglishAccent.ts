import {
  clientStorageEvent,
  clientStorageKey,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";

const SPEECH_ENGLISH_ACCENT_SUFFIX = "speech-english-accent";
export const SPEECH_ENGLISH_ACCENT_STORAGE_KEY = clientStorageKey(
  SPEECH_ENGLISH_ACCENT_SUFFIX,
);
export const SPEECH_ENGLISH_ACCENT_CHANGED_EVENT = clientStorageEvent(
  "speech-english-accent-changed",
);

export const SPEECH_ENGLISH_ACCENTS = ["american", "british"] as const;

export type SpeechEnglishAccent = (typeof SPEECH_ENGLISH_ACCENTS)[number];

export const DEFAULT_SPEECH_ENGLISH_ACCENT: SpeechEnglishAccent = "american";

export type EnglishSpeakLang = "en-US" | "en-GB";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function isSpeechEnglishAccent(value: string): value is SpeechEnglishAccent {
  return (SPEECH_ENGLISH_ACCENTS as readonly string[]).includes(value);
}

export function accentToSpeakLang(
  accent: SpeechEnglishAccent,
): EnglishSpeakLang {
  return accent === "british" ? "en-GB" : "en-US";
}

export function getSpeechEnglishAccent(): SpeechEnglishAccent {
  if (!canUseStorage()) {
    return DEFAULT_SPEECH_ENGLISH_ACCENT;
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(SPEECH_ENGLISH_ACCENT_SUFFIX),
    );
    if (!raw || !isSpeechEnglishAccent(raw)) {
      return DEFAULT_SPEECH_ENGLISH_ACCENT;
    }
    return raw;
  } catch {
    return DEFAULT_SPEECH_ENGLISH_ACCENT;
  }
}

export function getEnglishSpeakLang(): EnglishSpeakLang {
  return accentToSpeakLang(getSpeechEnglishAccent());
}

export function setSpeechEnglishAccent(accent: SpeechEnglishAccent): void {
  if (!canUseStorage() || !isSpeechEnglishAccent(accent)) {
    return;
  }

  window.localStorage.setItem(
    migrateLocalStorageKey(SPEECH_ENGLISH_ACCENT_SUFFIX),
    accent,
  );
  window.dispatchEvent(
    new CustomEvent(SPEECH_ENGLISH_ACCENT_CHANGED_EVENT, {
      detail: { accent },
    }),
  );
}
