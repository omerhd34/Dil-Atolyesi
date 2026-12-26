"use client";

import { ArrowDownRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionEntryButton } from "@/components/features/entry/SectionEntryLink";
import { vocabularyCategoryEntry } from "@/lib/sectionEntry/vocabulary";
import { getNextVocabularyCategory } from "@/lib/vocabularyAccess";
import { vocabularyCategoryPath } from "@/lib/vocabularyPaths";
import { useKnownVocabularyWordsQuery } from "@/store/api";

type VocabularyAdjacentNavProps = {
  categoryId: string;
};

export function VocabularyAdjacentNav({
  categoryId,
}: VocabularyAdjacentNavProps) {
  const t = useTranslations("Vocabulary");
  const tTopic = useTranslations("Topic");
  const { data: known, isLoading } = useKnownVocabularyWordsQuery();
  const next = getNextVocabularyCategory(categoryId);

  if (!next) {
    return null;
  }

  const started = known?.words.some((word) => word.categoryId === next.id);

  return (
    <nav
      aria-label={tTopic("topicAdjacentNavAria")}
      className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-6"
    >
      <SectionEntryButton
        entry={vocabularyCategoryEntry(next, started, isLoading)}
        href={vocabularyCategoryPath(next.id)}
        variant="outline"
        size="sm"
        className="gap-1.5"
        aria-label={`${t("nextCategory")}: ${next.title}`}
      >
        {t("nextCategory")}
        <ArrowDownRight className="size-4" aria-hidden />
      </SectionEntryButton>
    </nav>
  );
}
