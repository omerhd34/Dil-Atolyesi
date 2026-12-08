import { z } from "zod";
import { POINTS_EVENT_REASONS } from "@/lib/points/reasons";

export const grammarExerciseTypeSchema = z.enum([
  "multiple_choice",
  "true_false",
  "fill_blank",
  "crossword",
  "listening",
  "matching",
  "mixed",
]);

export const recordPointsSchema = z.object({
  reason: z.enum(POINTS_EVENT_REASONS),
  sourceKey: z
    .string()
    .trim()
    .min(1)
    .max(191)
    .regex(/^[a-z0-9:_~/-]+$/i, "Invalid source key"),
  correctCount: z.number().int().min(0).max(10_000).optional(),
  exerciseType: grammarExerciseTypeSchema.optional(),
});

export type RecordPointsBody = z.infer<typeof recordPointsSchema>;
