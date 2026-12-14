import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { getVocabularyTestForUser } from "@/lib/server/vocabulary/testService";

export async function GET(request: Request) {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await getVocabularyTestForUser(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
}
