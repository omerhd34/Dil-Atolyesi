import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getVocabularyTestForUser } from "@/lib/server/vocabulary/testService";

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await getVocabularyTestForUser(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
});
