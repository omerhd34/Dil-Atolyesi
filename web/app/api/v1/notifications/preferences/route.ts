import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { DEFAULT_REMINDER_HOUR } from "@/lib/reminderEmailSchedule";
import { getPrisma } from "@/lib/server/prisma";
import { updateNotificationPreferencesSchema } from "@/validators/notifications.schema";

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const user = await getPrisma().user.findUnique({
      where: { id: payload.sub },
      select: {
        notifyLearnMissedDay: true,
        notifyStreakAtRisk: true,
        notifyStudyBreak: true,
        notifyTestReady: true,
        notifyEmail: true,
        reminderHour: true,
      },
    });
    return jsonSuccess({
      learnMissedDay: user?.notifyLearnMissedDay ?? true,
      streakAtRisk: user?.notifyStreakAtRisk ?? true,
      studyBreak: user?.notifyStudyBreak ?? true,
      testReady: user?.notifyTestReady ?? true,
      emailNotify: user?.notifyEmail ?? true,
      reminderHour: user?.reminderHour ?? DEFAULT_REMINDER_HOUR,
    });
  } catch (error) {
    return handleRouteError(error);
  }
});

export const PUT = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const input = updateNotificationPreferencesSchema.parse(
      await request.json(),
    );
    await getPrisma().user.update({
      where: { id: payload.sub },
      data: {
        ...(input.learnMissedDay !== undefined && {
          notifyLearnMissedDay: input.learnMissedDay,
        }),
        ...(input.streakAtRisk !== undefined && {
          notifyStreakAtRisk: input.streakAtRisk,
        }),
        ...(input.studyBreak !== undefined && {
          notifyStudyBreak: input.studyBreak,
        }),
        ...(input.testReady !== undefined && {
          notifyTestReady: input.testReady,
        }),
        ...(input.emailNotify !== undefined && {
          notifyEmail: input.emailNotify,
        }),
        ...(input.reminderHour !== undefined && {
          reminderHour: input.reminderHour,
        }),
      },
    });
    return jsonSuccess({ saved: true });
  } catch (error) {
    return handleRouteError(error);
  }
});
