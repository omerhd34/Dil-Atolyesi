import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { answerVocabularyTestQuestion } from "@/lib/server/vocabulary/testService";
import { vocabularyTestAnswerSchema } from "@/validators/vocabulary.schema";

export const POST = withRequestLocale(async (request: Request) => {
  try {
    const payload = getAccessTokenPayload(request);
    const body: unknown = await request.json();
    const input = vocabularyTestAnswerSchema.parse(body);

    const data = await answerVocabularyTestQuestion(
      payload.sub,
      input.wordId,
      input.answer,
      input.testType,
    );
    return jsonSuccess(data);
  } catch (error) {
    return handleRouteError(error);
  }
});
