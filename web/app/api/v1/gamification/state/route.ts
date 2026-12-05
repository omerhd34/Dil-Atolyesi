import { withUser } from "@/lib/server/gamification-http";
import { getState } from "@/lib/server/gamification";

export const GET = (request: Request) => withUser(request, getState);
