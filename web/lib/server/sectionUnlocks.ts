import "server-only";
import { sectionUnlockSpendKind } from "@/lib/sectionEntry/scopes";
import { spendNrgOnce } from "@/lib/server/gamification";
import { getPrisma } from "@/lib/server/prisma";
import type { ProgressResetScope } from "@/validators/progress.schema";

export async function listSectionUnlocks(
  userId: string,
): Promise<{ sections: string[] }> {
  const rows = await getPrisma().sectionUnlock.findMany({
    where: { userId },
    select: { sectionKey: true },
  });
  return { sections: rows.map((row) => row.sectionKey) };
}

export function unlockSection(userId: string, sectionKey: string) {
  return spendNrgOnce(userId, sectionUnlockSpendKind(sectionKey), {
    isPaid: async (tx) =>
      (await tx.sectionUnlock.count({ where: { userId, sectionKey } })) > 0,
    markPaid: async (tx) => {
      await tx.sectionUnlock.create({ data: { userId, sectionKey } });
    },
  });
}

export async function deleteSectionUnlocks(
  userId: string,
  scope: ProgressResetScope,
): Promise<void> {
  await getPrisma().sectionUnlock.deleteMany({
    where: {
      userId,
      ...(scope === "all" ? {} : { sectionKey: { startsWith: `${scope}/` } }),
    },
  });
}
