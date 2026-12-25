"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  BookPlus,
  Check,
  ChevronDown,
  MessageCircle,
  Volume2,
} from "lucide-react";
import type { VocabularyWord } from "@/data/vocabulary";
import type { VocabularyWordStatusValue } from "@/store/api";
import { LanguageFlag } from "@/components/features/vocabulary/LanguageFlag";
import { Button } from "@/components/ui/Button";
import {
  vocabularyListenActivityId,
  type VocabularyStatusActivity,
} from "@/lib/vocabularyActivity";
import { markVocabularyActivity } from "@/lib/vocabularyActivityStorage";
import { speakText } from "@/lib/speakText";
import {
  getHighlightSegments,
  type HighlightLang,
} from "@/lib/vocabulary/highlightTerms";
import {
  getSimilarWords,
  getVocabularyWordElementId,
  scrollToVocabularyWord,
} from "@/lib/vocabulary/similarWords";
import { speakIconButtonClassName } from "@/lib/speakIconButton";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { VocabularyKnowWordQuiz } from "@/components/features/vocabulary/VocabularyKnowWordQuiz";

type VocabularyWordCardProps = {
  word: VocabularyWord;
  categoryId: string;
  categoryWords: VocabularyWord[];
  index: number;
  status?: VocabularyWordStatusValue;
  learnDisabled: boolean;
  isUpdating: boolean;
  onSetStatus: (
    status: VocabularyWordStatusValue | null,
    activity?: VocabularyStatusActivity,
  ) => void;
  onNavigateToWord?: (wordId: string) => void;
};

const lockedButtonClassName =
  "cursor-not-allowed border-brand-200 bg-brand-100/80 text-brand-400 opacity-100 hover:bg-brand-100/80 hover:text-brand-400 dark:border-brand-800 dark:bg-brand-900/70 dark:text-brand-500 dark:hover:bg-brand-900/70";

const vocabSpeakButtonClassName = cn(
  "vocabulary-speak-button inline-flex shrink-0 cursor-pointer items-center justify-center border-0 p-0 leading-none [&_svg]:block [&_svg]:shrink-0 [&_svg]:text-current",
  speakIconButtonClassName,
);

type VocabularySpeakIconButtonProps = {
  className?: string;
  iconClassName?: string;
  ariaLabel: string;
  onClick: () => void;
};

function VocabularySpeakIconButton({
  className,
  iconClassName = "size-4",
  ariaLabel,
  onClick,
}: VocabularySpeakIconButtonProps) {
  return (
    <Button
      variant="unstyled"
      type="button"
      data-btn-motion="off"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(vocabSpeakButtonClassName, className)}
    >
      <Volume2 className={cn(iconClassName, "text-current")} aria-hidden />
    </Button>
  );
}

const highlightStrongClassName =
  "font-semibold text-brand-950 dark:text-brand-50";

function splitMeanings(value: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of value) {
    if (char === "(") depth += 1;
    if (char === ")") depth = Math.max(0, depth - 1);
    if (char === "," && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  parts.push(current);
  const cleaned = parts.map((part) => part.trim()).filter(Boolean);
  return cleaned.length > 0 ? cleaned : [value];
}

function highlightWord(
  sentence: string,
  target: string,
  lang: HighlightLang,
): ReactNode {
  return getHighlightSegments(sentence, target, lang).map((segment, index) =>
    segment.bold ? (
      <strong key={index} className={highlightStrongClassName}>
        {segment.text}
      </strong>
    ) : (
      <span key={index}>{segment.text}</span>
    ),
  );
}

export function VocabularyWordCard({
  word,
  categoryId,
  categoryWords,
  index,
  status,
  learnDisabled,
  isUpdating,
  onSetStatus,
  onNavigateToWord,
}: VocabularyWordCardProps) {
  const t = useTranslations("Vocabulary");
  const [examplesOpen, setExamplesOpen] = useState(true);
  const [knowQuizOpen, setKnowQuizOpen] = useState(false);
  const isKnown = status === "KNOWN";
  const isLearning = status === "LEARNING";
  const knowDisabled = learnDisabled && !isLearning;
  const learnButtonDisabled = isUpdating || learnDisabled;
  const examplesSectionId = `vocab-examples-${word.id}`;
  const similarWords = getSimilarWords(word, categoryWords);
  const similarWordsWithoutLink = similarWords.filter(
    (similar) => !similar.targetWordId,
  );

  function recordListen(target: string) {
    markVocabularyActivity(
      categoryId,
      vocabularyListenActivityId(word.id, target),
    );
  }

  return (
    <>
      <VocabularyKnowWordQuiz
        open={knowQuizOpen}
        onOpenChange={setKnowQuizOpen}
        word={word}
        pool={categoryWords}
        onPassed={() => onSetStatus("KNOWN", "known")}
      />
      <article
        id={getVocabularyWordElementId(word.id)}
        className={cn(
          "scroll-mt-24 flex overflow-hidden rounded-[1.75rem] border bg-white shadow-sm transition-[border-color,box-shadow] duration-200 dark:bg-brand-950/40",
          "hover:shadow-md hover:shadow-brand-900/5 dark:hover:shadow-black/25",
          isKnown && "border-emerald-500/30 dark:border-emerald-400/25",
          isLearning && "border-sky-500/35 dark:border-sky-400/30",
          !status && "border-brand-200/80 dark:border-brand-800/70",
        )}
      >
        <div
          className={cn(
            "flex w-11 shrink-0 items-center justify-center border-r",
            isKnown &&
              "border-emerald-500/20 bg-emerald-500/10 dark:border-emerald-400/20 dark:bg-emerald-400/10",
            isLearning &&
              "border-sky-500/20 bg-sky-500/10 dark:border-sky-400/20 dark:bg-sky-400/10",
            !status &&
              "border-brand-200/70 bg-brand-50 dark:border-brand-800/70 dark:bg-brand-900/50",
          )}
        >
          <span className="-rotate-90 font-display text-sm font-semibold tracking-[0.18em] text-brand-600 tabular-nums dark:text-brand-300">
            {String(index).padStart(2, "0")}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <LanguageFlag
                  code="en"
                  title={t("english")}
                  className="h-4 w-6 shrink-0"
                />
                <h2 className="min-w-0 font-display text-3xl font-semibold tracking-tight break-words text-brand-950 sm:text-4xl dark:text-brand-50">
                  {word.en}
                </h2>
                <VocabularySpeakIconButton
                  className="size-9 rounded-xl bg-sky-500/15 text-sky-700 hover:bg-sky-500/25 dark:bg-sky-400/20 dark:text-sky-200 dark:hover:bg-sky-400/30"
                  ariaLabel={t("speakWord", { word: word.en })}
                  onClick={() => {
                    recordListen("word");
                    speakText(word.en);
                  }}
                />
                {word.partOfSpeech && word.partOfSpeech.length > 0 ? (
                  <span className="flex flex-wrap items-center gap-1">
                    {word.partOfSpeech.map((pos) => (
                      <span
                        key={pos}
                        className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
                      >
                        {pos}
                      </span>
                    ))}
                  </span>
                ) : null}
              </div>

              <div className="flex items-start gap-3">
                <LanguageFlag
                  code="tr"
                  title={t("turkish")}
                  className="mt-2 h-4 w-6 shrink-0"
                />
                <ul className="flex min-w-0 flex-wrap gap-2">
                  {splitMeanings(word.tr).map((meaning, meaningIndex) => (
                    <li
                      key={`${meaning}-${meaningIndex}`}
                      className="rounded-xl border border-rose-500/20 bg-rose-500/8 px-3 py-1 text-base font-medium text-brand-900 sm:text-lg dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-brand-100"
                    >
                      {meaning}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isUpdating || knowDisabled}
                aria-pressed={isKnown}
                className={cn(
                  "rounded-full",
                  isKnown &&
                    !knowDisabled &&
                    "border-transparent! bg-emerald-700! text-white! hover:bg-emerald-700/90! dark:bg-emerald-600! dark:hover:bg-emerald-600/90!",
                  knowDisabled && lockedButtonClassName,
                )}
                onClick={() => {
                  if (knowDisabled) {
                    return;
                  }
                  if (isKnown) {
                    onSetStatus(null);
                    return;
                  }
                  setKnowQuizOpen(true);
                }}
              >
                <Check className="size-3.5" aria-hidden />
                {<BoldMessageText text={t("knowWord")} />}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={learnButtonDisabled}
                aria-pressed={isLearning}
                title={
                  isKnown && !learnDisabled
                    ? t("relearnFromKnownHint")
                    : undefined
                }
                className={cn(
                  "rounded-full",
                  isLearning &&
                    !learnButtonDisabled &&
                    "border-transparent! bg-sky-700! text-white! hover:bg-sky-700/90! dark:bg-sky-600! dark:hover:bg-sky-600/90!",
                  learnButtonDisabled && lockedButtonClassName,
                )}
                onClick={() => {
                  if (learnButtonDisabled) {
                    return;
                  }
                  if (isLearning) {
                    onSetStatus(null);
                    return;
                  }
                  onSetStatus("LEARNING", isKnown ? "relearn" : "learn");
                }}
              >
                <BookPlus className="size-3.5" aria-hidden />
                {isLearning ? t("removeFromNotebook") : t("addToNotebook")}
              </Button>
            </div>
          </div>

          <div>
            <div className="min-w-0 space-y-4">
              {similarWords.length > 0 ? (
                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={t("similarWordsTitle")}
                >
                  {similarWords.map((similar, similarIndex) => {
                    const canNavigate = Boolean(similar.targetWordId);
                    const label = t("similarWordLabel", {
                      word: similar.label,
                    });

                    return (
                      <li
                        key={`${word.id}-similar-${similar.label}`}
                        className="inline-flex items-center gap-2"
                      >
                        {canNavigate ? (
                          <Button
                            variant="unstyled"
                            type="button"
                            onClick={() => {
                              if (!similar.targetWordId) {
                                return;
                              }
                              if (onNavigateToWord) {
                                onNavigateToWord(similar.targetWordId);
                                return;
                              }
                              scrollToVocabularyWord(similar.targetWordId);
                            }}
                            className="inline-flex cursor-pointer items-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/25 dark:bg-emerald-400/15 dark:text-emerald-200 dark:hover:bg-emerald-400/25"
                            aria-label={t("similarWordGoTo", {
                              word: similar.label,
                            })}
                          >
                            {label}
                          </Button>
                        ) : (
                          <span className="inline-flex items-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/15 dark:text-emerald-200">
                            {label}
                          </span>
                        )}
                        <VocabularySpeakIconButton
                          className="size-9 rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:border-emerald-400/25 dark:bg-emerald-400/15 dark:text-emerald-200 dark:hover:bg-emerald-400/25"
                          ariaLabel={t("speakSimilarWord", {
                            word: similar.label,
                          })}
                          onClick={() => {
                            recordListen(`similar:${similarIndex}`);
                            speakText(similar.label);
                          }}
                        />
                      </li>
                    );
                  })}
                </ul>
              ) : null}

              <div className="rounded-[1.35rem] border border-sky-500/15 bg-sky-500/8 px-4 py-3 dark:border-sky-400/15 dark:bg-sky-400/10">
                <Button
                  variant="unstyled"
                  type="button"
                  data-btn-motion="off"
                  onClick={() => setExamplesOpen((open) => !open)}
                  aria-expanded={examplesOpen}
                  aria-controls={examplesSectionId}
                  className="flex w-full cursor-pointer items-center gap-2 text-left"
                >
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-sky-500/15 text-sky-700 dark:bg-sky-400/20 dark:text-sky-200">
                    <MessageCircle className="size-3.5" aria-hidden />
                  </span>
                  <span className="flex-1 text-sm font-semibold text-brand-950 dark:text-brand-100">
                    {<BoldMessageText text={t("examplesTitle")} />}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 text-sky-700 dark:text-sky-200",
                      examplesOpen && "rotate-180",
                    )}
                    aria-hidden
                  />
                </Button>

                {examplesOpen ? (
                  <ul
                      id={examplesSectionId}
                      className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2"
                    >
                    {word.examples.map((example, exampleIndex) => (
                      <li
                        key={`${word.id}-ex-${exampleIndex}`}
                        className="rounded-2xl bg-white/80 px-3.5 py-3 dark:bg-brand-950/45"
                      >
                        <div className="flex items-start gap-2.5">
                          <VocabularySpeakIconButton
                            className="mt-0.5 size-8 rounded-full bg-sky-500/10 text-sky-700 hover:bg-sky-500/15 dark:bg-sky-400/15 dark:text-sky-200"
                            iconClassName="size-3.5"
                            ariaLabel={t("speakExample", {
                              index: exampleIndex + 1,
                            })}
                            onClick={() => {
                              recordListen(`example:${exampleIndex}`);
                              speakText(example.en);
                            }}
                          />
                          <div className="min-w-0 space-y-1">
                            <p className="text-sm leading-relaxed text-brand-800 dark:text-brand-200">
                              {highlightWord(example.tr, word.tr, "tr")}
                            </p>
                            <p className="text-sm leading-relaxed text-brand-500 dark:text-brand-400">
                              {highlightWord(example.en, word.en, "en")}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {similarWordsWithoutLink.length > 0 ? (
                <div
                  className="rounded-[1.35rem] border border-emerald-500/15 bg-emerald-500/8 px-4 py-3 dark:border-emerald-400/15 dark:bg-emerald-400/10"
                  aria-label={t("similarExamplesTitle")}
                >
                  <p className="text-sm font-semibold text-brand-950 dark:text-brand-100">
                    {<BoldMessageText text={t("similarExamplesTitle")} />}
                  </p>
                  <ul className="mt-3 space-y-3">
                    {similarWordsWithoutLink.map((similar) => {
                      const similarIndex = similarWords.findIndex(
                        (item) => item.label === similar.label,
                      );
                      return (
                        <li
                          key={`${word.id}-similar-ex-${similar.label}`}
                          className="rounded-2xl bg-white/80 px-3.5 py-3 dark:bg-brand-950/45"
                        >
                          <div className="flex items-start gap-2.5">
                            <VocabularySpeakIconButton
                              className="mt-0.5 size-8 rounded-full bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:bg-emerald-400/15 dark:text-emerald-200"
                              iconClassName="size-3.5"
                              ariaLabel={t("speakSimilarExample", {
                                word: similar.label,
                              })}
                              onClick={() => {
                                recordListen(`similar-example:${similarIndex}`);
                                speakText(similar.example.en);
                              }}
                            />
                            <div className="min-w-0 space-y-1">
                              <p className="text-xs font-semibold tracking-wide text-emerald-800 uppercase dark:text-emerald-200">
                                {
                                  <BoldMessageText
                                    text={t("similarWordLabel", {
                                      word: similar.label,
                                    })}
                                  />
                                }
                              </p>
                              <p className="text-sm leading-relaxed text-brand-800 dark:text-brand-200">
                                {highlightWord(
                                  similar.example.tr,
                                  similar.labelTr,
                                  "tr",
                                )}
                              </p>
                              <p className="text-sm leading-relaxed text-brand-500 dark:text-brand-400">
                                {highlightWord(
                                  similar.example.en,
                                  similar.label,
                                  "en",
                                )}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
