"use client";

import { Button } from "@/components/ui/Button";

import { useTranslations } from "next-intl";
import { BookA, Lock, PencilLine } from "lucide-react";
import { cn } from "@/lib/utils";

export type VocabularyCategoryTab = "words" | "exercises";

type VocabularyCategoryTabsProps = {
  activeTab: VocabularyCategoryTab;
  onChange: (tab: VocabularyCategoryTab) => void;
  exercisesLocked?: boolean;
  title?: string;
};

export function VocabularyCategoryTabs({
  activeTab,
  onChange,
  exercisesLocked = false,
  title,
}: VocabularyCategoryTabsProps) {
  const t = useTranslations("Vocabulary");

  return (
    <div className="flex flex-col gap-2 border-b border-border sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-4">
      {title ? (
        <h2 className="min-w-0 px-3 font-display text-lg font-semibold text-brand-950 dark:text-brand-50">
          {title}
        </h2>
      ) : null}
      <nav aria-label={t("tabsAria")} className="mr-auto flex shrink-0 gap-1">
        {(
          [
            { id: "words", label: t("tabWords"), Icon: BookA },
            { id: "exercises", label: t("tabExercises"), Icon: PencilLine },
          ] as const
        ).map((tab) => {
          const locked = tab.id === "exercises" && exercisesLocked;
          return (
            <Button
              variant="unstyled"
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              disabled={locked}
              title={locked ? t("exercisesLockedTitle") : undefined}
              className={cn(
                "interaction-motion inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-base",
                locked
                  ? "cursor-not-allowed font-medium text-brand-400/70 dark:text-brand-500"
                  : activeTab === tab.id
                    ? "font-semibold text-sky-600 dark:text-sky-400"
                    : "font-medium text-brand-500 hover:text-sky-700 dark:text-brand-400 dark:hover:text-sky-300",
              )}
              aria-current={activeTab === tab.id ? "page" : undefined}
            >
              {locked ? (
                <Lock className="size-4" aria-hidden />
              ) : (
                <tab.Icon className="size-4" aria-hidden />
              )}
              {tab.label}
            </Button>
          );
        })}
      </nav>
    </div>
  );
}
