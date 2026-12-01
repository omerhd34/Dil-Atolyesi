import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { fillGameLevels, gameMc } from "@/data/games/content/shared";
import { meaningChoiceByLevel } from "@/data/games/content/meaning-choice";
import { sentenceRepairByLevel } from "@/data/games/content/sentence-repair";
import { tenseFinderByLevel } from "@/data/games/content/tense-finder";

function mixLevelRounds(
  level: keyof typeof meaningChoiceByLevel,
): MultipleChoiceExercise[] {
  return [
    ...meaningChoiceByLevel[level],
    ...sentenceRepairByLevel[level],
    ...tenseFinderByLevel[level],
  ];
}

export const sixtySecondSprintByLevel = fillGameLevels<MultipleChoiceExercise>({
  A1: mixLevelRounds("A1"),
  A2: mixLevelRounds("A2"),
  B1: mixLevelRounds("B1"),
  B2: mixLevelRounds("B2"),
  C1: mixLevelRounds("C1"),
  C2: mixLevelRounds("C2"),
});
