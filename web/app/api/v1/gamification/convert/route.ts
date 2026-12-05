import { withUser } from "@/lib/server/gamification-http";
import { convertNrg } from "@/lib/server/gamification";

export const POST = (request: Request) => withUser(request, convertNrg);
