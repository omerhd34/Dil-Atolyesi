"use client";

import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import type { VocabularyLevel } from "@/data/vocabulary";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ACTIVE_VOCABULARY_WINDOW } from "@/lib/vocabularyAccess";
import { vocabularyCategoryParentPath } from "@/lib/vocabularyPaths";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyCategoryLockedProps = {
  index: number;
  reason?: "level" | "window";
  requiredLevel?: string | null;
  level?: VocabularyLevel | null;
  categoryId: string;
};

export function VocabularyCategoryLocked({
  index,
  reason = "window",
  requiredLevel,
  level,
  categoryId,
}: VocabularyCategoryLockedProps) {
  const t = useTranslations("Vocabulary");

  return (
    <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
      <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
        <Lock className="size-5" aria-hidden />
      </span>
      <h2 className="section-title">
        {reason === "level" && level
          ? t("levelLockedTitle", { level })
          : t("categoryLockedTitle", { index })}
      </h2>
      <p className="page-subtitle mt-0">
        {reason === "level" && requiredLevel && level
          ? t("levelLockedBody", { level, requiredLevel })
          : t("categoryLockedBody", { window: ACTIVE_VOCABULARY_WINDOW })}
      </p>
      <ButtonLink
        href={vocabularyCategoryParentPath(categoryId)}
        variant="outline"
      >
        {<BoldMessageText text={t("backToVocabulary")} />}
      </ButtonLink>
    </div>
  );
}
