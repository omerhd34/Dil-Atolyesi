export const instant = false;

import { GrammarEntryGate } from "@/components/features/grammar/GrammarEntryGate";
import { cookies } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CombinedExerciseAccessGate } from "@/components/features/topics/CombinedExerciseAccessGate";
import { CombinedExerciseHeader } from "@/components/features/topics/CombinedExerciseHeader";
import { TopicContentMissing } from "@/components/features/topics/TopicContentMissing";
import { TopicExercisesView } from "@/components/features/topics/TopicExercisesView";
import { redirect } from "@/i18n/navigation";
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
import { canAccessLevel } from "@/lib/topicAccess";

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
  if (!canAccessLevel(combined.level, passedExams)) {
    redirect({ href: "/grammar", locale });
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-0 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
      <CombinedExerciseAccessGate
        combinedId={combined.id}
        level={combined.level}
      >
        <CombinedExerciseHeader combined={combined} />
        {exercises.length > 0 ? (
          <GrammarEntryGate
            key={combinedExerciseStorageId(combined.id)}
            topicId={combinedExerciseStorageId(combined.id)}
            level={combined.level}
          >
            <TopicExercisesView
              topicId={combinedExerciseStorageId(combined.id)}
              exercises={exercises}
              mixedPractice
            />
          </GrammarEntryGate>
        ) : (
          <TopicContentMissing />
        )}
      </CombinedExerciseAccessGate>
    </div>
  );
}
