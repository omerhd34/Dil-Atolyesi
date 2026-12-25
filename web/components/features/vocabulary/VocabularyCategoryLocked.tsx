"use client";

import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  isOnlyVocabularyCategory,
  vocabularyCategoryParentPath,
} from "@/lib/vocabularyPaths";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyCategoryLockedProps = {
  requiredLevel: string | null;
  categoryId: string;
};

export function VocabularyCategoryLocked({
  requiredLevel,
  categoryId,
}: VocabularyCategoryLockedProps) {
  const t = useTranslations("Vocabulary");

  return (
    <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
      <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
        <Lock className="size-5" aria-hidden />
      </span>
      {requiredLevel ? (
        <p className="page-subtitle mt-0">
          {t("levelLockedBody", { requiredLevel })}
        </p>
      ) : null}
      <ButtonLink
        href={vocabularyCategoryParentPath(categoryId)}
        variant="outline"
      >
        <BoldMessageText
          text={t(
            isOnlyVocabularyCategory(categoryId)
              ? "backToWordClasses"
              : "backToVocabulary",
          )}
        />
      </ButtonLink>
    </div>
  );
}
