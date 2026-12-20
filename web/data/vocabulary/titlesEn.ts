import type { VocabularyLevel } from "@/data/vocabulary/types";

export const vocabularyTitleEnByKey: Record<string, string> = {
  "A1:1": "Main Verbs",
  "A1:2": "Phrasal Verbs",
  "A1:3": "Modal Verbs",
  "A2:1": "Main Verbs",
  "A2:2": "Phrasal Verbs",
  "A2:3": "Modal Verbs",
  "B1:1": "Main Verbs",
  "B1:2": "Phrasal Verbs",
  "B1:3": "Modal Verbs",
  "B2:1": "Main Verbs",
  "B2:2": "Phrasal Verbs",
  "B2:3": "Modal Verbs",
  "C1:1": "Main Verbs",
  "C1:2": "Phrasal Verbs",
  "C2:1": "Main Verbs",
};

export function getVocabularyTitleEn(
  level: VocabularyLevel,
  categoryId: string,
): string | undefined {
  return vocabularyTitleEnByKey[`${level}:${categoryId}`];
}
