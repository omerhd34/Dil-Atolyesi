"use client";

import { useTranslations } from "next-intl";
import {
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  Lock,
  PencilLine,
} from "lucide-react";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Link } from "@/i18n/navigation";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { getCefrLevelBadgeClass } from "@/lib/topicAccess";
import { TopicProgressBadge } from "@/components/features/topics/TopicProgressBadge";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { cn } from "@/lib/utils";
import { skillLevelPath } from "@/lib/cefrPaths";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";
import {
  getAdjacentGrammarTopics,
  getGrammarTopicWorkshopHref,
} from "@/lib/topicNavigation";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  useGrammarExercisesDone,
  useGrammarLessonComplete,
} from "@/hooks/useGrammarLessonComplete";

const lockedTabClassName =
  "inline-flex cursor-not-allowed items-center gap-1.5 px-3 py-2 text-base font-medium text-brand-400/70 dark:text-brand-500";

function tabClassName(active: boolean): string {
  return cn(
    "interaction-motion inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-base",
    active
      ? "font-semibold text-sky-600 dark:text-sky-400"
      : "font-medium text-brand-500 hover:text-sky-700 dark:text-brand-400 dark:hover:text-sky-300",
  );
}

export type TopicSectionNavItem = {
  id: string;
  title: string;
};

type TopicPageHeaderProps = {
  topicId: string;
  title: string;
  titleEng?: string;
  titleEx?: string;
  level: CefrLevel;
  index: number;
  activeTab: "lesson" | "exercises" | "exam";
  sections?: TopicSectionNavItem[];
  isExam?: boolean;
};

function distinctTitleEx(
  title: string,
  titleEng: string | undefined,
  titleEx: string | undefined,
): string | undefined {
  const trimmed = titleEx?.trim();
  if (!trimmed) {
    return undefined;
  }
  const normalize = (value: string) =>
    value.trim().replace(/\s+/g, " ").toLocaleLowerCase("en");
  if (normalize(trimmed) === normalize(title)) {
    return undefined;
  }
  if (titleEng && normalize(trimmed) === normalize(titleEng)) {
    return undefined;
  }
  return trimmed;
}

export function TopicPageHeader({
  topicId,
  title,
  titleEng,
  titleEx,
  level,
  index,
  activeTab,
  sections = [],
  isExam = false,
}: TopicPageHeaderProps) {
  const t = useTranslations("Topic");
  const englishTitle = getDistinctSecondaryTitle(title, titleEng);
  const patternSummary = distinctTitleEx(title, titleEng, titleEx);

  const lessonHref = `/grammar/${topicId}/lesson`;
  const exercisesHref = `/grammar/${topicId}/exercises`;
  const examHref = `/grammar/${topicId}/exam`;
  const showSectionNav = activeTab === "lesson" && sections.length > 1;
  const showTopicExamTab = !isExam;
  const practiceLocked = useGrammarLessonComplete(topicId) === false;
  const exercisesDone = useGrammarExercisesDone(topicId);
  const examLocked = practiceLocked || exercisesDone === false;
  const { previous: previousTopic, next: nextTopic } =
    getAdjacentGrammarTopics(topicId);
  const previousTopicHref = previousTopic
    ? getGrammarTopicWorkshopHref(previousTopic, activeTab)
    : null;
  const nextTopicHref = nextTopic
    ? getGrammarTopicWorkshopHref(nextTopic, "lesson")
    : null;

  return (
    <header className="space-y-4">
      <div className={cn(workshopStickyToolbarRowClassName)}>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <ButtonLink
            href={skillLevelPath("/grammar", level)}
            variant="outline"
            size="sm"
            className="gap-1.5"
          >
            <ArrowUpLeft className="size-4" aria-hidden />
            {<BoldMessageText text={t("backToTopics")} />}
          </ButtonLink>
          {previousTopic && previousTopicHref ? (
            <ButtonLink
              href={previousTopicHref}
              variant="outline"
              size="sm"
              className="gap-1.5"
              aria-label={`${(<BoldMessageText text={t("previousTopic")} />)}: ${previousTopic.title}`}
            >
              <ArrowUpLeft className="size-4 shrink-0" aria-hidden />
              <span className="truncate">
                {<BoldMessageText text={t("previousTopic")} />}
              </span>
            </ButtonLink>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {nextTopic && nextTopicHref ? (
            <ButtonLink
              href={nextTopicHref}
              variant="outline"
              size="sm"
              className="gap-1.5"
              aria-label={`${t("nextTopic")}: ${nextTopic.title}`}
            >
              <span className="truncate">
                {<BoldMessageText text={t("nextTopic")} />}
              </span>
              <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            </ButtonLink>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <p
            className={cn(
              "inline-flex w-fit rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide uppercase",
              getCefrLevelBadgeClass(level),
            )}
          >
            {level}
          </p>
          <p className="inline-flex w-fit rounded-md bg-zinc-500/15 px-2 py-1 text-[11px] font-semibold tracking-wide text-zinc-700 uppercase dark:bg-zinc-400/15 dark:text-zinc-300">
            {isExam ? t("examLabel") : t("topicLabel", { index })}
          </p>
        </div>
        <div className="-my-3 shrink-0">
          <TopicProgressBadge topicId={topicId} />
        </div>
      </div>

      <div className="space-y-1">
        <h1 className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span>{title}</span>
          {englishTitle ? (
            <EnglishTitleMark>{englishTitle}</EnglishTitleMark>
          ) : null}
        </h1>
        {patternSummary ? (
          <p className="text-sm leading-snug text-brand-600 dark:text-brand-300">
            {patternSummary}
          </p>
        ) : null}
      </div>

      {!isExam ? (
        <div className="space-y-3 border-b border-border">
          <nav
            aria-label={t("tabsAria")}
            className="flex flex-wrap items-start gap-x-1 gap-y-0"
          >
            <Link
              href={lessonHref}
              data-slot="button"
              className={tabClassName(activeTab === "lesson")}
              aria-current={activeTab === "lesson" ? "page" : undefined}
            >
              <BookOpen className="size-4" aria-hidden />
              {<BoldMessageText text={t("lesson")} />}
            </Link>
            {practiceLocked ? (
              <span
                className={lockedTabClassName}
                aria-disabled="true"
                title={t("lessonLockedTitle")}
              >
                <Lock className="size-4" aria-hidden />
                {<BoldMessageText text={t("exercises")} />}
              </span>
            ) : (
              <Link
                href={exercisesHref}
                data-slot="button"
                className={tabClassName(activeTab === "exercises")}
                aria-current={activeTab === "exercises" ? "page" : undefined}
              >
                <PencilLine className="size-4" aria-hidden />
                {<BoldMessageText text={t("exercises")} />}
              </Link>
            )}
            {showTopicExamTab && examLocked ? (
              <span
                className={lockedTabClassName}
                aria-disabled="true"
                title={
                  practiceLocked
                    ? t("lessonLockedTitle")
                    : t("exercisesLockedTitle")
                }
              >
                <Lock className="size-4" aria-hidden />
                {<BoldMessageText text={t("topicExamTab")} />}
              </span>
            ) : showTopicExamTab ? (
              <Link
                href={examHref}
                data-slot="button"
                className={tabClassName(activeTab === "exam")}
                aria-current={activeTab === "exam" ? "page" : undefined}
              >
                <ClipboardCheck className="size-4" aria-hidden />
                {<BoldMessageText text={t("topicExamTab")} />}
              </Link>
            ) : null}
          </nav>

          {showSectionNav ? (
            <nav
              aria-label={t("sectionsAria")}
              className="flex flex-wrap gap-2 pb-3"
            >
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#section-${section.id}`}
                  className="inline-flex items-center gap-1 rounded-md bg-brand-100/70 px-2.5 py-1.5 text-xs font-medium text-brand-700 transition-colors hover:bg-sky-500/15 hover:text-brand-950 dark:bg-brand-900/50 dark:text-brand-300 dark:hover:bg-sky-500/20 dark:hover:text-brand-100"
                >
                  {section.title}
                  <ChevronDown className="size-3.5 shrink-0" aria-hidden />
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
