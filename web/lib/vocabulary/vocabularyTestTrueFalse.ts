import { createStaticTranslator } from "@/lib/i18n/staticTranslator";

const testT = createStaticTranslator("Test");

export function vocabularyTestTrueFalseAnswer(wordId: string): string {
  const statementUsesCorrectMeaning = wordId.length % 2 === 0;
  return statementUsesCorrectMeaning ? testT("true") : testT("false");
}

export function vocabularyTestTrueFalseUsesCorrectMeaning(
  wordId: string,
): boolean {
  return wordId.length % 2 === 0;
}
