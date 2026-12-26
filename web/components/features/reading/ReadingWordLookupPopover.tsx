"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { VocabularyLookupPopover } from "@/components/features/vocabulary/VocabularyLookupPopover";
import { PopoverTrigger } from "@/components/ui/popover";
import type { ReadingWordLookupResult } from "@/lib/reading/readingWordLookup";
import { READING_WORD_SURFACE_HIGHLIGHT_CLASS } from "@/lib/reading/readingSpeakHighlight";
import { cn } from "@/lib/utils";

type ReadingWordLookupPopoverProps = {
  tokenId: string;
  surface: string;
  lookup: ReadingWordLookupResult | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  emphasize?: boolean;
  wordClassName?: string;
  speakHighlight?: boolean;
  speakHighlightStyle?: CSSProperties;
};

const PROPER_NAME_TRANSLATION = /\((?:isim|soyadı|özel ad|[^)]*\sadı)\)/;

export function ReadingWordLookupPopover({
  tokenId,
  surface,
  lookup,
  open,
  onOpenChange,
  emphasize = false,
  wordClassName,
  speakHighlight = false,
  speakHighlightStyle,
}: ReadingWordLookupPopoverProps) {
  const t = useTranslations("Reading");
  const display = lookup?.display ?? surface;
  const translation = lookup?.tr;

  return (
    <VocabularyLookupPopover
      text={display}
      spoken={display}
      open={open}
      onOpenChange={onOpenChange}
      contextTranslation={translation}
      skipVocabulary={
        translation !== undefined && PROPER_NAME_TRANSLATION.test(translation)
      }
    >
      <PopoverTrigger
        type="button"
        data-btn-motion="off"
        id={tokenId}
        className={cn(
          "cursor-pointer rounded-sm border-0 bg-transparent px-0.5 shadow-none transition-colors",
          "hover:bg-amber-100/90 dark:hover:bg-amber-400/15",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50",
          speakHighlight && READING_WORD_SURFACE_HIGHLIGHT_CLASS,
          open && !speakHighlight && "bg-amber-100 dark:bg-amber-400/20",
          emphasize && "font-semibold text-brand-950 dark:text-brand-50",
          wordClassName,
        )}
        aria-label={t("wordTapAria", { word: display })}
        data-reading-speak-word={speakHighlight ? "" : undefined}
        style={speakHighlight ? speakHighlightStyle : undefined}
      >
        {surface}
      </PopoverTrigger>
    </VocabularyLookupPopover>
  );
}
