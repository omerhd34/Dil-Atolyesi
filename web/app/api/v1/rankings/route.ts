import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { syncAchievementMilestoneRewards } from "@/lib/server/achievements/milestoneRewards";
import { getRankingsForUser } from "@/lib/server/rankings/service";
import { rankingsQuerySchema } from "@/validators/rankings.schema";

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const url = new URL(request.url);
    const parsed = rankingsQuerySchema.parse({
      period: url.searchParams.get("period") ?? undefined,
    });
    await syncAchievementMilestoneRewards(payload.sub);
    const data = await getRankingsForUser(payload.sub, parsed.period);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
});
