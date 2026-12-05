import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { refillEnergyWithTokens } from "@/lib/server/energy/service";

export async function POST(request: Request) {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await refillEnergyWithTokens(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
}
