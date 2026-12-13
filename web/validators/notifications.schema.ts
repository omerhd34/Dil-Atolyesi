import { z } from "zod";

export const notificationEmailKindSchema = z.enum(["learn_missed_day"]);

export const sendNotificationEmailSchema = z.object({
  notificationId: z.string().trim().min(1).max(191),
  kind: notificationEmailKindSchema,
});

export type SendNotificationEmailBody = z.infer<
  typeof sendNotificationEmailSchema
>;

export const updateNotificationPreferencesSchema = z.object({
  learnMissedDay: z.boolean().optional(),
  emailNotify: z.boolean().optional(),
});
