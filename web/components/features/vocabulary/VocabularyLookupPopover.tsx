"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Popover, PopoverContent } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { speakText } from "@/lib/speakText";

const VocabularyLookupCard = dynamic(
  () =>
    import("@/components/features/vocabulary/VocabularyLookupCard").then(
      (module) => module.VocabularyLookupCard,
    ),
  { ssr: false, loading: LookupCardLoading },
);

let latestOpenRequest = 0;

function LookupCardLoading() {
  const t = useTranslations("Vocabulary");
  return (
    <div role="status" aria-label={t("lookupLoading")} className="space-y-3">
      <Skeleton className="h-7 w-28" />
      <Skeleton className="h-5 w-44" />
      <Skeleton className="h-8 w-full" />
    </div>
  );
}

type VocabularyLookupPopoverProps = {
  text: string;
  spoken: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contextTranslation?: string;
  skipVocabulary?: boolean;
  children: ReactNode;
};

export function VocabularyLookupPopover({
  text,
  spoken,
  open,
  onOpenChange,
  contextTranslation,
  skipVocabulary,
  children,
}: VocabularyLookupPopoverProps) {
  async function handleOpenChange(nextOpen: boolean) {
    const request = ++latestOpenRequest;
    if (!nextOpen) {
      onOpenChange(false);
      return;
    }
    speakText(spoken, "en-US");
    if (contextTranslation) {
      onOpenChange(true);
      return;
    }
    const lookup = await import("@/lib/vocabulary/wordLookup").catch(
      () => null,
    );
    if (
      request === latestOpenRequest &&
      lookup &&
      lookup.lookupVocabularyText(text).length > 0
    ) {
      onOpenChange(true);
    }
  }

  return (
    <Popover open={open} onOpenChange={(nextOpen) => void handleOpenChange(nextOpen)}>
      {children}
      <PopoverContent
        side="top"
        align="center"
        sideOffset={10}
        className="z-200 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-border bg-white p-4 text-brand-950 shadow-xl ring-1 ring-black/5 dark:border-brand-700 dark:bg-brand-950 dark:text-brand-50 dark:ring-white/10"
      >
        <VocabularyLookupCard
          text={text}
          contextTranslation={contextTranslation}
          skipVocabulary={skipVocabulary}
        />
      </PopoverContent>
    </Popover>
  );
}
