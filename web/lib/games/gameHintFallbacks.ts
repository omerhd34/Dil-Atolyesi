import type { GameId } from "@/data/games/catalog";

export type GameHintFallbackKey =
  | "sentenceBuild"
  | "sentenceRepair"
  | "tenseFinder"
  | "tenseChanger"
  | "meaningChoice"
  | "errorHunt"
  | "hangman"
  | "wordMatch"
  | "definitionFind"
  | "pictureWord"
  | "synonymAntonym"
  | "sprint"
  | "readingHeadline"
  | "listeningCatch"
  | "writingBridge"
  | "speakingMatch";

export function mcGameHintFallbackKey(gameId: GameId): GameHintFallbackKey {
  switch (gameId) {
    case "tense-finder":
      return "tenseFinder";
    case "tense-changer":
      return "tenseChanger";
    case "meaning-choice":
      return "meaningChoice";
    case "reading-headline":
      return "readingHeadline";
    case "listening-catch":
      return "listeningCatch";
    case "writing-bridge":
      return "writingBridge";
    case "speaking-match":
      return "speakingMatch";
    default:
      return "meaningChoice";
  }
}
