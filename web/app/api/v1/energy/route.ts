import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getEnergyForUser } from "@/lib/server/energy/service";

export async function GET(request: Request) {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await getEnergyForUser(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
}
