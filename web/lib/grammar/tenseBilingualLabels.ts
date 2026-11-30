type Translate = (key: string) => string;

export function tenseEnglishSpeakText(
  titleKey: string,
  subtitleKey: string,
  locale: string,
  translate: Translate,
): string {
  return locale === "en" ? translate(titleKey) : translate(subtitleKey);
}

export function tensePickerBilingualLabels(
  titleKey: string,
  subtitleKey: string,
  locale: string,
  translate: Translate,
): { english: string; turkish: string } {
  const title = translate(titleKey);
  const subtitle = translate(subtitleKey);
  if (locale === "en") {
    return { english: title, turkish: subtitle };
  }
  return { english: subtitle, turkish: title };
}
