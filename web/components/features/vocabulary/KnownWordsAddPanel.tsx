"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Search, X } from "lucide-react";
import type { VocabularyWordClass } from "@/data/vocabulary";
import { Button } from "@/components/ui/Button";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import { VOCABULARY_WORD_CLASS_STYLE } from "@/components/features/dashboard/VocabularyWordClassCard";
import { LEVEL_BADGE_CLASS } from "@/components/features/vocabulary/VocabularyWordSearch";
import { cn } from "@/lib/utils";
import { getVocabularyGroupTitle } from "@/components/features/vocabulary/VocabularyGroupGrid";
import { VocabularyKnowWordQuiz } from "@/components/features/vocabulary/VocabularyKnowWordQuiz";
import { KNOW_WORD_QUIZ_LENGTH } from "@/lib/vocabulary/knowWordQuiz";
import {
  parseVocabularySearchQuery,
  searchVocabularyWords,
  type VocabularySearchEntry,
} from "@/lib/vocabulary/wordSearch";
import { useVocabularyStore } from "@/store/vocabularyStore";
import { getApiErrorCode } from "@/lib/apiClient";
import { markVocabularyActivities } from "@/lib/vocabularyActivityStorage";
import { vocabularyStatusActivityId } from "@/lib/vocabularyActivity";

const KNOWN_WORDS_ADD_RESULT_LIMIT = 12;
const KNOWN_WORDS_ADD_SEARCH_LIMIT = Number.MAX_SAFE_INTEGER;

const WORD_CLASS_ORDER = Object.keys(
  VOCABULARY_WORD_CLASS_STYLE,
) as VocabularyWordClass[];

const FILTER_CHIP_BASE =
  "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60";

const FILTER_CHIP_IDLE =
  "bg-(--glass-2) text-brand-800 shadow-[inset_0_0_0_1px_var(--glass-line)] hover:bg-(--glass-3) dark:text-brand-100";

const FILTER_CHIP_ACTIVE =
  "bg-brand-800 text-white shadow-md shadow-brand-800/25 dark:bg-brand-200 dark:text-brand-950";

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

type KnownWordsAddPanelProps = {
  knownWordIds: ReadonlySet<string>;
};

export function KnownWordsAddPanel({ knownWordIds }: KnownWordsAddPanelProps) {
  const t = useTranslations("Dashboard");
  const tv = useTranslations("Vocabulary");
  const setStatus = useVocabularyStore((state) => state.setWordStatus);
  const [query, setQuery] = useState("");
  const [quizEntry, setQuizEntry] = useState<VocabularySearchEntry | null>(
    null,
  );
  const [quizOpen, setQuizOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [wordClass, setWordClass] = useState<VocabularyWordClass | null>(null);
  const deferredQuery = useDeferredValue(query);
  const search = useMemo(() => {
    const result = searchVocabularyWords(deferredQuery, {
      include: (entry) => !knownWordIds.has(entry.word.id),
      limit: KNOWN_WORDS_ADD_SEARCH_LIMIT,
    });
    return result;
  }, [deferredQuery, knownWordIds]);
  const classCounts = useMemo(() => {
    const counts = new Map<VocabularyWordClass, number>();
    for (const entry of search.entries) {
      const key = entry.category.wordClass;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [search]);
  const activeWordClass =
    wordClass && classCounts.has(wordClass) ? wordClass : null;
  const filteredEntries = useMemo(
    () =>
      activeWordClass
        ? search.entries.filter(
            (entry) => entry.category.wordClass === activeWordClass,
          )
        : search.entries,
    [search, activeWordClass],
  );
  const visibleEntries = filteredEntries.slice(0, KNOWN_WORDS_ADD_RESULT_LIMIT);
  const trimmed = parseVocabularySearchQuery(deferredQuery).text;

  async function handlePassed(entry: VocabularySearchEntry) {
    setErrorMessage(null);
    try {
      await setStatus({
        categoryId: entry.category.id,
        wordId: entry.word.id,
        status: "KNOWN",
      });
      markVocabularyActivities(entry.category.id, [
        vocabularyStatusActivityId(entry.word.id, "known"),
      ]);
    } catch (error) {
      const code = getApiErrorCode(error) ?? undefined;
      setErrorMessage(
        code === "LEARN_PERIOD_LOCKED" || code === "DAILY_LEARN_LIMIT"
          ? t("knownWordsAddLocked")
          : tv("statusError"),
      );
      setQuizOpen(false);
      throw error;
    }
  }

  return (
    <section
      aria-labelledby="known-words-add-heading"
      className="workshop-card space-y-3"
    >
      <div>
        <h2
          id="known-words-add-heading"
          className="font-display text-lg font-semibold text-brand-950 dark:text-brand-50"
        >
          {t("knownWordsAddTitle")}
        </h2>
        <p className="page-subtitle mt-1">
          <BoldMessageText text={t("knownWordsAddSubtitle", { count: KNOW_WORD_QUIZ_LENGTH })} />
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div role="search" className="glass-input h-12 w-full">
          <label htmlFor="known-words-add-search" className="sr-only">
            {t("knownWordsAddSearchLabel")}
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-brand-500 dark:text-brand-300"
            aria-hidden
          />
          <input
            id="known-words-add-search"
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setQuery("");
              }
            }}
            placeholder={t("vocabularySearchPlaceholder")}
            className="glass-input-control h-12 w-full py-0 pr-12 pl-11 text-base [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              data-btn-motion="off"
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("vocabularySearchClear")}
              className="absolute inset-y-0 right-2.5 my-auto inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-brand-600 transition-colors hover:bg-(--glass-3) dark:text-brand-300"
            >
              <X className="size-4" aria-hidden />
            </button>
          ) : null}
        </div>
        {search.entries.length > 0 ? (
          <div
            role="toolbar"
            aria-label={t("knownWordsAddFilterAria")}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              data-btn-motion="off"
              type="button"
              aria-pressed={activeWordClass === null}
              onClick={() => setWordClass(null)}
              className={cn(
                FILTER_CHIP_BASE,
                activeWordClass === null
                  ? FILTER_CHIP_ACTIVE
                  : FILTER_CHIP_IDLE,
              )}
            >
              {t("vocabularySearchLevelAll")}
              <FilterCount
                value={search.entries.length}
                active={activeWordClass === null}
              />
            </button>
            {WORD_CLASS_ORDER.filter((item) => classCounts.has(item)).map(
              (item) => {
                const active = activeWordClass === item;
                const Icon = VOCABULARY_WORD_CLASS_STYLE[item].icon;
                return (
                  <button
                    data-btn-motion="off"
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setWordClass(active ? null : item)}
                    className={cn(
                      FILTER_CHIP_BASE,
                      active ? FILTER_CHIP_ACTIVE : FILTER_CHIP_IDLE,
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden />
                    {t(`vocabularyWordClasses.${item}.name`)}
                    <FilterCount
                      value={classCounts.get(item) ?? 0}
                      active={active}
                    />
                  </button>
                );
              },
            )}
          </div>
        ) : null}
      </div>

      {errorMessage ? (
        <p className="text-sm text-destructive" role="alert">
          {errorMessage}
        </p>
      ) : null}

      {trimmed && search.entries.length === 0 ? (
        <p className="px-1 text-sm text-brand-600 dark:text-brand-300">
          <BoldMessageText text={t("knownWordsAddEmpty", { query: trimmed })} />
        </p>
      ) : null}

      {visibleEntries.length > 0 ? (
        <ul
          className="grid gap-3 md:grid-cols-2"
          aria-label={t("knownWordsAddResultsAria")}
        >
          {visibleEntries.map((entry) => (
            <li key={`${entry.category.id}:${entry.word.id}`}>
              <KnownWordsAddResultItem
                entry={entry}
                onKnow={() => {
                  setErrorMessage(null);
                  setQuizEntry(entry);
                  setQuizOpen(true);
                }}
              />
            </li>
          ))}
        </ul>
      ) : null}

      {filteredEntries.length > visibleEntries.length ? (
        <p className="px-1 text-sm text-brand-600 dark:text-brand-300">
          <BoldMessageText
            text={t("knownWordsAddMore", {
              shown: visibleEntries.length,
              count: filteredEntries.length,
            })}
          />
        </p>
      ) : null}

      {quizEntry ? (
        <VocabularyKnowWordQuiz
          open={quizOpen}
          onOpenChange={setQuizOpen}
          word={quizEntry.word}
          pool={quizEntry.category.words}
          onPassed={() => handlePassed(quizEntry)}
        />
      ) : null}
    </section>
  );
}

function KnownWordsAddResultItem({
  entry,
  onKnow,
}: {
  entry: VocabularySearchEntry;
  onKnow: () => void;
}) {
  const t = useTranslations("Dashboard");
  const tv = useTranslations("Vocabulary");
  const { word, category } = entry;
  const level = category.level;
  const style = VOCABULARY_WORD_CLASS_STYLE[category.wordClass];
  const Icon = style.icon;

  return (
    <article className="group relative flex h-full gap-4 overflow-hidden rounded-2xl border border-(--glass-line) bg-(--glass-2) p-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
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
              <span className="truncate">{word.en}</span>
              <SpeakEnglishTitleButton text={word.en} />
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
          {word.tr}
        </p>

        <div className="mt-auto flex items-center gap-3 border-t border-(--glass-line) pt-3 text-xs">
          <p className="min-w-0 flex-1 truncate text-brand-600 dark:text-brand-300">
            <span className="font-medium text-brand-800 dark:text-brand-100">
              {category.title}
            </span>
            <span className="mx-2 text-brand-300 dark:text-brand-600">|</span>
            {getVocabularyGroupTitle(
              tv,
              category.wordClass,
              entry.groupNumber,
              entry.groups.find((group) => group.number === entry.groupNumber)
                ?.words.length ?? 0,
            )}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="shrink-0 rounded-full border-emerald-600/40! bg-emerald-500/12! font-semibold text-emerald-900! hover:bg-emerald-500/20! dark:border-emerald-400/40! dark:bg-emerald-400/15! dark:text-emerald-100! dark:hover:bg-emerald-400/25!"
            onClick={onKnow}
          >
            <Check className="size-3.5" aria-hidden />
            {tv("knowWord")}
          </Button>
        </div>
      </div>
    </article>
  );
}
