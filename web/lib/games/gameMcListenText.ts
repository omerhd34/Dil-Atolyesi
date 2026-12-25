import type { GameId } from "@/data/games/catalog";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { multipleChoiceSpeakText } from "@/lib/exerciseSpeakText";

export function gameMcListenText(
  gameId: GameId,
  exercise: MultipleChoiceExercise,
): string | null {
  switch (gameId) {
    case "meaning-choice":
      return exercise.options[exercise.correctIndex] ?? null;
    case "reading-headline":
    case "reading-detail":
    case "reading-verify":
      return (
        exercise.prompt.split(/\n\n+/)[0]?.replaceAll("**", "").trim() || null
      );
    default:
      return multipleChoiceSpeakText(exercise);
  }
}
