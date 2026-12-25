import { z } from "zod";
import { NRG_SPEND_KINDS } from "@/lib/gamification/rules";
import { spendNrg } from "@/lib/server/gamification";
import { fail, withUser } from "@/lib/server/gamification-http";
import { withRequestLocale } from "@/lib/server/requestLocale";
import { serverT } from "@/lib/server/serverMessages";

const Body = z.object({
  kind: z.enum(NRG_SPEND_KINDS).default("answer"),
});

export const POST = withRequestLocale(async (request: Request) => {
  const parsed = Body.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) return fail(serverT("common.validationFailed"));
  return withUser(request, (userId) => spendNrg(userId, parsed.data.kind));
});
