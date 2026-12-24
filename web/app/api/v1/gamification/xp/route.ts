import { withRequestLocale } from "@/lib/server/requestLocale";
import { z } from "zod";
import { fail, withUser } from "@/lib/server/gamification-http";
import { awardXp } from "@/lib/server/gamification";
import { serverT } from "@/lib/server/serverMessages";

const Body = z.object({
  contentKey: z.string().min(1).max(190),
  baseXp: z.number().int().min(1).max(500),
  dailyTask: z.enum(["vocabulary", "grammar", "skills", "game"]).optional(),
});

export const POST = withRequestLocale(async (request: Request) => {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(serverT("common.validationFailed"));
  return withUser(request, (userId) => awardXp(userId, parsed.data));
});
