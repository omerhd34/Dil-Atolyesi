"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useVocabularyWordsTimeDone } from "@/hooks/useVocabularyWordsTimeDone";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyExercisesShortcutProps = {
  categoryId: string;
};

export function VocabularyExercisesShortcut({
  categoryId,
}: VocabularyExercisesShortcutProps) {
  const t = useTranslations("Vocabulary");
  const searchParams = useSearchParams();
  const wordsTimeDone = useVocabularyWordsTimeDone(categoryId);

  if (searchParams.get("tab") === "exercises") {
    return (
      <ButtonLink
        href={`/vocabulary/${categoryId}`}
        variant="outline"
        size="sm"
        className="gap-1.5"
      >
        {<BoldMessageText text={t("backToWords")} />}
        <ArrowUpRight className="size-4 shrink-0" aria-hidden />
      </ButtonLink>
    );
  }

  if (wordsTimeDone === null) {
    return null;
  }

  if (wordsTimeDone === false) {
    return (
      <span
        aria-disabled="true"
        title={t("exercisesLockedTitle")}
        className="inline-flex h-8 cursor-not-allowed items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-brand-400/80 dark:text-brand-500"
      >
        <Lock className="size-4 shrink-0" aria-hidden />
        {<BoldMessageText text={t("backToExercises")} />}
      </span>
    );
  }

  return (
    <ButtonLink
      href={`/vocabulary/${categoryId}?tab=exercises`}
      variant="outline"
      size="sm"
      className="gap-1.5"
    >
      {<BoldMessageText text={t("backToExercises")} />}
      <ArrowUpRight className="size-4 shrink-0" aria-hidden />
    </ButtonLink>
  );
}
