import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError } from "@/lib/server/apiResponse";
import { AppError } from "@/lib/server/AppError";
import { serverT } from "@/lib/server/serverMessages";

export const POST = withRequestLocale(async () => {
  try {
    throw new AppError(
      serverT("notifications.emailScheduledOnly"),
      403,
      "EMAIL_SCHEDULED",
    );
  } catch (error) {
    return handleRouteError(error);
  }
});
