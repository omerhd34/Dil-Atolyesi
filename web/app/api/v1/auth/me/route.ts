import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import {
  deleteUserAccount,
  getCurrentUser,
  updateProfile,
} from "@/lib/server/auth/service";
import { updateProfileSchema } from "@/validators/auth.schema";

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const user = await getCurrentUser(payload.sub);
    return jsonSuccess({ user });
  } catch (error) {
    return handleRouteError(error);
  }
});

export const PATCH = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const body: unknown = await request.json();
    const input = updateProfileSchema.parse(body);
    const user = await updateProfile(payload.sub, input);
    return jsonSuccess({ user });
  } catch (error) {
    return handleRouteError(error);
  }
});

export const DELETE = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const result = await deleteUserAccount(payload.sub);
    return jsonSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
});
