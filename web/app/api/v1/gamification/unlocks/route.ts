import { z } from "zod";
import { SECTION_UNLOCK_KEY_PATTERN } from "@/lib/sectionEntry/scopes";
import { fail, withUser } from "@/lib/server/gamification-http";
import { withRequestLocale } from "@/lib/server/requestLocale";
import { listSectionUnlocks, unlockSection } from "@/lib/server/sectionUnlocks";
import { serverT } from "@/lib/server/serverMessages";

const Body = z.object({
  section: z.string().regex(SECTION_UNLOCK_KEY_PATTERN),
});

export const GET = (request: Request) => withUser(request, listSectionUnlocks);

export const POST = withRequestLocale(async (request: Request) => {
  const parsed = Body.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) return fail(serverT("common.validationFailed"));
  return withUser(request, (userId) =>
    unlockSection(userId, parsed.data.section),
  );
});
