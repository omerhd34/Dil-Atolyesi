import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import {
  setRefreshCookie,
  setSessionHintCookie,
} from "@/lib/server/auth/cookies";
import { loginUser } from "@/lib/server/auth/service";
import { withPrisma } from "@/lib/server/prisma";
import { loginSchema } from "@/validators/auth.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const body: unknown = await request.json();
    const input = loginSchema.parse(body);
    const result = await withPrisma(() => loginUser(input));

    const response = jsonSuccess({
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });

    const cookieContext = { request };
    setRefreshCookie(response, result.refreshToken, cookieContext);
    setSessionHintCookie(response, result.user, cookieContext);
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
});
