import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getPrisma } from "@/lib/server/prisma";
import { updateNotificationPreferencesSchema } from "@/validators/notifications.schema";

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const user = await getPrisma().user.findUnique({
      where: { id: payload.sub },
      select: {
        notifyLearnMissedDay: true,
        notifyEmail: true,
      },
    });
    return jsonSuccess({
      learnMissedDay: user?.notifyLearnMissedDay ?? true,
      emailNotify: user?.notifyEmail ?? true,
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
        ...(input.emailNotify !== undefined && {
          notifyEmail: input.emailNotify,
        }),
      },
    });
    return jsonSuccess({ saved: true });
  } catch (error) {
    return handleRouteError(error);
  }
});
