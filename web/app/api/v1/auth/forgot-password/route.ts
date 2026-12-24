import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { requestPasswordReset } from "@/lib/server/auth/service";
import { forgotPasswordSchema } from "@/validators/auth.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const body: unknown = await request.json();
    const input = forgotPasswordSchema.parse(body);
    const result = await requestPasswordReset(input);
    return jsonSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
});
