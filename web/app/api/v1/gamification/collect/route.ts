import { withUser } from "@/lib/server/gamification-http";
import { collectNrg } from "@/lib/server/gamification";

export const POST = (request: Request) => withUser(request, collectNrg);
