export const instant = false;
import { GrammarEntryGate } from "@/components/features/grammar/GrammarEntryGate";
import { cookies } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TopicContentMissing } from "@/components/features/topics/TopicContentMissing";
import { TopicExamIntroSkeleton } from "@/components/features/topics/TopicExamIntroSkeleton";
import { TopicExamView } from "@/components/features/topics/TopicExamView";
import { NrgSession } from "@/components/features/nrg/NrgSession";
import { TopicGrammarAccessGate } from "@/components/features/topics/TopicGrammarAccessGate";
import { TopicLevelLocked } from "@/components/features/topics/TopicLevelLocked";
import { TopicAdjacentNav } from "@/components/features/topics/TopicAdjacentNav";
import { TopicPageHeader } from "@/components/features/topics/TopicPageHeader";
import {
  dashboardTopics,
  getDashboardTopicById,
} from "@/data/grammar/dashboardTopics";
import { getTopicContent } from "@/data/grammar";
import { resolveAppLocale } from "@/lib/i18n/appLocale";
import {
  LEGACY_PASSED_LEVEL_EXAMS_COOKIES,
  PASSED_LEVEL_EXAMS_COOKIE,
  readPassedLevelExamsFromCookieValues,
} from "@/lib/levelExamStorage";
import {
  resolveMixedTopicTest,
  resolveTopicErrorCorrectionTest,
  resolveTopicListeningTest,
  resolveTopicExamCrosswords,
  resolveTopicExamExercises,
  resolveTopicExamFillBlanks,
  topicTestUsesErrorCorrectionFormat,
  topicTestUsesListeningFormat,
  topicTestUsesMixedFormat,
} from "@/lib/topicExam";
import { canAccessLevel, getRequiredLevelToUnlock } from "@/lib/topicAccess";

type PageProps = {
  params: Promise<{ locale: string; topicId: string }>;
};

export function generateStaticParams() {
  return dashboardTopics
    .filter((topic) => !topic.isExam)
    .map((topic) => ({ topicId: topic.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, topicId } = await params;
  const t = await getTranslations({ locale, namespace: "Topic" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const topic = getDashboardTopicById(topicId);

  return {
    title: topic
      ? t("examMetaTitle", { title: topic.title })
      : tMeta("pageTitle", { title: t("topicExamTab") }),
  };
}

export default async function TopicExamPage({ params }: PageProps) {
  const { locale, topicId } = await params;
  setRequestLocale(locale);
  const examLocale = resolveAppLocale(locale);

  const topic = getDashboardTopicById(topicId);
  if (!topic || topic.isExam) {
    notFound();
  }

  const content = getTopicContent(topicId);
  const regularTopics = dashboardTopics.filter(
    (item) => item.level === topic.level && !item.isExam,
  );
  const index = regularTopics.findIndex((item) => item.id === topicId) + 1;

  const cookieStore = await cookies();
  const passedExams = readPassedLevelExamsFromCookieValues(
    cookieStore.get(PASSED_LEVEL_EXAMS_COOKIE)?.value,
    ...LEGACY_PASSED_LEVEL_EXAMS_COOKIES.map(
      (name) => cookieStore.get(name)?.value,
    ),
  );
  const unlocked = canAccessLevel(topic.level, passedExams);
  const requiredLevel = getRequiredLevelToUnlock(topic.level);
  const listeningTest =
    content && topicTestUsesListeningFormat(content)
      ? resolveTopicListeningTest(content)
      : [];
  const errorCorrectionTest =
    content &&
    listeningTest.length === 0 &&
    topicTestUsesErrorCorrectionFormat(content)
      ? resolveTopicErrorCorrectionTest(content)
      : [];
  const mixedTest =
    content &&
    listeningTest.length === 0 &&
    errorCorrectionTest.length === 0 &&
    topicTestUsesMixedFormat(content)
      ? resolveMixedTopicTest(content, examLocale)
      : [];
  const testExercises =
    content &&
    listeningTest.length === 0 &&
    mixedTest.length === 0 &&
    errorCorrectionTest.length === 0
      ? resolveTopicExamExercises(content, examLocale)
      : [];
  const examFillBlanks =
    content &&
    listeningTest.length === 0 &&
    mixedTest.length === 0 &&
    errorCorrectionTest.length === 0
      ? resolveTopicExamFillBlanks(content)
      : [];
  const examCrosswords = content ? resolveTopicExamCrosswords(content) : [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-0 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
      <TopicPageHeader
        topicId={topic.id}
        title={topic.title}
        titleEng={topic.titleEng}
        level={topic.level}
        index={index}
        activeTab="exam"
      />
      {!unlocked && requiredLevel ? (
        <TopicLevelLocked level={topic.level} requiredLevel={requiredLevel} />
      ) : content &&
        (listeningTest.length > 0 ||
          errorCorrectionTest.length > 0 ||
          mixedTest.length > 0 ||
          testExercises.length > 0 ||
          examFillBlanks.length > 0 ||
          examCrosswords.length > 0) ? (
        <TopicGrammarAccessGate
          topicId={topic.id}
          lockedKind="topic"
          displayIndex={index}
          requireExercises
          fallback={<TopicExamIntroSkeleton />}
        >
          <GrammarEntryGate
            key={topic.id}
            topicId={topic.id}
            level={topic.level}
          >
            <NrgSession kind="topicExam">
              <TopicExamView
                topicId={topic.id}
                multipleChoice={testExercises}
                fillBlanks={examFillBlanks}
                crosswords={examCrosswords}
                mixedTest={mixedTest}
                listeningTest={listeningTest}
                errorCorrectionTest={errorCorrectionTest}
              />
            </NrgSession>
          </GrammarEntryGate>
        </TopicGrammarAccessGate>
      ) : (
        <TopicContentMissing />
      )}
      <TopicAdjacentNav topicId={topic.id} activeTab="exam" />
    </div>
  );
}
