import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { resetPasswordWithToken } from "@/lib/server/auth/service";
import { resetPasswordSchema } from "@/validators/auth.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const body: unknown = await request.json();
    const input = resetPasswordSchema.parse(body);
    const result = await resetPasswordWithToken(input);
    return jsonSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
});
