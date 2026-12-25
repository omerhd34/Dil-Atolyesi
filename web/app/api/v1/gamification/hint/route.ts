import { withUser } from "@/lib/server/gamification-http";
import { spendJetonForHint } from "@/lib/server/gamification";

export const POST = (request: Request) =>
  withUser(request, spendJetonForHint);
