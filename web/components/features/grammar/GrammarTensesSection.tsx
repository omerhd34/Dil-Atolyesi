"use client";

import { Clock, Rocket, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { GrammarTenseCard } from "@/components/features/grammar/GrammarTenseCard";
import { RichText } from "@/components/i18n/RichText";
import {
  TENSE_GROUP_ORDER,
  tensesByGroup,
  type TenseGroupId,
} from "@/data/grammar/englishTenses";
import { cn } from "@/lib/utils";

const groupMeta: Record<TenseGroupId, { Icon: typeof Sun; iconClass: string }> =
  {
    present: {
      Icon: Sun,
      iconClass:
        "bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
    },
    past: {
      Icon: Clock,
      iconClass:
        "bg-rose-500/15 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
    },
    future: {
      Icon: Rocket,
      iconClass:
        "bg-violet-500/15 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300",
    },
  };

export function GrammarTensesSection() {
  const t = useTranslations("GrammarTenses");

  return (
    <section aria-labelledby="grammar-tenses-heading" className="space-y-8">
      <div>
        <h1 id="grammar-tenses-heading" className="page-title">
          {t("title")}
        </h1>
        <RichText
          namespace="GrammarTenses"
          messageKey="subtitle"
          as="p"
          className="page-subtitle max-w-none"
        />
      </div>

      {TENSE_GROUP_ORDER.map((group) => {
        const { Icon, iconClass } = groupMeta[group];
        const tenses = tensesByGroup(group);

        return (
          <div key={group} className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl",
                  iconClass,
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h2 className="text-lg font-semibold text-foreground sm:text-xl">
                {t(`group.${group}`)}
              </h2>
            </div>
            <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
              {tenses.map((tense) => (
                <GrammarTenseCard
                  key={tense.slug}
                  tense={tense}
                  groupTone={group}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
