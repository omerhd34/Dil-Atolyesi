"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, BookPlus } from "lucide-react";
import type { KnownVocabularyWord } from "@/types/api";
import { useVocabularyStore } from "@/store/vocabularyStore";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useVocabularyLearnLimitReached } from "@/components/features/vocabulary/VocabularyLearnQuotaBanner";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { vocabularyCategoryPath } from "@/lib/vocabularyPaths";

type KnownWordRowProps = {
  word: KnownVocabularyWord;
  compact?: boolean;
};

const lockedButtonClassName =
  "cursor-not-allowed border-brand-200 bg-brand-100/80 text-brand-400 opacity-100 hover:bg-brand-100/80 hover:text-brand-400 dark:border-brand-800 dark:bg-brand-900/70 dark:text-brand-500 dark:hover:bg-brand-900/70";

export function KnownWordRow({ word, compact = false }: KnownWordRowProps) {
  const t = useTranslations("Dashboard");
  const setStatus = useVocabularyStore((state) => state.setWordStatus);
  const isLoading = useVocabularyStore((state) => state.isSettingWordStatus);
  const learnLimitReached = useVocabularyLearnLimitReached();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const quotaLocked = mounted && learnLimitReached;
  const relearnDisabled = isLoading || quotaLocked;

  async function handleRelearn() {
    if (relearnDisabled) {
      return;
    }
    try {
      await setStatus({
        categoryId: word.categoryId,
        wordId: word.id,
        status: "LEARNING",
      });
    } catch {}
  }

  return (
    <article className="flex h-full flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/6 px-3 py-2.5 dark:border-emerald-400/15 dark:bg-emerald-400/8">
      <div className="min-w-0">
        <h3 className="font-display text-base font-semibold tracking-tight text-brand-950 dark:text-brand-100">
          {word.en}
        </h3>
        <p className="mt-0.5 text-sm text-brand-600 dark:text-brand-400">
          {word.tr}
        </p>
        {!compact ? (
          <p className="mt-1 text-xs text-brand-500 dark:text-brand-400">
            {word.categoryTitle}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={relearnDisabled}
          title={quotaLocked ? t("knownWordsRelearnLocked") : undefined}
          className={cn(quotaLocked && lockedButtonClassName)}
          onClick={() => {
            void handleRelearn();
          }}
        >
          <BookPlus className="size-3.5" aria-hidden />
          {<BoldMessageText text={t("knownWordsRelearn")} />}
        </Button>
        <ButtonLink
          href={vocabularyCategoryPath(word.categoryId)}
          size="sm"
          variant="outline"
        >
          {<BoldMessageText text={t("knownWordsOpenCategory")} />}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </ButtonLink>
      </div>
    </article>
  );
}
