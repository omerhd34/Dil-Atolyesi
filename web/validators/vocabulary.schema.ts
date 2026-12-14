import { z } from "zod";

export const vocabularyWordStatusSchema = z.enum(["KNOWN", "LEARNING"]);

export const setVocabularyWordStatusSchema = z.object({
  wordId: z.string().min(1).max(64),
  status: vocabularyWordStatusSchema.nullable(),
});

export const vocabularyStatusQuerySchema = z.object({
  categoryId: z.string().min(1).max(32).optional(),
});

export const vocabularyTestTypeSchema = z.enum([
  "multiple_choice",
  "fill_blank",
  "true_false",
  "listening",
]);

export const vocabularyTestAnswerSchema = z.object({
  wordId: z.string().min(1).max(64),
  answer: z.string().min(1).max(200),
  testType: vocabularyTestTypeSchema,
});
