"use client";

import { Button } from "@/components/ui/Button";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { VocabularyWord } from "@/data/vocabulary";
import { getVocabularyWordElementId } from "@/lib/vocabulary/similarWords";
import { cn } from "@/lib/utils";

function getPrimaryMeaning(tr: string) {
  const firstSense = tr.split("·")[0];
  const withoutLabel = firstSense.replace(/^[^:,]+:\s*/, "");
  return withoutLabel.split(/[,;]/)[0].trim() || tr;
}

type VocabularyWordJumpNavProps = {
  words: VocabularyWord[];
  activeWordId: string;
  onSelect: (wordId: string) => void;
  className?: string;
};

export function VocabularyWordJumpNav({
  words,
  activeWordId,
  onSelect,
  className,
}: VocabularyWordJumpNavProps) {
  const t = useTranslations("Vocabulary");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }

    const maxScroll = node.scrollWidth - node.clientWidth;
    setCanScrollLeft(node.scrollLeft > 4);
    setCanScrollRight(node.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }

    updateScrollState();
    node.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(node);

    return () => {
      node.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      observer.disconnect();
    };
  }, [updateScrollState, words.length]);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }
    const chip = node.querySelector<HTMLElement>(
      `[data-word-id="${CSS.escape(activeWordId)}"]`,
    );
    if (!chip) {
      return;
    }
    const nodeRect = node.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const left =
      node.scrollLeft +
      (chipRect.left - nodeRect.left) -
      (node.clientWidth - chipRect.width) / 2;
    node.scrollTo({ left, behavior: "smooth" });
  }, [activeWordId]);

  const activeIndex = words.findIndex((word) => word.id === activeWordId);
  const canCycle = words.length > 1;

  function selectByOffset(offset: -1 | 1) {
    const base = activeIndex < 0 ? 0 : activeIndex;
    const nextIndex = (base + offset + words.length) % words.length;
    onSelect(words[nextIndex].id);
  }

  if (words.length === 0) {
    return null;
  }

  return (
    <nav
      className={cn(
        "relative rounded-2xl border border-brand-200/70 bg-white/80 py-2 dark:border-brand-800/70 dark:bg-brand-950/40",
        className,
      )}
      aria-label={t("wordJumpNavAria")}
    >
      <div className="relative flex items-center gap-3 px-4">
        <Button
          variant="unstyled"
          type="button"
          onClick={() => selectByOffset(-1)}
          disabled={!canCycle}
          aria-label={t("prevWord")}
          className={cn(
            "word-jump-nav-control inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-brand-200/80 bg-white text-brand-700 shadow-sm dark:border-brand-700 dark:bg-brand-900 dark:text-brand-200",
            "hover:bg-sky-500/10 hover:text-sky-700 dark:hover:bg-sky-400/15 dark:hover:text-sky-300",
            "disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white dark:disabled:hover:bg-brand-900",
            "[&_svg]:text-current",
          )}
        >
          <ChevronLeft className="size-4 text-current" aria-hidden />
        </Button>

        <div className="relative min-w-0 flex-1 overflow-hidden min-h-11">
          <div
            className={cn(
              "interaction-motion pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-white to-transparent dark:from-brand-950/95",
              canScrollLeft ? "opacity-100" : "opacity-0",
            )}
            aria-hidden
          />
          <div
            className={cn(
              "interaction-motion pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-white to-transparent dark:from-brand-950/95",
              canScrollRight ? "opacity-100" : "opacity-0",
            )}
            aria-hidden
          />

          <div
            ref={scrollerRef}
            className="flex min-h-11 snap-x snap-mandatory items-center overflow-x-auto overflow-y-visible scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            <ul className="mx-auto flex w-max flex-nowrap items-center gap-1.5 px-1 py-0">
              {words.map((word, index) => {
                const isActive = word.id === activeWordId;
                return (
                  <li key={word.id} className="shrink-0 snap-start">
                    <Button
                      variant="unstyled"
                      type="button"
                      data-word-id={word.id}
                      onClick={() => onSelect(word.id)}
                      className={cn(
                        "word-jump-nav-chip inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium whitespace-nowrap",
                        isActive
                          ? "bg-sky-600 text-white dark:bg-sky-500"
                          : "bg-brand-100 text-brand-800 hover:bg-sky-500/15 hover:text-sky-700 dark:bg-brand-900 dark:text-brand-200 dark:hover:bg-sky-400/20 dark:hover:text-sky-300",
                      )}
                      aria-controls={getVocabularyWordElementId(word.id)}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        className={cn(
                          "tabular-nums",
                          isActive
                            ? "text-white/80"
                            : "text-brand-500 dark:text-brand-400",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{getPrimaryMeaning(word.tr)}</span>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <Button
          variant="unstyled"
          type="button"
          onClick={() => selectByOffset(1)}
          disabled={!canCycle}
          aria-label={t("nextWord")}
          className={cn(
            "word-jump-nav-control inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-brand-200/80 bg-white text-brand-700 shadow-sm dark:border-brand-700 dark:bg-brand-900 dark:text-brand-200",
            "hover:bg-sky-500/10 hover:text-sky-700 dark:hover:bg-sky-400/15 dark:hover:text-sky-300",
            "disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white dark:disabled:hover:bg-brand-900",
            "[&_svg]:text-current",
          )}
        >
          <ChevronRight className="size-4 text-current" aria-hidden />
        </Button>
      </div>
    </nav>
  );
}
