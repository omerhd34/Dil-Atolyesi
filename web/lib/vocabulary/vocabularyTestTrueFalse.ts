import { testT } from "@/lib/i18n/testTranslator";
import { routing, type AppLocale } from "@/i18n/routing";

export function vocabularyTestTrueFalseAnswer(
  wordId: string,
  locale: AppLocale = routing.defaultLocale,
): string {
  const statementUsesCorrectMeaning = wordId.length % 2 === 0;
  return testT(locale, statementUsesCorrectMeaning ? "true" : "false");
}

export function vocabularyTestTrueFalseUsesCorrectMeaning(
  wordId: string,
): boolean {
  return wordId.length % 2 === 0;
}
