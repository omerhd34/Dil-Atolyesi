import type { GameId } from "@/data/games/catalog";

export type GameHintFallbackKey =
  | "sentenceBuild"
  | "sentenceRepair"
  | "tenseFinder"
  | "tenseChanger"
  | "meaningChoice"
  | "translationTraps"
  | "errorHunt"
  | "hangman"
  | "sprint";

export function mcGameHintFallbackKey(gameId: GameId): GameHintFallbackKey {
  switch (gameId) {
    case "tense-finder":
      return "tenseFinder";
    case "tense-changer":
      return "tenseChanger";
    case "meaning-choice":
      return "meaningChoice";
    case "translation-traps":
      return "translationTraps";
    default:
      return "meaningChoice";
  }
}
