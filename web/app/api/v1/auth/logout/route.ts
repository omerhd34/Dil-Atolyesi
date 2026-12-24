import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import {
  clearRefreshCookie,
  clearSessionHintCookie,
} from "@/lib/server/auth/cookies";
import { getRefreshTokenFromRequest } from "@/lib/server/auth/request";
import { logoutUser } from "@/lib/server/auth/service";
import { serverT } from "@/lib/server/serverMessages";
import { refreshSchema } from "@/validators/auth.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const body: unknown = await request.json().catch(() => ({}));
    const input = refreshSchema.parse(body);
    const refreshToken = await getRefreshTokenFromRequest(input.refreshToken);

    try {
      await logoutUser(refreshToken);
    } catch (error) {
      console.error("Logout token revocation failed:", error);
    }

    const cookieContext = { request };
    const response = jsonSuccess({ message: serverT("common.loggedOut") });
    clearRefreshCookie(response, cookieContext);
    clearSessionHintCookie(response, cookieContext);
    return response;
  } catch (error) {
    const cookieContext = { request };
    const response = handleRouteError(error);
    clearRefreshCookie(response, cookieContext);
    clearSessionHintCookie(response, cookieContext);
    return response;
  }
});
