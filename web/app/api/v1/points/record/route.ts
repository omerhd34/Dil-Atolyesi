import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { awardPoints } from "@/lib/server/points/service";
import { isClientReportableReason } from "@/lib/server/points/rewardKeys";
import { recordPointsSchema } from "@/validators/points.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const body: unknown = await request.json();
    const input = recordPointsSchema.parse(body);
    if (!isClientReportableReason(input.reason)) {
      return jsonSuccess({ awarded: false, amount: 0 });
    }
    const data = await awardPoints(
      payload.sub,
      input.reason,
      input.sourceKey,
      input.correctCount,
      input.exerciseType,
    );
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
});
