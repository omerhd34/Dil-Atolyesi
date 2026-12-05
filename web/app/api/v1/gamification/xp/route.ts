import { z } from "zod";
import { fail, withUser } from "@/lib/server/gamification-http";
import { awardXp } from "@/lib/server/gamification";

const Body = z.object({
  contentKey: z.string().min(1).max(190),
  baseXp: z.number().int().min(1).max(500),
  dailyTask: z.enum(["vocabulary", "grammar", "skills", "game"]).optional(),
  activity: z.enum(["quiz", "game", "story"]).optional(),
});

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail("Geçersiz istek");
  return withUser(request, (userId) => awardXp(userId, parsed.data));
}
