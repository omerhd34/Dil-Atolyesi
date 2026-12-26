import { z } from "zod";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getEarnedXp } from "@/lib/server/points/earnedXp";
import { withRequestLocale } from "@/lib/server/requestLocale";

const scopeSchema = z
  .string()
  .max(160)
  .regex(
    /^(?:(?:grammar|vocab):exercise-type:[A-Za-z0-9:_-]+|grammar:(?:topic|level)-exam)$/,
  );

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const scope = scopeSchema.parse(
      new URL(request.url).searchParams.get("scope"),
    );
    return jsonSuccess(await getEarnedXp(payload.sub, scope));
  } catch (error) {
    return handleRouteError(error);
  }
});
