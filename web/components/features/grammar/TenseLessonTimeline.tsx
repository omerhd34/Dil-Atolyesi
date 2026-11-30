"use client";

import { useTranslations } from "next-intl";
import { TenseTimeline } from "@/components/features/grammar/TenseTimeline";
import { Card } from "@/components/ui/Card";
import { getTenseByTopicId } from "@/lib/grammar/tenseAccess";
import { TENSE_TIMELINE_BY_SLUG } from "@/lib/grammar/tenseTimeline";

type TenseLessonTimelineProps = {
  topicId: string;
};

export function TenseLessonTimeline({ topicId }: TenseLessonTimelineProps) {
  const tense = getTenseByTopicId(topicId);
  const tTimeline = useTranslations("GrammarTenses.timeline");

  if (!tense) {
    return null;
  }

  const geometry = TENSE_TIMELINE_BY_SLUG[tense.slug];
  const description = tTimeline(geometry.descriptionKey);

  return (
    <Card className="border-border/60 p-5 sm:p-6">
      <TenseTimeline
        anchorPercent={geometry.anchorPercent}
        spanStartPercent={geometry.spanStartPercent}
        spanEndPercent={geometry.spanEndPercent}
        description={description}
      />
    </Card>
  );
}
