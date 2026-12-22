"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { VocabularyWordClass } from "@/data/vocabulary";
import { useVocabularyStatusQuery } from "@/store/api";
import {
  ACTIVE_VOCABULARY_GROUP_WINDOW,
  VOCABULARY_GROUP_SIZE,
  isVocabularyGroupUnlocked,
  vocabularyKnownIdsFromStatuses,
  type VocabularyWordGroup,
} from "@/lib/vocabulary/wordGroups";
import { cn } from "@/lib/utils";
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
  const { data } = useVocabularyStatusQuery({ categoryId });
  const groupKnownWordIds =
    vocabularyKnownIdsFromStatuses(data?.statuses) ?? knownWordIds;

  return (
    <div className="w-full space-y-4">
      <div className="space-y-1">
        <h2 className="section-title">{t("groupsTitle")}</h2>
        <p className="page-subtitle mt-0">
          {t("groupsSubtitle", {
            size: VOCABULARY_GROUP_SIZE,
            window: ACTIVE_VOCABULARY_GROUP_WINDOW,
          })}
        </p>
      </div>
      <ul
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        aria-label={t("groupsAria")}
      >
        {groups.map((group) => {
          const knownCount = group.words.filter((word) =>
            groupKnownWordIds.has(word.id),
          ).length;
          const percent = Math.round((knownCount / group.words.length) * 100);
          const isComplete = knownCount === group.words.length;
          const locked = !isVocabularyGroupUnlocked(
            groups,
            group.number,
            groupKnownWordIds,
          );
          const title = getVocabularyGroupTitle(
            t,
            wordClass,
            group.number,
            group.words.length,
          );
          const cardClassName = cn(
            "flex h-full flex-col gap-4 rounded-xl border p-5",
            locked
              ? "cursor-default border-border bg-background/40 opacity-80 dark:bg-brand-950/25"
              : cn(
                  "interaction-motion group",
                  "focus-visible:ring-2 focus-visible:ring-sky-500/40 focus-visible:outline-none",
                  "motion-safe:hover:[transform:translateY(-4px)] motion-safe:active:[transform:translateY(1px)] motion-safe:active:duration-[450ms]",
                  isComplete
                    ? "border-emerald-500/50 bg-emerald-500/10 hover:border-emerald-500/70 hover:bg-emerald-500/15 dark:bg-emerald-950/30"
                    : "border-border bg-background/50 hover:border-sky-500/70 hover:bg-sky-500/5 dark:bg-brand-950/40",
                ),
          );
          const cardBody = (
            <>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-brand-950 dark:text-brand-50">
                  {title}
                </h3>
                {locked ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                    <Lock className="size-3" aria-hidden />
                    {t("groupLocked")}
                  </span>
                ) : null}
              </div>

              <ul className="flex flex-nowrap gap-1.5 overflow-hidden [mask-image:linear-gradient(to_right,black_75%,transparent)]">
                {group.words.map((word) => (
                  <li
                    key={word.id}
                    className="shrink-0 rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-sky-800 dark:bg-sky-400/15 dark:text-sky-200"
                  >
                    {word.en}
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-brand-600 dark:text-brand-300">
                  <span>
                    {t("groupKnown", {
                      known: knownCount,
                      total: group.words.length,
                    })}
                  </span>
                  {locked ? null : (
                    <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300">
                      {t("groupOpen")}
                      <ArrowRight
                        className="interaction-motion size-3.5 motion-safe:group-hover:[transform:translateX(3px)]"
                        aria-hidden
                      />
                    </span>
                  )}
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-brand-100 dark:bg-brand-900">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </>
          );

          return (
            <li key={group.number}>
              {locked ? (
                <div
                  className={cardClassName}
                  aria-disabled="true"
                  aria-label={t("groupLockedTitle", { title })}
                >
                  {cardBody}
                  <p className="sr-only">{t("groupLockedBody")}</p>
                </div>
              ) : (
                <Link
                  href={vocabularyGroupPath(categoryId, group.number)}
                  className={cardClassName}
                >
                  {cardBody}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
