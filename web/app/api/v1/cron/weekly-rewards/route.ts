import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { fail } from "@/lib/server/gamification-http";
import { settleWeeklyRanking } from "@/lib/server/gamification";

export async function GET(request: Request) {
  if (
    request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`
  )
    return fail("Yetkisiz", 401);
  try {
    return jsonSuccess(await settleWeeklyRanking());
  } catch (error) {
    return handleRouteError(error);
  }
}
