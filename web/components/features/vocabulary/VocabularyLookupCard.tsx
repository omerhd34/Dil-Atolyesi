"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Copy } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { LEVEL_BADGE_CLASS } from "@/components/features/vocabulary/VocabularyWordSearch";
import { Button } from "@/components/ui/Button";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import { speakText } from "@/lib/speakText";
import { cn } from "@/lib/utils";
import {
  lookupVocabularyText,
  type VocabularyLookupEntry,
} from "@/lib/vocabulary/wordLookup";

type VocabularyLookupCardProps = {
  text: string;
  contextTranslation?: string;
  skipVocabulary?: boolean;
};

const CHIP_CLASS =
  "cursor-pointer rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-brand-700 transition-colors hover:bg-sky-500/10 focus-visible:ring-2 focus-visible:ring-sky-500/50 focus-visible:outline-none dark:text-brand-200";

const ACTIVE_CHIP_CLASS =
  "border-sky-500/40 bg-sky-500/15 text-sky-800 dark:text-sky-200";

function TranslationLine({ text }: { text: string }) {
  const t = useTranslations("Reading");

  return (
    <div className="flex items-start justify-between gap-2">
      <p className="text-base font-medium text-sky-600 dark:text-sky-400">
        {text}
      </p>
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        aria-label={t("copyTranslation")}
        onClick={() => {
          navigator.clipboard?.writeText(text).catch(() => undefined);
        }}
      >
        <Copy className="size-4" aria-hidden />
      </Button>
    </div>
  );
}

export function VocabularyLookupCard({
  text,
  contextTranslation,
  skipVocabulary = false,
}: VocabularyLookupCardProps) {
  const t = useTranslations("Vocabulary");
  const td = useTranslations("Dashboard");
  const groups = useMemo(
    () => (skipVocabulary ? [] : lookupVocabularyText(text)),
    [skipVocabulary, text],
  );
  const [groupIndex, setGroupIndex] = useState(0);
  const [entryIndex, setEntryIndex] = useState(0);
  const group = groups[groupIndex];
  const entry = group?.entries[entryIndex];

  if (!group || !entry) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <p className="font-display text-xl font-semibold">{text}</p>
          <SpeakEnglishTitleButton text={text} />
        </div>
        {contextTranslation ? (
          <TranslationLine text={contextTranslation} />
        ) : null}
        <p className="text-xs text-muted-foreground">{t("lookupNotInList")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {groups.length > 1 ? (
        <div
          role="group"
          aria-label={t("lookupWordsAria")}
          className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto border-b border-border pb-3"
        >
          {groups.map((item, index) => (
            <button
              key={item.entries[0].word.id}
              type="button"
              data-btn-motion="off"
              aria-pressed={index === groupIndex}
              className={cn(
                CHIP_CLASS,
                index === groupIndex && ACTIVE_CHIP_CLASS,
              )}
              onClick={() => {
                speakText(item.surface, "en-US");
                setGroupIndex(index);
                setEntryIndex(0);
              }}
            >
              {item.surface}
            </button>
          ))}
        </div>
      ) : null}

      {group.entries.length > 1 ? (
        <div
          role="group"
          aria-label={t("lookupMeaningsAria")}
          className="flex flex-wrap gap-1.5"
        >
          {group.entries.map((item, index) => (
            <button
              key={item.word.id}
              type="button"
              data-btn-motion="off"
              aria-pressed={index === entryIndex}
              className={cn(
                CHIP_CLASS,
                index === entryIndex && ACTIVE_CHIP_CLASS,
              )}
              onClick={() => setEntryIndex(index)}
            >
              {td(`vocabularyWordClasses.${item.category.wordClass}.singular`)}
              {item.category.level ? ` · ${item.category.level}` : ""}
            </button>
          ))}
        </div>
      ) : null}

      <LookupEntry
        key={entry.word.id}
        entry={entry}
        title={group.infinitive ? `to ${entry.word.en}` : entry.word.en}
        contextTranslation={
          groups.length === 1 || !/\s/.test(text.trim())
            ? contextTranslation
            : undefined
        }
      />
    </div>
  );
}

function LookupEntry({
  entry,
  title,
  contextTranslation,
}: {
  entry: VocabularyLookupEntry;
  title: string;
  contextTranslation?: string;
}) {
  const t = useTranslations("Vocabulary");
  const { word, category } = entry;
  const example = word.examples[0];

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="font-display text-xl font-semibold break-words">
              {title}
            </p>
            <SpeakEnglishTitleButton text={title} />
          </div>
          {word.pronunciation ? (
            <p className="text-sm text-brand-500 dark:text-brand-400">
              /{title === word.en ? "" : "tu "}
              {word.pronunciation}/
            </p>
          ) : null}
        </div>
        {category.level ? (
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ring-inset",
              LEVEL_BADGE_CLASS[category.level],
            )}
          >
            {category.level}
          </span>
        ) : null}
      </div>

      <div className="space-y-1">
        <TranslationLine text={word.tr} />
        {contextTranslation && contextTranslation !== word.tr ? (
          <p className="text-sm text-brand-700 dark:text-brand-200">
            <BoldMessageText
              text={t("lookupInThisText", { meaning: contextTranslation })}
            />
          </p>
        ) : null}
      </div>

      <div className="space-y-0.5 border-s-2 border-sky-400/50 ps-2.5 text-sm">
        <p className="text-brand-800 dark:text-brand-100">
          <BoldMessageText text={example.en} />
        </p>
        <p className="text-brand-500 dark:text-brand-400">
          <BoldMessageText text={example.tr} />
        </p>
      </div>

    </div>
  );
}
