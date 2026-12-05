import { withUser } from "@/lib/server/gamification-http";
import { spendEnergyForAnswer } from "@/lib/server/gamification";

export const POST = (request: Request) =>
  withUser(request, spendEnergyForAnswer);
