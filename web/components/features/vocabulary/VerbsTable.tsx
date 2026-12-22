"use client";

import { Button } from "@/components/ui/Button";

import {
  ArrowDownAZ,
  ArrowDownWideNarrow,
  ArrowUpAZ,
  ChevronsUpDown,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { EnglishVerb } from "@/data/vocabulary/verbs";
import type {
  VerbListFilter,
  VerbTableSortKey,
} from "@/lib/vocabulary/sortVerbs";
import { VerbFormSpeakButton } from "@/components/features/vocabulary/VerbFormSpeakButton";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

function VerbFormCell({
  form,
  meaning,
}: {
  form: string;
  meaning: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <VerbFormSpeakButton form={form} />
      <div className="flex min-w-0 flex-col items-start gap-1">
        <span
          className="text-[0.95rem] font-semibold leading-tight tracking-tight text-brand-950 dark:text-brand-50"
        >
          {form}
        </span>
        <span
          lang="tr"
          className="inline-flex max-w-full items-center rounded-md border border-sky-200/70 bg-sky-50/80 px-1.5 py-0.5 text-[0.7rem] font-medium leading-tight text-sky-800 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-200"
        >
          {meaning}
        </span>
      </div>
    </div>
  );
}

type VerbsTableProps = {
  verbs: EnglishVerb[];
  listFilter: VerbListFilter;
  sortKey: VerbTableSortKey;
  infinitiveDescending: boolean;
  onSortInfinitive: () => void;
  onSortType: () => void;
};

const headerButtonClassName = cn(
  "interaction-motion inline-flex cursor-pointer items-center gap-1.5 rounded-md px-1 py-0.5 text-left font-semibold",
  "text-foreground hover:text-sky-700 dark:hover:text-sky-200",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/40",
);

const sortIconMutedClassName = "size-4 shrink-0 text-muted-foreground/70";
const sortIconActiveClassName =
  "size-4 shrink-0 text-sky-600 dark:text-sky-300";

export function VerbsTable({
  verbs,
  listFilter,
  sortKey,
  infinitiveDescending,
  onSortInfinitive,
  onSortType,
}: VerbsTableProps) {
  const t = useTranslations("Vocabulary");

  if (verbs.length === 0) {
    return (
      <p className="page-subtitle mt-0">
        {<BoldMessageText text={t("verbsEmptyFilter")} />}
      </p>
    );
  }

  const typeSortable = listFilter === "all";

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm scrollbar-gutter-stable">
      <table className="w-full min-w-130 table-fixed border-collapse text-left text-sm">
        <colgroup>
          <col className="w-[26%] sm:w-[24%]" />
          <col className="w-[26%] sm:w-[24%]" />
          <col className="w-[26%] sm:w-[24%]" />
          <col className="hidden w-[22%] sm:table-column" />
        </colgroup>
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th
              scope="col"
              className="px-4 py-3"
              aria-sort={
                sortKey === "infinitive"
                  ? infinitiveDescending
                    ? "descending"
                    : "ascending"
                  : "none"
              }
            >
              <Button
                variant="unstyled"
                type="button"
                className={headerButtonClassName}
                onClick={onSortInfinitive}
                aria-label={
                  sortKey === "infinitive" && infinitiveDescending
                    ? t("verbsSortInfinitiveDesc")
                    : sortKey === "infinitive"
                      ? t("verbsSortInfinitiveAsc")
                      : t("verbsSortInfinitive")
                }
              >
                <span>
                  {<BoldMessageText text={t("verbsColInfinitive")} />}
                </span>
                {sortKey === "infinitive" ? (
                  infinitiveDescending ? (
                    <ArrowDownAZ
                      className={sortIconActiveClassName}
                      aria-hidden
                    />
                  ) : (
                    <ArrowUpAZ
                      className={sortIconActiveClassName}
                      aria-hidden
                    />
                  )
                ) : (
                  <ChevronsUpDown
                    className={sortIconMutedClassName}
                    aria-hidden
                  />
                )}
              </Button>
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              {<BoldMessageText text={t("verbsColPastSimple")} />}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              {<BoldMessageText text={t("verbsColPastParticiple")} />}
            </th>
            <th
              scope="col"
              className="hidden px-4 py-3 sm:table-cell"
              aria-sort={sortKey === "type" ? "other" : "none"}
            >
              {typeSortable ? (
                <Button
                  variant="unstyled"
                  type="button"
                  className={cn(
                    headerButtonClassName,
                    sortKey === "type" && "text-sky-700 dark:text-sky-200",
                  )}
                  onClick={onSortType}
                  aria-label={t("verbsSortType")}
                  aria-pressed={sortKey === "type"}
                >
                  <span>{<BoldMessageText text={t("verbsColType")} />}</span>
                  {sortKey === "type" ? (
                    <ArrowDownWideNarrow
                      className={sortIconActiveClassName}
                      aria-hidden
                    />
                  ) : (
                    <ChevronsUpDown
                      className={sortIconMutedClassName}
                      aria-hidden
                    />
                  )}
                </Button>
              ) : (
                <span
                  className={cn(
                    headerButtonClassName,
                    "cursor-default hover:text-foreground",
                  )}
                >
                  <span>{<BoldMessageText text={t("verbsColType")} />}</span>
                  <ChevronsUpDown
                    className={cn(sortIconMutedClassName, "invisible")}
                    aria-hidden
                  />
                </span>
              )}
            </th>
          </tr>
        </thead>
        <tbody>
          {verbs.map((verb) => (
            <tr
              key={verb.id}
              className="interaction-motion border-b border-border/80 last:border-0 hover:bg-muted/35"
            >
              <td className="px-4 py-2.5 font-medium text-brand-950 dark:text-brand-50">
                <VerbFormCell form={verb.infinitive} meaning={verb.tr} />
              </td>
              <td className="px-4 py-2.5 text-brand-800 dark:text-brand-200">
                <VerbFormCell
                  form={verb.pastSimple}
                  meaning={verb.trPastSimple}
                />
              </td>
              <td className="px-4 py-2.5 text-brand-800 dark:text-brand-200">
                <VerbFormCell
                  form={verb.pastParticiple}
                  meaning={verb.trPastParticiple}
                />
              </td>
              <td className="hidden px-4 py-2.5 sm:table-cell">
                <Badge
                  variant={verb.regular ? "secondary" : "outline"}
                  className="font-normal"
                >
                  {verb.regular
                    ? t("verbsTypeRegular")
                    : t("verbsTypeIrregular")}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
