import { z } from "zod";

export const notificationEmailKindSchema = z.enum([
  "learn_missed_day",
  "streak_at_risk",
  "study_break",
  "test_ready",
]);

export const sendNotificationEmailSchema = z.object({
  notificationId: z.string().trim().min(1).max(191),
  kind: notificationEmailKindSchema,
});

export type SendNotificationEmailBody = z.infer<
  typeof sendNotificationEmailSchema
>;

export const updateNotificationPreferencesSchema = z.object({
  learnMissedDay: z.boolean().optional(),
  streakAtRisk: z.boolean().optional(),
  studyBreak: z.boolean().optional(),
  testReady: z.boolean().optional(),
  emailNotify: z.boolean().optional(),
  reminderHour: z.number().int().min(0).max(23).optional(),
});
