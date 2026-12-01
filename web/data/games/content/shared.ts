import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { CEFR_LEVELS, type CefrLevel } from "@/data/grammar/cefrLevel";

export function fillGameLevels<T>(
  packs: Partial<Record<CefrLevel, T[]>>,
): Record<CefrLevel, T[]> {
  return CEFR_LEVELS.reduce(
    (acc, level) => {
      acc[level] = packs[level] ?? [];
      return acc;
    },
    {} as Record<CefrLevel, T[]>,
  );
}

export type GameMcFn = (
  id: string,
  prompt: string,
  options: readonly string[],
  correctIndex: number,
  extras?: {
    hint?: string;
    speakText?: string;
    explanation?: string;
  },
) => MultipleChoiceExercise;

export function gameMcForLevel(level: CefrLevel): GameMcFn {
  return (id, prompt, options, correctIndex, extras) => ({
    id,
    subtopicId: `games-${level}`,
    type: "multiple_choice",
    prompt,
    options: [...options],
    correctIndex,
    ...extras,
  });
}

export function buildMcByLevel(
  packs: Partial<Record<CefrLevel, (mc: GameMcFn) => MultipleChoiceExercise[]>>,
): Record<CefrLevel, MultipleChoiceExercise[]> {
  return CEFR_LEVELS.reduce(
    (acc, level) => {
      const build = packs[level];
      acc[level] = build ? build(gameMcForLevel(level)) : [];
      return acc;
    },
    {} as Record<CefrLevel, MultipleChoiceExercise[]>,
  );
}
