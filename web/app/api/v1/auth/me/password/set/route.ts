import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { setPassword } from "@/lib/server/auth/service";
import { setPasswordSchema } from "@/validators/auth.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const body: unknown = await request.json();
    const input = setPasswordSchema.parse(body);
    const result = await setPassword(payload.sub, input);
    return jsonSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
});
