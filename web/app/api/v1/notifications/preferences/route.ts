import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { ensureAppSchema } from "@/lib/server/ensureAppSchema";
import { getPrisma } from "@/lib/server/prisma";
import { updateNotificationPreferencesSchema } from "@/validators/notifications.schema";

export async function GET(request: Request) {
  try {
    await ensureAppSchema();
    const payload = getAccessTokenPayload(request);
    const user = await getPrisma().user.findUnique({
      where: { id: payload.sub },
      select: {
        notifyLearnMissedDay: true,
        notifyQuizReady: true,
        notifyEmail: true,
      },
    });
    return jsonSuccess({
      learnMissedDay: user?.notifyLearnMissedDay ?? true,
      quizReady: user?.notifyQuizReady ?? true,
      emailNotify: user?.notifyEmail ?? true,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request: Request) {
  try {
    await ensureAppSchema();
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
        ...(input.quizReady !== undefined && {
          notifyQuizReady: input.quizReady,
        }),
        ...(input.emailNotify !== undefined && {
          notifyEmail: input.emailNotify,
        }),
      },
    });
    return jsonSuccess({ saved: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
