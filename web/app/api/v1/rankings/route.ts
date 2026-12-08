import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getRankingsForUser } from "@/lib/server/rankings/service";
import { rankingsQuerySchema } from "@/validators/rankings.schema";

export async function GET(request: Request) {
  try {
    const payload = getAccessTokenPayload(request);
    const url = new URL(request.url);
    const parsed = rankingsQuerySchema.parse({
      period: url.searchParams.get("period") ?? undefined,
    });
    const data = await getRankingsForUser(payload.sub, parsed.period);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
}
