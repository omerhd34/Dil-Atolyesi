import { baseSourceKey } from "@/lib/points/completionSourceKey";
import { getPrisma } from "@/lib/server/prisma";

export async function getEarnedXp(
  userId: string,
  scope: string,
): Promise<{ earned: Record<string, number> }> {
  const prefix = `${scope}:`;
  const events = await getPrisma().pointsEvent.findMany({
    where: {
      userId,
      sourceKey: { startsWith: prefix },
    },
    select: { sourceKey: true, amount: true },
  });
  return {
    earned: Object.fromEntries(
      events.map((event) => [
        baseSourceKey(event.sourceKey).slice(prefix.length),
        event.amount,
      ]),
    ),
  };
}
