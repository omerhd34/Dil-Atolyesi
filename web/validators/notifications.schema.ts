import { z } from "zod";

export const notificationEmailKindSchema = z.enum([
  "quiz_ready",
  "learn_missed_day",
]);

export const sendNotificationEmailSchema = z
  .object({
    notificationId: z.string().trim().min(1).max(191),
    kind: notificationEmailKindSchema,
    wordCount: z.number().int().min(1).max(500).optional(),
  })
  .superRefine((value, context) => {
    if (value.kind === "quiz_ready" && value.wordCount === undefined) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "wordCount is required for quiz_ready",
        path: ["wordCount"],
      });
    }
  });

export type SendNotificationEmailBody = z.infer<
  typeof sendNotificationEmailSchema
>;

export const updateNotificationPreferencesSchema = z.object({
  learnMissedDay: z.boolean().optional(),
  quizReady: z.boolean().optional(),
  emailNotify: z.boolean().optional(),
});
