"use client";

import { useDeferredValue, useMemo } from "react";
import { useTranslations } from "next-intl";
import {
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Search,
  X,
} from "lucide-react";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import { useVocabularyUiStore } from "@/store/vocabularyUiStore";
import { VOCABULARY_WORD_CLASS_STYLE } from "@/components/features/vocabulary/wordClassStyle";
import {
  VOCABULARY_LEVEL_ORDER,
  type VocabularyLevel,
} from "@/data/vocabulary";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { SectionEntryLink } from "@/components/features/entry/SectionEntryLink";
import { vocabularyGroupEntry } from "@/lib/sectionEntry/vocabulary";
import { groupVocabularyWords } from "@/lib/vocabulary/wordGroups";
import { canAccessVocabularyCategoryByProgress } from "@/lib/vocabularyAccess";
import {
  findVocabularySearchMatch,
  parseVocabularySearchQuery,
  searchVocabularyWords,
  type VocabularySearchEntry,
} from "@/lib/vocabulary/wordSearch";
import { vocabularyGroupPath } from "@/lib/vocabularyPaths";
import { cn } from "@/lib/utils";

type VocabularyWordSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function VocabularyWordSearchInput({
  value,
  onChange,
}: VocabularyWordSearchInputProps) {
  const t = useTranslations("Dashboard");

  return (
    <div role="search" className="glass-input h-12">
      <label htmlFor="vocabulary-word-search" className="sr-only">
        {t("vocabularySearchLabel")}
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-brand-500 dark:text-brand-300"
        aria-hidden
      />
      <input
        id="vocabulary-word-search"
        type="search"
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            onChange("");
          }
        }}
        placeholder={t("vocabularySearchPlaceholder")}
        className="glass-input-control h-12 w-full py-0 pr-12 pl-11 text-base [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          data-btn-motion="off"
          type="button"
          onClick={() => onChange("")}
          aria-label={t("vocabularySearchClear")}
          className="absolute inset-y-0 right-2.5 my-auto inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-brand-600 transition-colors hover:bg-(--glass-3) dark:text-brand-300"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}

type VocabularyWordSearchResultsProps = {
  query: string;
  knownWordIds: ReadonlySet<string>;
};

export function createVocabularyUnlockChecker(
  knownWordIds: ReadonlySet<string>,
) {
  const categoryCache = new Map<string, boolean>();
  return (entry: VocabularySearchEntry): boolean => {
    const { category } = entry;
    let categoryOpen = categoryCache.get(category.id);
    if (categoryOpen === undefined) {
      categoryOpen = canAccessVocabularyCategoryByProgress(
        category.id,
        knownWordIds,
      );
      categoryCache.set(category.id, categoryOpen);
    }
    return categoryOpen;
  };
}

const LEVEL_CHIP_ACTIVE_CLASS: Record<VocabularyLevel, string> = {
  A1: "bg-emerald-600 text-white shadow-emerald-600/30 dark:bg-emerald-500",
  A2: "bg-emerald-600 text-white shadow-emerald-600/30 dark:bg-emerald-500",
  B1: "bg-sky-600 text-white shadow-sky-600/30 dark:bg-sky-500",
  B2: "bg-sky-600 text-white shadow-sky-600/30 dark:bg-sky-500",
  C1: "bg-violet-600 text-white shadow-violet-600/30 dark:bg-violet-500",
  C2: "bg-violet-600 text-white shadow-violet-600/30 dark:bg-violet-500",
};

const LEVEL_DOT_CLASS: Record<VocabularyLevel, string> = {
  A1: "bg-emerald-500",
  A2: "bg-emerald-500",
  B1: "bg-sky-500",
  B2: "bg-sky-500",
  C1: "bg-violet-500",
  C2: "bg-violet-500",
};

const FILTER_CHIP_BASE =
  "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60 disabled:cursor-not-allowed disabled:opacity-40";

const FILTER_CHIP_IDLE =
  "bg-(--glass-2) text-brand-800 shadow-[inset_0_0_0_1px_var(--glass-line)] hover:bg-(--glass-3) dark:text-brand-100";

function FilterCount({ value, active }: { value: number; active: boolean }) {
  return (
    <span
      className={cn(
        "min-w-5 rounded-full px-1.5 text-center text-[0.7rem] leading-5 font-bold tabular-nums",
        active
          ? "bg-white/25 text-current"
          : "bg-brand-500/10 text-brand-600 dark:text-brand-300",
      )}
    >
      {value}
    </span>
  );
}

type VocabularySearchFiltersProps = {
  levels: readonly VocabularyLevel[];
  levelCounts: Record<VocabularyLevel, number>;
  available: number;
  onLevelsChange: (levels: VocabularyLevel[]) => void;
  showLocked: boolean;
  onShowLockedChange: (value: boolean) => void;
};

function VocabularySearchFilters({
  levels,
  levelCounts,
  available,
  onLevelsChange,
  showLocked,
  onShowLockedChange,
}: VocabularySearchFiltersProps) {
  const t = useTranslations("Dashboard");
  const allActive = levels.length === 0;

  function toggleLevel(level: VocabularyLevel) {
    const next = levels.includes(level)
      ? levels.filter((item) => item !== level)
      : [...levels, level];
    onLevelsChange(
      next.length === VOCABULARY_LEVEL_ORDER.length
        ? []
        : VOCABULARY_LEVEL_ORDER.filter((item) => next.includes(item)),
    );
  }

  return (
    <div
      role="toolbar"
      aria-label={t("vocabularySearchFiltersAria")}
      className="workshop-card flex flex-col gap-3 p-2.5 sm:flex-row sm:items-center sm:justify-between sm:p-2.5"
    >
      <div className="flex min-w-0 items-center gap-2">
        <div className="-mx-1 flex min-w-0 items-center gap-1.5 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]">
          <button
            data-btn-motion="off"
            type="button"
            aria-pressed={allActive}
            onClick={() => onLevelsChange([])}
            className={cn(
              FILTER_CHIP_BASE,
              allActive
                ? "bg-brand-800 text-white shadow-md shadow-brand-800/25 dark:bg-brand-200 dark:text-brand-950"
                : FILTER_CHIP_IDLE,
            )}
          >
            {t("vocabularySearchLevelAll")}
            <FilterCount value={available} active={allActive} />
          </button>
          {VOCABULARY_LEVEL_ORDER.map((level) => {
            const active = levels.includes(level);
            const count = levelCounts[level];
            return (
              <button
                data-btn-motion="off"
                key={level}
                type="button"
                aria-pressed={active}
                aria-label={t("vocabularySearchLevelAria", { level, count })}
                disabled={count === 0 && !active}
                onClick={() => toggleLevel(level)}
                className={cn(
                  FILTER_CHIP_BASE,
                  active
                    ? cn("shadow-md", LEVEL_CHIP_ACTIVE_CLASS[level])
                    : FILTER_CHIP_IDLE,
                )}
              >
                {active ? (
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                ) : (
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      LEVEL_DOT_CLASS[level],
                    )}
                    aria-hidden
                  />
                )}
                {level}
                <FilterCount value={count} active={active} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-(--glass-line) pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-2.5">
        <button
          data-btn-motion="off"
          type="button"
          aria-pressed={showLocked}
          aria-label={
            showLocked
              ? t("vocabularySearchLockedToggleOn")
              : t("vocabularySearchLockedToggleOff")
          }
          title={
            showLocked
              ? t("vocabularySearchLockedToggleOn")
              : t("vocabularySearchLockedToggleOff")
          }
          onClick={() => onShowLockedChange(!showLocked)}
          className={cn(
            FILTER_CHIP_BASE,
            "w-9 justify-center px-0",
            showLocked
              ? "bg-amber-500/15 text-amber-800 shadow-[inset_0_0_0_1px_rgb(245_158_11/0.35)] hover:bg-amber-500/25 dark:text-amber-200"
              : FILTER_CHIP_IDLE,
          )}
        >
          {showLocked ? (
            <Eye className="size-4" aria-hidden />
          ) : (
            <EyeOff className="size-4" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}

export function VocabularyWordSearchResults({
  query,
  knownWordIds,
}: VocabularyWordSearchResultsProps) {
  const t = useTranslations("Dashboard");
  const showLocked = useVocabularyUiStore((s) => s.searchShowLocked);
  const setShowLocked = useVocabularyUiStore((s) => s.setSearchShowLocked);
  const levels = useVocabularyUiStore((s) => s.searchLevels);
  const setLevels = useVocabularyUiStore((s) => s.setSearchLevels);
  const deferredQuery = useDeferredValue(query);
  const deferredShowLocked = useDeferredValue(showLocked);
  const deferredLevels = useDeferredValue(levels);
  const isUnlocked = useMemo(
    () => createVocabularyUnlockChecker(knownWordIds),
    [knownWordIds],
  );
  const result = useMemo(
    () =>
      searchVocabularyWords(deferredQuery, {
        include: deferredShowLocked ? undefined : isUnlocked,
        prioritize: deferredShowLocked ? isUnlocked : undefined,
        levels: deferredLevels,
      }),
    [deferredQuery, deferredShowLocked, deferredLevels, isUnlocked],
  );
  const startedGroups = useMemo(() => {
    const started = new Set<string>();
    const categories = new Set(result.entries.map((item) => item.category));
    for (const category of categories) {
      for (const group of groupVocabularyWords(
        category.words,
        category.priority,
      )) {
        if (group.words.some((word) => knownWordIds.has(word.id))) {
          started.add(`${category.id}:${group.number}`);
        }
      }
    }
    return started;
  }, [knownWordIds, result.entries]);
  const trimmed = parseVocabularySearchQuery(deferredQuery).text;
  const pending =
    deferredQuery !== query ||
    deferredShowLocked !== showLocked ||
    deferredLevels !== levels;

  let emptyMessage: string | null = null;
  if (result.total === 0) {
    if (result.hidden > 0) {
      emptyMessage = t("vocabularySearchAllLocked", {
        query: trimmed,
        count: result.hidden,
      });
    } else if (levels.length > 0 && result.available > 0) {
      emptyMessage = t("vocabularySearchEmptyLevel", { query: trimmed });
    } else {
      emptyMessage = t("vocabularySearchEmpty", { query: trimmed });
    }
  }

  return (
    <div className="space-y-3">
      <VocabularySearchFilters
        levels={levels}
        levelCounts={result.levelCounts}
        available={result.available}
        onLevelsChange={setLevels}
        showLocked={showLocked}
        onShowLockedChange={setShowLocked}
      />

      <div
        className={cn("space-y-3 transition-opacity", pending && "opacity-70")}
      >
        {result.total > 0 ? (
          <p
            className="px-1 text-sm text-brand-700 dark:text-brand-200"
            aria-live="polite"
          >
            <BoldMessageText
              text={
                result.total > result.entries.length
                  ? t("vocabularySearchResultLimited", {
                      shown: result.entries.length,
                      count: result.total,
                    })
                  : t("vocabularySearchResultCount", { count: result.total })
              }
            />
            {result.hidden > 0 ? (
              <span className="ml-2 text-brand-500 dark:text-brand-400">
                · {t("vocabularySearchHiddenLocked", { count: result.hidden })}
              </span>
            ) : null}
          </p>
        ) : null}

        {emptyMessage ? (
          <div className="workshop-card flex flex-col items-center gap-3 text-center">
            <p className="page-subtitle mt-0">
              <BoldMessageText text={emptyMessage} />
            </p>
            {result.hidden > 0 ? (
              <button
                data-btn-motion="off"
                type="button"
                onClick={() => setShowLocked(true)}
                className={cn(FILTER_CHIP_BASE, FILTER_CHIP_IDLE)}
              >
                <Eye className="size-4" aria-hidden />
                {t("vocabularySearchShowLocked")}
              </button>
            ) : levels.length > 0 ? (
              <button
                data-btn-motion="off"
                type="button"
                onClick={() => setLevels([])}
                className={cn(FILTER_CHIP_BASE, FILTER_CHIP_IDLE)}
              >
                <X className="size-4" aria-hidden />
                {t("vocabularySearchClearLevels")}
              </button>
            ) : null}
          </div>
        ) : (
          <ul
            className="grid gap-3 md:grid-cols-2"
            aria-label={t("vocabularySearchResultsAria")}
          >
            {result.entries.map((entry) => (
              <li key={`${entry.category.id}:${entry.word.id}`}>
                <VocabularyWordSearchResultItem
                  entry={entry}
                  query={deferredQuery}
                  unlocked={isUnlocked(entry)}
                  known={knownWordIds.has(entry.word.id)}
                  started={startedGroups.has(
                    `${entry.category.id}:${entry.groupNumber}`,
                  )}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export const LEVEL_BADGE_CLASS: Record<VocabularyLevel, string> = {
  A1: "bg-emerald-500/15 text-emerald-800 ring-emerald-500/25 dark:text-emerald-200",
  A2: "bg-emerald-500/15 text-emerald-800 ring-emerald-500/25 dark:text-emerald-200",
  B1: "bg-sky-500/15 text-sky-800 ring-sky-500/25 dark:text-sky-200",
  B2: "bg-sky-500/15 text-sky-800 ring-sky-500/25 dark:text-sky-200",
  C1: "bg-violet-500/15 text-violet-800 ring-violet-500/25 dark:text-violet-200",
  C2: "bg-violet-500/15 text-violet-800 ring-violet-500/25 dark:text-violet-200",
};

function HighlightedText({ text, query }: { text: string; query: string }) {
  const range = findVocabularySearchMatch(text, query);
  if (!range) {
    return <>{text}</>;
  }
  return (
    <>
      {text.slice(0, range.start)}
      <mark className="rounded-[4px] bg-amber-300/45 px-0.5 text-inherit dark:bg-amber-400/30">
        {text.slice(range.start, range.end)}
      </mark>
      {text.slice(range.end)}
    </>
  );
}

function VocabularyWordSearchResultItem({
  entry,
  query,
  unlocked,
  known,
  started,
}: {
  entry: VocabularySearchEntry;
  query: string;
  unlocked: boolean;
  known: boolean;
  started: boolean;
}) {
  const t = useTranslations("Dashboard");
  const { word, category } = entry;
  const level = category.level;
  const style = VOCABULARY_WORD_CLASS_STYLE[category.wordClass];
  const Icon = style.icon;
  const entryPoint = vocabularyGroupEntry(
    category.id,
    entry.groupNumber,
    started,
  );
  const href = `${vocabularyGroupPath(category.id, entry.groupNumber)}?word=${encodeURIComponent(word.id)}`;

  return (
    <article
      className={cn(
        "workshop-card group relative flex h-full gap-4 overflow-hidden p-4 sm:p-5",
        unlocked
          ? "transition-[transform,box-shadow] duration-200 focus-within:ring-2 focus-within:ring-brand-400/60 hover:-translate-y-0.5 hover:shadow-lg"
          : "opacity-75 saturate-50",
      )}
    >
      <span
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: style.ring }}
        aria-hidden
      />

      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-2xl",
          style.iconClass,
        )}
        title={t(`vocabularyWordClasses.${category.wordClass}.name`)}
      >
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="flex items-center gap-1.5 font-display text-xl leading-tight font-semibold tracking-tight text-brand-950 dark:text-brand-50">
              {unlocked ? (
                <SectionEntryLink
                  entry={entryPoint}
                  href={href}
                  className="truncate outline-none after:absolute after:inset-0 after:content-['']"
                >
                  <HighlightedText text={word.en} query={query} />
                </SectionEntryLink>
              ) : (
                <span className="truncate">
                  <HighlightedText text={word.en} query={query} />
                </span>
              )}
              <SpeakEnglishTitleButton
                text={word.en}
                className="relative z-10"
              />
            </h3>
            {word.pronunciation ? (
              <p className="mt-0.5 text-sm text-brand-500 dark:text-brand-400">
                /{word.pronunciation}/
              </p>
            ) : null}
          </div>
          {level ? (
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ring-1 ring-inset",
                LEVEL_BADGE_CLASS[level],
              )}
            >
              {level}
            </span>
          ) : null}
        </div>

        <p className="line-clamp-2 text-[0.95rem] text-brand-800 dark:text-brand-100">
          <HighlightedText text={word.tr} query={query} />
        </p>

        <div className="mt-auto flex items-center gap-3 border-t border-(--glass-line) pt-2.5 text-xs">
          <p className="min-w-0 flex-1 truncate text-brand-600 dark:text-brand-300">
            <span className="font-medium text-brand-800 dark:text-brand-100">
              {t(`vocabularyWordClasses.${category.wordClass}.singular`)}
            </span>
            <span className="mx-1.5 opacity-50">·</span>
            {t("vocabularySearchGroup", { number: entry.groupNumber })}
          </p>
          {known ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">
              <Check className="size-3" strokeWidth={2.5} aria-hidden />
              {t("vocabularySearchKnown")}
            </span>
          ) : null}
          {unlocked ? (
            <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-brand-700 dark:text-brand-200">
              {t("vocabularySearchOpen")}
              <ChevronRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          ) : (
            <span
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 font-medium text-amber-700 dark:text-amber-300"
              title={t("vocabularySearchLockedHint")}
            >
              <Lock className="size-3" aria-hidden />
              {t("vocabularySearchLocked")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
