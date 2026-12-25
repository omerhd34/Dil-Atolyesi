"use client";

import { Button } from "@/components/ui/Button";

import { useLocale, useTranslations } from "next-intl";
import { TenseCurriculumLevelBadge } from "@/components/features/grammar/TenseCurriculumLevelBadge";
import { TenseLessonLink } from "@/components/features/grammar/TenseLessonLink";
import { TenseTimeline } from "@/components/features/grammar/TenseTimeline";
import { Card } from "@/components/ui/Card";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import {
  ENGLISH_TENSES,
  TENSE_GROUP_ORDER,
  tensesByGroup,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";
import {
  tenseEnglishSpeakText,
  tensePickerBilingualLabels,
} from "@/lib/grammar/tenseBilingualLabels";
import { TENSE_TIMELINE_BY_SLUG } from "@/lib/grammar/tenseTimeline";
import {
  FILTER_CHIP_BUTTON_CLASS,
  SKY_OPTION_HOVER_CLASSES,
  SKY_OPTION_SELECTED_CLASSES,
} from "@/lib/topicAccess";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const TENSE_PICKER_IDLE_CLASS =
  "border-border/60 bg-background/50 text-muted-foreground " +
  SKY_OPTION_HOVER_CLASSES;

type TenseTimelineExplorerProps = {
  selectedSlug: EnglishTenseDefinition["slug"];
  onSelectSlug: (slug: EnglishTenseDefinition["slug"]) => void;
};

export function TenseTimelineExplorer({
  selectedSlug,
  onSelectSlug,
}: TenseTimelineExplorerProps) {
  const locale = useLocale();
  const t = useTranslations("GrammarTenses");
  const tTimeline = useTranslations("GrammarTenses.timeline");

  const selected = ENGLISH_TENSES.find((item) => item.slug === selectedSlug);
  if (!selected) {
    return null;
  }

  const geometry = TENSE_TIMELINE_BY_SLUG[selected.slug];
  const description = tTimeline(geometry.descriptionKey);
  const title = t(selected.titleKey);
  const subtitle = getDistinctSecondaryTitle(title, t(selected.subtitleKey));
  const selectedEnglishSpeak = tenseEnglishSpeakText(
    selected.titleKey,
    selected.subtitleKey,
    locale,
    t,
  );

  return (
    <section aria-labelledby="tense-timeline-selected-heading">
      <Card className="gap-0 overflow-hidden border-border/70 p-0">
        <div className="space-y-5 p-5 sm:p-6">
          <div
            role="radiogroup"
            aria-label={tTimeline("pickerAria")}
            className="space-y-3"
          >
            {TENSE_GROUP_ORDER.map((group) => (
              <div key={group} className="space-y-2">
                <p
                  id={`tense-timeline-picker-${group}`}
                  className="text-[0.65rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase"
                >
                  {<BoldMessageText text={t(`groupShort.${group}`)} />}
                </p>
                <div
                  aria-labelledby={`tense-timeline-picker-${group}`}
                  className="grid grid-cols-1 gap-2 xs:grid-cols-2 lg:grid-cols-4"
                >
                  {tensesByGroup(group).map((tense) => {
                    const active = tense.slug === selectedSlug;
                    const { english: optionEnglish, turkish: optionTurkish } =
                      tensePickerBilingualLabels(
                        tense.titleKey,
                        tense.subtitleKey,
                        locale,
                        t,
                      );
                    const optionSecondary = getDistinctSecondaryTitle(
                      optionEnglish,
                      optionTurkish,
                    );

                    return (
                      <div
                        key={tense.slug}
                        className={cn(
                          FILTER_CHIP_BUTTON_CLASS,
                          "relative h-auto min-h-15 flex-col items-stretch justify-start p-0",
                          "focus-within:ring-3 focus-within:ring-ring/50",
                          active
                            ? SKY_OPTION_SELECTED_CLASSES
                            : TENSE_PICKER_IDLE_CLASS,
                        )}
                      >
                        <Button
                          variant="unstyled"
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className="flex w-full cursor-pointer flex-col items-stretch px-2.5 pt-2 pb-2 text-left focus-visible:outline-none"
                          onClick={() => onSelectSlug(tense.slug)}
                        >
                          <span
                            className="block pe-7 text-xs leading-snug font-medium text-foreground"
                          >
                            {optionEnglish}
                          </span>
                          {optionSecondary ? (
                            <span
                              className={cn(
                                "mt-1 block pe-7 text-[0.7rem] leading-snug font-medium tracking-wide italic",
                                active
                                  ? "text-brand-500 dark:text-brand-400"
                                  : "text-brand-600/70 dark:text-brand-400/70",
                              )}
                            >
                              {optionSecondary}
                            </span>
                          ) : null}
                        </Button>
                        <div className="absolute inset-y-0 right-0.5 z-[2] flex flex-col items-center justify-center">
                          <TenseLessonLink
                            topicId={tense.topicId}
                            title={optionEnglish}
                          />
                          <SpeakEnglishTitleButton
                            text={optionEnglish}
                            className="size-7"
                            iconClassName="size-3.5"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-start justify-between gap-3 border-t border-border/50 pt-5">
            <div className="min-w-0 space-y-1">
              <h2
                id="tense-timeline-selected-heading"
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                {title}
              </h2>
              <div className="flex min-w-0 items-center gap-1">
                {subtitle ? (
                  <p className="text-sm font-medium tracking-wide text-brand-500 italic dark:text-brand-400">
                    {subtitle}
                  </p>
                ) : null}
                <SpeakEnglishTitleButton
                  text={selectedEnglishSpeak}
                  className="relative z-2 shrink-0"
                />
              </div>
            </div>
            <TenseCurriculumLevelBadge
              topicId={selected.topicId}
              size="lg"
              className="shrink-0"
            />
          </div>

          <TenseTimeline
            key={selected.slug}
            anchorPercent={geometry.anchorPercent}
            spanStartPercent={geometry.spanStartPercent}
            spanEndPercent={geometry.spanEndPercent}
            description={description}
          />
        </div>
      </Card>
    </section>
  );
}
