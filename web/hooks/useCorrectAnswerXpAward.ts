import type { ExerciseType } from "@/data/grammar/types";

export type ExercisePointsScope = {
  topicId?: string;
  vocabularyCategoryId?: string;
  exerciseType: ExerciseType;
  topicQuizPart?: string;
};
