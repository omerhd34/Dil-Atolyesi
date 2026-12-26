"use client";

import { ArrowRight, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionEntryButton } from "@/components/features/entry/SectionEntryLink";
import { useGrammarTopicLocked } from "@/hooks/useGrammarTopicLocked";
import { grammarTopicEntry } from "@/lib/sectionEntry/grammar";
import { speakIconButtonClasses } from "@/lib/speakIconButton";

type TenseLessonLinkProps = {
  topicId: string;
  title: string;
};

export function TenseLessonLink({ topicId, title }: TenseLessonLinkProps) {
  const t = useTranslations("GrammarTenses");
  const tDashboard = useTranslations("Dashboard");
  const locked = useGrammarTopicLocked(topicId);

  if (locked) {
    return (
      <span
        role="img"
        aria-label={`${title}: ${tDashboard("locked")}`}
        title={tDashboard("locked")}
        className="flex size-7 shrink-0 cursor-not-allowed items-center justify-center text-muted-foreground/70"
      >
        <Lock className="size-3.5" aria-hidden />
      </span>
    );
  }

  return (
    <SectionEntryButton
      entry={grammarTopicEntry(topicId)}
      href={`/grammar/${topicId}/lesson`}
      variant="ghost"
      size="icon-sm"
      data-btn-motion="off"
      className={speakIconButtonClasses("size-7 shrink-0")}
      aria-label={t("openLessonAria", { title })}
    >
      <ArrowRight className="size-3.5" aria-hidden />
    </SectionEntryButton>
  );
}
