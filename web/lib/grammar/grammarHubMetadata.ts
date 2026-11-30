import { getTranslations } from "next-intl/server";
import type { GrammarHubId } from "@/lib/grammar/grammarHubIds";

export async function grammarHubMetadata(
  hub: GrammarHubId,
  locale: string,
): Promise<{ title: string }> {
  const t = await getTranslations({ locale, namespace: "GrammarHubs" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t(`${hub}.title`) }),
  };
}
