import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import {
  cancelVocabularyStudyTimer,
  startVocabularyStudyTimer,
} from "@/lib/server/vocabulary/service";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await startVocabularyStudyTimer(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
});

export const DELETE = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const data = await cancelVocabularyStudyTimer(payload.sub);
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
});
