export const TENSE_LABELS = {
  presentSimple: "Present Simple (Geniş Zaman)",
  presentContinuous: "Present Continuous (Şimdiki Zaman)",
  presentPerfect: "Present Perfect (Yakın Geçmiş Zaman)",
  presentPerfectContinuous:
    "Present Perfect Continuous (Yakın Geçmişten Günümüze Süregelen Zaman)",
  pastSimple: "Past Simple (Di'li Geçmiş Zaman)",
  pastContinuous: "Past Continuous (Geçmişte Devam Eden Zaman)",
  pastPerfect: "Past Perfect (Geçmişte Tamamlanmış Zaman)",
  pastPerfectContinuous:
    "Past Perfect Continuous (Geçmişte Süreklilik Bildiren Zaman)",
  futureSimple: "Future Simple (Gelecek Zaman)",
  futureContinuous: "Future Continuous (Gelecekte Devam Eden Zaman)",
  futurePerfect: "Future Perfect (Gelecekte Tamamlanmış Zaman)",
  futurePerfectContinuous:
    "Future Perfect Continuous (Gelecekte Süreklilik Bildiren Zaman)",
} as const;

const TURKISH_BY_ENGLISH_NAME = new Map<string, string>(
  Object.values(TENSE_LABELS).map((label) => {
    const separatorIndex = label.indexOf(" (");
    return [label.slice(0, separatorIndex), label.slice(separatorIndex + 1)];
  }),
);

export function englishTenseName(label: string): string {
  return label.slice(0, label.indexOf(" ("));
}

export function turkishTenseName(name: string): string | null {
  return turkishTenseLabel(name)?.slice(1, -1) ?? null;
}

export function turkishTenseLabel(name: string): string | null {
  return TURKISH_BY_ENGLISH_NAME.get(name) ?? null;
}
