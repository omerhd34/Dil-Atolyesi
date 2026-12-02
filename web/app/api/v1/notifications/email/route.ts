import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { sendUserReminderEmail } from "@/lib/server/notifications/sendReminderEmail";
import { getPublicOrigin } from "@/lib/server/requestOrigin";
import { sendNotificationEmailSchema } from "@/validators/notifications.schema";

export async function POST(request: Request) {
  try {
    const payload = getAccessTokenPayload(request);
    const body: unknown = await request.json();
    const input = sendNotificationEmailSchema.parse(body);
    const origin = getPublicOrigin(request);
    const data = await sendUserReminderEmail(payload.sub, input, origin);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
}
