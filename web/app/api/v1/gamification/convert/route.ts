import { withUser } from "@/lib/server/gamification-http";
import { convertEnergy } from "@/lib/server/gamification";

export const POST = (request: Request) => withUser(request, convertEnergy);
