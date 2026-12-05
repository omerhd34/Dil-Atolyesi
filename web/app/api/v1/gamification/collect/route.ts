import { withUser } from "@/lib/server/gamification-http";
import { collectEnergy } from "@/lib/server/gamification";

export const POST = (request: Request) => withUser(request, collectEnergy);
