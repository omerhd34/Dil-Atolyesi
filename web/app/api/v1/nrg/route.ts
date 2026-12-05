import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getNrgForUser } from "@/lib/server/nrg/service";

export async function GET(request: Request) {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await getNrgForUser(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
}
