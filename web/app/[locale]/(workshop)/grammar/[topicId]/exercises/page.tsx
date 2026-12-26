export const instant = false;

import { GrammarEntryGate } from "@/components/features/grammar/GrammarEntryGate";
import { cookies } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TopicContentMissing } from "@/components/features/topics/TopicContentMissing";
import { NrgSession } from "@/components/features/nrg/NrgSession";
import { TopicExercisesView } from "@/components/features/topics/TopicExercisesView";
import { TopicGrammarAccessGate } from "@/components/features/topics/TopicGrammarAccessGate";
import { TopicLevelLocked } from "@/components/features/topics/TopicLevelLocked";
import { TopicPageHeader } from "@/components/features/topics/TopicPageHeader";
import {
  dashboardTopics,
  getDashboardTopicById,
} from "@/data/grammar/dashboardTopics";
import { getTopicContent } from "@/data/grammar";
import { getTopicPracticeExercises } from "@/data/grammar/topicExercises";
import {
  LEGACY_PASSED_LEVEL_EXAMS_COOKIES,
  PASSED_LEVEL_EXAMS_COOKIE,
  readPassedLevelExamsFromCookieValues,
} from "@/lib/levelExamStorage";
import { buildTopicPageMetadata } from "@/lib/server/topicPageMetadata";
import { canAccessLevel, getRequiredLevelToUnlock } from "@/lib/topicAccess";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ locale: string; topicId: string }>;
};

export function generateStaticParams() {
  return dashboardTopics.map((topic) => ({ topicId: topic.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, topicId } = await params;
  return buildTopicPageMetadata(locale, topicId, "exercises");
}

export default async function TopicExercisesPage({ params }: PageProps) {
  const { locale, topicId } = await params;
  setRequestLocale(locale);

  const topic = getDashboardTopicById(topicId);
  if (!topic) {
    notFound();
  }

  const content = getTopicContent(topicId);
  const regularTopics = dashboardTopics.filter(
    (item) => item.level === topic.level && !item.isExam,
  );
  const index = topic.isExam
    ? regularTopics.length + 1
    : regularTopics.findIndex((item) => item.id === topicId) + 1;

  const cookieStore = await cookies();
  const passedExams = readPassedLevelExamsFromCookieValues(
    cookieStore.get(PASSED_LEVEL_EXAMS_COOKIE)?.value,
    ...LEGACY_PASSED_LEVEL_EXAMS_COOKIES.map(
      (name) => cookieStore.get(name)?.value,
    ),
  );
  const unlocked = canAccessLevel(topic.level, passedExams);
  const requiredLevel = getRequiredLevelToUnlock(topic.level);

  return (
    <div className={cn(
        "mx-auto w-full max-w-7xl px-4 pt-0 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8",
        topic.isExam ? "space-y-3" : "space-y-8",
      )}>
      <TopicPageHeader
        topicId={topic.id}
        title={topic.title}
        titleEng={topic.titleEng}
        level={topic.level}
        index={index}
        activeTab="exercises"
        isExam={Boolean(topic.isExam)}
      />
      {!unlocked && requiredLevel ? (
        <TopicLevelLocked level={topic.level} requiredLevel={requiredLevel} />
      ) : content ? (
        <TopicGrammarAccessGate
          topicId={topic.id}
          lockedKind={topic.isExam ? "levelExam" : "topic"}
          displayIndex={topic.isExam ? undefined : index}
        >
          <GrammarEntryGate
            key={topic.id}
            topicId={topic.id}
            level={topic.level}
          >
            <NrgSession kind="exercise">
              <TopicExercisesView
                topicId={topic.id}
                exercises={getTopicPracticeExercises(content)}
                isExam={Boolean(topic.isExam)}
                level={topic.level}
              />
            </NrgSession>
          </GrammarEntryGate>
        </TopicGrammarAccessGate>
      ) : (
        <TopicContentMissing />
      )}
    </div>
  );
}
