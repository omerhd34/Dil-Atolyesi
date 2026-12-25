import { getTopicContent } from "@/data/grammar";
import { getTopicPracticeExercises } from "@/data/grammar/topicExercises";
import type { ExerciseType } from "@/data/grammar/types";
import {
  resolveMixedTopicTest,
  toTopicTestExercises,
  topicPracticeUsesMixedFormat,
  topicTestUsesMixedFormat,
  resolveTopicExamExercises,
  topicTestUsesErrorCorrectionFormat,
  resolveTopicErrorCorrectionTest,
  topicTestUsesListeningFormat,
  resolveTopicListeningTest,
} from "@/lib/topicExam";
import type { TopicTestPart } from "@/lib/topicExamDraftStorage";

export function availableExerciseTypes(topicId: string): ExerciseType[] {
  const content = getTopicContent(topicId);
  if (!content) {
    return [];
  }

  if (topicPracticeUsesMixedFormat(content)) {
    const types: ExerciseType[] = [];
    const exercises = getTopicPracticeExercises(content);
    if (toTopicTestExercises(exercises).length > 0) {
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

export function availableTestParts(topicId: string): TopicTestPart[] {
  const content = getTopicContent(topicId);
  if (!content) {
    return [];
  }

  if (topicTestUsesListeningFormat(content)) {
    return resolveTopicListeningTest(content).length > 0 ? ["listening"] : [];
  }

  if (topicTestUsesErrorCorrectionFormat(content)) {
    return resolveTopicErrorCorrectionTest(content).length > 0
      ? ["error_correction"]
      : [];
  }

  if (topicTestUsesMixedFormat(content)) {
    return resolveMixedTopicTest(content).length > 0 ? ["mixed"] : [];
  }

  const parts: TopicTestPart[] = [];
  if (resolveTopicExamExercises(content).length > 0) {
    parts.push("multiple_choice");
  }
  return parts;
}
