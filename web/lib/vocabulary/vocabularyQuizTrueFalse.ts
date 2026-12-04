import { createStaticTranslator } from "@/lib/i18n/staticTranslator";

const quizT = createStaticTranslator("Quiz");

export function vocabularyQuizTrueFalseAnswer(wordId: string): string {
  const statementUsesCorrectMeaning = wordId.length % 2 === 0;
  return statementUsesCorrectMeaning ? quizT("true") : quizT("false");
}

export function vocabularyQuizTrueFalseUsesCorrectMeaning(
  wordId: string,
): boolean {
  return wordId.length % 2 === 0;
}
