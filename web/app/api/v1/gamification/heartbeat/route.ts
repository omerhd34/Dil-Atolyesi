import { withUser } from "@/lib/server/gamification-http";
import { heartbeat } from "@/lib/server/gamification";

export const POST = (request: Request) => withUser(request, heartbeat);
