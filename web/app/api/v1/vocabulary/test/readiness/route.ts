import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getVocabularyTestReadiness } from "@/lib/server/vocabulary/testReadiness";

export const GET = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    return jsonSuccess(await getVocabularyTestReadiness(payload.sub));
  } catch (error) {
    return handleRouteError(error);
  }
});
