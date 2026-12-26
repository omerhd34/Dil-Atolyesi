"use client";

import { useTranslations } from "next-intl";
import { BookA } from "lucide-react";
import { StopPath } from "@/components/features/path/StopPath";
import {
  VOCABULARY_WORD_CLASS_STYLE,
  vocabularyCategoryIcon,
} from "@/components/features/vocabulary/wordClassStyle";
import {
  VOCABULARY_LEVEL_ORDER,
  type VocabularyCategory,
  type VocabularyLevel,
  type VocabularyWordClass,
} from "@/data/vocabulary";
import { useVocabularySectionPercents } from "@/hooks/useVocabularySectionPercents";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import {
  canAccessVocabularyLevel,
  canEnterVocabularyLevel,
  getVocabularyLevelStats,
  getVocabularyWordClassesForLevel,
  isVocabularyCategoryComplete,
} from "@/lib/vocabularyAccess";
import { vocabularyCategoryEntry } from "@/lib/sectionEntry/vocabulary";
import {
  getOnlyVocabularyCategory,
  vocabularyCategoryPath,
  vocabularyLevelPath,
} from "@/lib/vocabularyPaths";

function sumWords(items: readonly { wordCount: number; knownCount: number }[]) {
  const total = items.reduce((sum, item) => sum + item.wordCount, 0);
  const known = items.reduce((sum, item) => sum + item.knownCount, 0);
  return {
    total,
    known,
    percent: total > 0 ? Math.round((known / total) * 100) : 0,
  };
}

export function VocabularyLevelPath({
  knownWordIds,
  placementLevel,
}: {
  knownWordIds: ReadonlySet<string>;
  placementLevel: VocabularyLevel | null;
}) {
  const t = useTranslations("Dashboard");
  const items = VOCABULARY_LEVEL_ORDER.map((level) => {
    const stats = getVocabularyLevelStats(level, knownWordIds);
    return {
      level,
      ...stats,
      done: stats.wordCount > 0 && stats.knownCount === stats.wordCount,
      unlocked: canEnterVocabularyLevel(level, knownWordIds),
    };
  });
  const placementIndex = placementLevel
    ? VOCABULARY_LEVEL_ORDER.indexOf(placementLevel)
    : 0;
  const open = items.filter((item) => item.unlocked && !item.done);
  const current =
    open.find(
      (item) => VOCABULARY_LEVEL_ORDER.indexOf(item.level) >= placementIndex,
    ) ?? open[0];
  const words = sumWords(items);

  return (
    <StopPath
      rowHeight={136}
      currentKey={current?.level}
      summary={{
        tone: "a2",
        mark: <BookA />,
        percent: words.percent,
        title: t("pathWordsKnown", { known: words.known, total: words.total }),
        description: t("pathLevelSectionSummary", {
          levels: items.length,
          sections: items.reduce((sum, item) => sum + item.sectionCount, 0),
          words: words.total,
        }),
      }}
      stops={items.map((item) => ({
        key: item.level,
        tone: item.level.toLowerCase(),
        coin: item.level,
        title: t(`vocabularyLevels.${item.level}.name`),
        facts: [],
        sideFacts: [t("vocabularyLevelWordCount", { count: item.wordCount })],
        href: vocabularyLevelPath(item.level),
        percent: item.percent,
        started: item.knownCount > 0,
        done: item.done,
        locked: !item.unlocked,
      }))}
    />
  );
}

export function VocabularyWordClassPath({
  level,
  knownWordIds,
}: {
  level: VocabularyLevel;
  knownWordIds: ReadonlySet<string>;
}) {
  const t = useTranslations("Dashboard");
  const items = getVocabularyWordClassesForLevel(level).map((wordClass) => {
    const stats = getVocabularyLevelStats(level, knownWordIds, wordClass);
    return {
      wordClass,
      ...stats,
      done: stats.knownCount === stats.wordCount,
      unlocked: canAccessVocabularyLevel(level, knownWordIds, wordClass),
    };
  });
  const words = sumWords(items);

  return (
    <StopPath
      anyOrder
      summary={{
        tone: level.toLowerCase(),
        mark: level,
        percent: words.percent,
        title: t("pathWordsKnown", { known: words.known, total: words.total }),
        description: t("pathWordClassSummary", {
          count: items.length,
          words: words.total,
        }),
      }}
      stops={items.map((item) => {
        const { icon: Icon, tone } =
          VOCABULARY_WORD_CLASS_STYLE[item.wordClass];
        const name = t(`vocabularyWordClasses.${item.wordClass}.name`);
        const only = getOnlyVocabularyCategory(level, item.wordClass);
        return {
          key: item.wordClass,
          tone,
          coin: <Icon className="size-8" strokeWidth={2} aria-hidden />,
          title: name,
          titleEn: getDistinctSecondaryTitle(
            name,
            t(`vocabularyWordClasses.${item.wordClass}.title`),
          ),
          facts: [],
          sideFacts: [t("vocabularyLevelWordCount", { count: item.wordCount })],
          href: vocabularyLevelPath(level, item.wordClass),
          entry: only
            ? vocabularyCategoryEntry(only, item.knownCount > 0)
            : undefined,
          percent: item.percent,
          started: item.knownCount > 0,
          done: item.done,
          locked: !item.unlocked,
        };
      })}
    />
  );
}

export function VocabularyCategoryPath({
  categories,
  wordClass,
  knownWordIds,
  levelUnlocked,
}: {
  categories: readonly VocabularyCategory[];
  wordClass: VocabularyWordClass;
  knownWordIds: ReadonlySet<string>;
  levelUnlocked: boolean;
}) {
  const t = useTranslations("Dashboard");
  const percents = useVocabularySectionPercents(categories, knownWordIds);
  const { tone, icon: Mark } = VOCABULARY_WORD_CLASS_STYLE[wordClass];
  const items = categories.map((category) => {
    const percent = percents[category.id] ?? 0;
    return {
      category,
      Icon: vocabularyCategoryIcon(category, wordClass),
      percent,
      wordCount: category.words.length,
      knownCount: category.words.filter((word) => knownWordIds.has(word.id))
        .length,
      done:
        percent >= 100 || isVocabularyCategoryComplete(category, knownWordIds),
    };
  });
  const words = sumWords(items);

  return (
    <StopPath
      anyOrder
      summary={{
        tone,
        mark: <Mark />,
        percent: words.percent,
        title: t("pathWordsKnown", { known: words.known, total: words.total }),
        description: t("pathSectionSummary", {
          count: items.length,
          words: words.total,
        }),
      }}
      stops={items.map((item) => ({
        key: item.category.id,
        tone,
        coin: <item.Icon className="size-8" strokeWidth={2} aria-hidden />,
        title: item.category.title,
        titleEn: getDistinctSecondaryTitle(
          item.category.title,
          item.category.titleEn,
        ),
        facts: [t("vocabularyLevelWordCount", { count: item.wordCount })],
        href: vocabularyCategoryPath(item.category.id),
        entry: vocabularyCategoryEntry(
          item.category,
          item.percent > 0 || item.knownCount > 0,
        ),
        percent: item.percent,
        started: item.percent > 0 || item.knownCount > 0,
        done: item.done,
        locked: !levelUnlocked,
      }))}
    />
  );
}
