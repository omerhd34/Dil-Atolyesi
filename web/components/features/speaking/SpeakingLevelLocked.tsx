import { getTranslations } from "next-intl/server";
import { Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { SpeakingLevel } from "@/data/speakings/types";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type SpeakingLevelLockedProps = {
  level: SpeakingLevel;
  requiredLevel: SpeakingLevel;
};

export async function SpeakingLevelLocked({
  level,
  requiredLevel,
}: SpeakingLevelLockedProps) {
  const t = await getTranslations("Speaking");

  return (
    <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
      <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
        <Lock className="size-5" aria-hidden />
      </span>
      <h2 className="section-title">
        {<BoldMessageText text={t("levelLockedTitle", { level })} />}
      </h2>
      <p className="page-subtitle mt-0">
        {
          <BoldMessageText
            text={t("levelLockedHint", { level, requiredLevel })}
          />
        }
      </p>
      <ButtonLink href="/speaking" variant="outline">
        {<BoldMessageText text={t("backToSpeaking")} />}
      </ButtonLink>
    </div>
  );
}
