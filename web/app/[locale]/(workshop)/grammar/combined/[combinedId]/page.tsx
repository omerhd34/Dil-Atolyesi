export const instant = false;

import { cookies } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CombinedExerciseHeader } from "@/components/features/topics/CombinedExerciseHeader";
import { TopicContentMissing } from "@/components/features/topics/TopicContentMissing";
import { TopicExercisesView } from "@/components/features/topics/TopicExercisesView";
import { TopicGrammarAccessGate } from "@/components/features/topics/TopicGrammarAccessGate";
import { TopicLevelLocked } from "@/components/features/topics/TopicLevelLocked";
import {
  combinedExerciseStorageId,
  getAllCombinedExercises,
  getCombinedExerciseById,
  getCombinedExerciseQuestions,
} from "@/data/combinedExercises";
import {
  LEGACY_PASSED_LEVEL_EXAMS_COOKIES,
  PASSED_LEVEL_EXAMS_COOKIE,
  readPassedLevelExamsFromCookieValues,
} from "@/lib/levelExamStorage";
import { buildCombinedPageMetadata } from "@/lib/server/topicPageMetadata";
import { canAccessLevel, getRequiredLevelToUnlock } from "@/lib/topicAccess";

type PageProps = {
  params: Promise<{ locale: string; combinedId: string }>;
};

export function generateStaticParams() {
  return getAllCombinedExercises().map((combined) => ({
    combinedId: combined.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  "use cache";
  const { locale } = await params;
  return buildCombinedPageMetadata(locale);
}

export default async function CombinedExercisePage({ params }: PageProps) {
  const { locale, combinedId } = await params;
  setRequestLocale(locale);

  const combined = getCombinedExerciseById(combinedId);
  if (!combined) {
    notFound();
  }

  const exercises = getCombinedExerciseQuestions(combined);
  const cookieStore = await cookies();
  const passedExams = readPassedLevelExamsFromCookieValues(
    cookieStore.get(PASSED_LEVEL_EXAMS_COOKIE)?.value,
    ...LEGACY_PASSED_LEVEL_EXAMS_COOKIES.map(
      (name) => cookieStore.get(name)?.value,
    ),
  );
  const unlocked = canAccessLevel(combined.level, passedExams);
  const requiredLevel = getRequiredLevelToUnlock(combined.level);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-0 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
      <CombinedExerciseHeader combined={combined} />
      {!unlocked && requiredLevel ? (
        <TopicLevelLocked
          level={combined.level}
          requiredLevel={requiredLevel}
        />
      ) : exercises.length > 0 ? (
        <TopicGrammarAccessGate
          combinedId={combined.id}
          lockedKind="combined"
          displayIndex={combined.index}
        >
          <TopicExercisesView
            topicId={combinedExerciseStorageId(combined.id)}
            exercises={exercises}
            mixedPractice
          />
        </TopicGrammarAccessGate>
      ) : (
        <TopicContentMissing />
      )}
    </div>
  );
}
