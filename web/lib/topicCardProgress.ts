import { getTopicContent } from "@/data/grammar";
import { getTopicPracticeExercises } from "@/data/grammar/topicExercises";
import type { ExerciseType } from "@/data/grammar/types";
import { computeExerciseTypeProgress } from "@/lib/exerciseTypeProgress";
import {
  resolveMixedTopicQuiz,
  toTopicQuizExercises,
  topicPracticeUsesMixedFormat,
  topicQuizUsesMixedFormat,
  resolveTopicExamExercises,
  topicQuizUsesErrorCorrectionFormat,
  resolveTopicErrorCorrectionQuiz,
  topicQuizUsesListeningFormat,
  resolveTopicListeningQuiz,
} from "@/lib/topicExam";
import type { TopicQuizPart } from "@/lib/topicExamDraftStorage";
import { setGrammarTopicProgressReader } from "@/lib/points/sectionStudyAward";
import {
  getLessonViewRequiredMs,
  getTopicProgressRecord,
  isTopicExamPassed,
} from "@/lib/topicProgressStorage";

export const TOPIC_LESSON_SHARE = 40;
export const TOPIC_EXERCISES_SHARE = 30;
export const TOPIC_QUIZ_SHARE = 30;

export type TopicProgressWeights = {
  lessonPercent: number;
  exercisesPercent: number;
  quizPercent: number;
  exerciseTypeCount: number;
  quizPartCount: number;
};

function availableExerciseTypes(topicId: string): ExerciseType[] {
  const content = getTopicContent(topicId);
  if (!content) {
    return [];
  }

  if (topicPracticeUsesMixedFormat(content)) {
    const types: ExerciseType[] = [];
    const exercises = getTopicPracticeExercises(content);
    if (toTopicQuizExercises(exercises).length > 0) {
      types.push("mixed");
    }
    if (exercises.some((item) => item.type === "matching")) {
      types.push("matching");
    }
    return types;
  }

  return [
    ...new Set(getTopicPracticeExercises(content).map((item) => item.type)),
  ];
}

function availableQuizParts(topicId: string): TopicQuizPart[] {
  const content = getTopicContent(topicId);
  if (!content) {
    return [];
  }

  if (topicQuizUsesListeningFormat(content)) {
    return resolveTopicListeningQuiz(content).length > 0 ? ["listening"] : [];
  }

  if (topicQuizUsesErrorCorrectionFormat(content)) {
    return resolveTopicErrorCorrectionQuiz(content).length > 0
      ? ["error_correction"]
      : [];
  }

  if (topicQuizUsesMixedFormat(content)) {
    return resolveMixedTopicQuiz(content).length > 0 ? ["mixed"] : [];
  }

  const parts: TopicQuizPart[] = [];
  if (resolveTopicExamExercises(content).length > 0) {
    parts.push("multiple_choice");
  }
  return parts;
}

function lessonPercent(topicId: string): number {
  const requiredMs = getLessonViewRequiredMs(topicId);
  const record = getTopicProgressRecord(topicId);
  if (requiredMs <= 0) {
    return record.lessonViewed ? 100 : 0;
  }

  const viewed = Math.max(0, record.lessonViewMs ?? 0);
  return viewed >= requiredMs ? 100 : 0;
}

function pillarShareFromItemPercents(
  pillarPoints: number,
  itemPercents: readonly number[],
): number {
  if (itemPercents.length === 0) {
    return 0;
  }

  const sharePerItem = pillarPoints / itemPercents.length;
  return itemPercents.reduce((sum, value) => {
    const clamped = Math.min(100, Math.max(0, value));
    return sum + sharePerItem * (clamped / 100);
  }, 0);
}

export function getTopicProgressWeights(topicId: string): TopicProgressWeights {
  const exerciseTypeCount = availableExerciseTypes(topicId).length;
  const quizPartCount = availableQuizParts(topicId).length;
  const hasLesson = getTopicContent(topicId) !== undefined;

  const lessonBase = hasLesson ? TOPIC_LESSON_SHARE : 0;
  const exercisesBase = exerciseTypeCount > 0 ? TOPIC_EXERCISES_SHARE : 0;
  const quizBase = quizPartCount > 0 ? TOPIC_QUIZ_SHARE : 0;
  const baseTotal = lessonBase + exercisesBase + quizBase;
  const scale = baseTotal > 0 ? 100 / baseTotal : 0;

  return {
    lessonPercent: lessonBase * scale,
    exercisesPercent: exercisesBase * scale,
    quizPercent: quizBase * scale,
    exerciseTypeCount,
    quizPartCount,
  };
}

export function topicExerciseTypeWeightPercent(topicId: string): number {
  const { exercisesPercent, exerciseTypeCount } =
    getTopicProgressWeights(topicId);
  if (exerciseTypeCount <= 0) {
    return 0;
  }
  return exercisesPercent / exerciseTypeCount;
}

export function topicQuizPartWeightPercent(topicId: string): number {
  const { quizPercent, quizPartCount } = getTopicProgressWeights(topicId);
  if (quizPartCount <= 0) {
    return 0;
  }
  return quizPercent / quizPartCount;
}

function pointsFromPercent(share: number, percent: number): number {
  const clamped = Math.min(100, Math.max(0, percent));
  return share * (clamped / 100);
}

export function computeDisplayedTopicProgress(topicId: string): number {
  const content = getTopicContent(topicId);
  const record = getTopicProgressRecord(topicId);
  const {
    lessonPercent: lessonShare,
    exercisesPercent,
    quizPercent,
    exerciseTypeCount,
    quizPartCount,
  } = getTopicProgressWeights(topicId);

  const lessonPoints =
    content !== undefined
      ? pointsFromPercent(lessonShare, lessonPercent(topicId))
      : 0;

  const types = availableExerciseTypes(topicId);
  const typeProgress = computeExerciseTypeProgress({
    topicId,
    exercises: content ? getTopicPracticeExercises(content) : [],
    completedTypes: record.completedTypes ?? [],
  });
  const exerciseTypePercents = types.map((type) => typeProgress[type] ?? 0);
  const exercisePoints =
    exerciseTypeCount > 0
      ? pillarShareFromItemPercents(exercisesPercent, exerciseTypePercents)
      : 0;

  const quizPoints =
    quizPartCount > 0 && isTopicExamPassed(topicId) ? quizPercent : 0;

  const total = lessonPoints + exercisePoints + quizPoints;
  return Math.min(100, Math.max(0, Math.round(total)));
}

export function areTopicExercisesComplete(topicId: string): boolean {
  const content = getTopicContent(topicId);
  const types = availableExerciseTypes(topicId);
  if (!content || types.length === 0) {
    return true;
  }
  const typeProgress = computeExerciseTypeProgress({
    topicId,
    exercises: getTopicPracticeExercises(content),
    completedTypes: getTopicProgressRecord(topicId).completedTypes ?? [],
  });
  return types.every((type) => (typeProgress[type] ?? 0) >= 100);
}

setGrammarTopicProgressReader(computeDisplayedTopicProgress);
