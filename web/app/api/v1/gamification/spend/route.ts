import { withUser } from "@/lib/server/gamification-http";
import { spendNrgForAnswer } from "@/lib/server/gamification";

export const POST = (request: Request) =>
  withUser(request, spendNrgForAnswer);
