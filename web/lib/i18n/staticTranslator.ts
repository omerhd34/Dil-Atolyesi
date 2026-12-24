import { createTranslator, type AbstractIntlMessages } from "next-intl";
import { routing, type AppLocale } from "@/i18n/routing";

type TranslationValues = Record<string, string | number>;

export type StaticTranslator = (
  locale: AppLocale,
  key: string,
  values?: TranslationValues,
) => string;

type KeyTranslator = (key: string, values?: TranslationValues) => string;

export function createStaticTranslator(
  messages: Record<AppLocale, AbstractIntlMessages>,
): StaticTranslator {
  const translators = Object.fromEntries(
    routing.locales.map((locale) => [
      locale,
      createTranslator({ locale, messages: messages[locale] }),
    ]),
  ) as unknown as Record<AppLocale, KeyTranslator>;

  return (locale, key, values) => translators[locale](key, values);
}
