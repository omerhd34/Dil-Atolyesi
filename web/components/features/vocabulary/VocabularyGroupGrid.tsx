"use client";

import { useTranslations } from "next-intl";
import { StopPath } from "@/components/features/path/StopPath";
import { VOCABULARY_WORD_CLASS_STYLE } from "@/components/features/vocabulary/wordClassStyle";
import type { VocabularyWordClass } from "@/data/vocabulary";
import { useVocabularyStatusQuery } from "@/store/api";
import {
  vocabularyKnownIdsFromStatuses,
  type VocabularyWordGroup,
} from "@/lib/vocabulary/wordGroups";
import { vocabularyGroupEntry } from "@/lib/sectionEntry/vocabulary";
import { vocabularyGroupPath } from "@/lib/vocabularyPaths";

type VocabularyGroupGridProps = {
  categoryId: string;
  wordClass: VocabularyWordClass;
  groups: VocabularyWordGroup[];
  knownWordIds: ReadonlySet<string>;
};

type VocabularyTranslator = ReturnType<typeof useTranslations<"Vocabulary">>;

export function getVocabularyGroupTitle(
  t: VocabularyTranslator,
  wordClass: VocabularyWordClass,
  number: number,
  count: number,
): string {
  const isVerb = wordClass === "verbs";
  const values = {
    count,
    number,
    unit: isVerb ? t("groupUnitVerb") : t("groupUnitWord"),
    unitPlural: isVerb ? t("groupUnitVerbPlural") : t("groupUnitWordPlural"),
  };
  const key = `groupNames.${number}` as const;
  if (t.has(key)) {
    return t(key as "groupNames.1", values);
  }
  return t("groupFallbackName", values);
}

export function VocabularyGroupGrid({
  categoryId,
  wordClass,
  groups,
  knownWordIds,
}: VocabularyGroupGridProps) {
  const t = useTranslations("Vocabulary");
  const { data, isError } = useVocabularyStatusQuery({ categoryId });
  const groupKnownWordIds =
    vocabularyKnownIdsFromStatuses(data?.statuses) ?? knownWordIds;
  const tDashboard = useTranslations("Dashboard");
  const Mark = VOCABULARY_WORD_CLASS_STYLE[wordClass].icon;
  const items = groups.map((group) => {
    const knownCount = group.words.filter((word) =>
      groupKnownWordIds.has(word.id),
    ).length;
    return {
      group,
      knownCount,
      done: knownCount === group.words.length,
    };
  });
  const known = items.reduce((sum, item) => sum + item.knownCount, 0);
  const total = items.reduce((sum, item) => sum + item.group.words.length, 0);

  return (
    <div className="w-full">
      <StopPath
        label={t("groupsAria")}
        anyOrder
        summary={{
          tone: VOCABULARY_WORD_CLASS_STYLE[wordClass].tone,
          mark: <Mark />,
          percent: total > 0 ? Math.round((known / total) * 100) : 0,
          title: tDashboard("pathWordsKnown", { known, total }),
          description: tDashboard("pathWordGroupSummary", {
            count: items.length,
            words: total,
          }),
        }}
        stops={items.map(({ group, knownCount, done }) => ({
          key: String(group.number),
          tone: VOCABULARY_WORD_CLASS_STYLE[wordClass].tone,
          coin: group.number,
          title: getVocabularyGroupTitle(
            t,
            wordClass,
            group.number,
            group.words.length,
          ),
          blurb: group.words.map((word) => word.en).join(", "),
          facts: [
            t("groupKnown", { known: knownCount, total: group.words.length }),
          ],
          href: vocabularyGroupPath(categoryId, group.number),
          entry: vocabularyGroupEntry(
            categoryId,
            group.number,
            knownCount > 0 ||
              group.words.some((word) => Boolean(data?.statuses[word.id])),
            !data && !isError,
          ),
          percent: Math.round((knownCount / group.words.length) * 100),
          started: knownCount > 0,
          done,
          locked: false,
        }))}
      />
    </div>
  );
}
