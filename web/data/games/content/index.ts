import type { GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { GamePack } from "@/data/games/types";
import { sentenceBuildByLevel } from "@/data/games/content/sentence-build";
import { sentenceRepairByLevel } from "@/data/games/content/sentence-repair";
import { tenseFinderByLevel } from "@/data/games/content/tense-finder";
import { tenseChangerByLevel } from "@/data/games/content/tense-changer";
import { meaningChoiceByLevel } from "@/data/games/content/meaning-choice";
import { errorHuntByLevel } from "@/data/games/content/error-hunt";
import { hangmanByLevel } from "@/data/games/content/hangman";
import { wordMatchByLevel } from "@/data/games/content/word-match";
import { definitionFindByLevel } from "@/data/games/content/definition-find";
import { pictureWordByLevel } from "@/data/games/content/picture-word";
import { wordWebByLevel } from "@/data/games/content/word-web";
import { readingHeadlineByLevel } from "@/data/games/content/reading-headline";
import { readingDetailByLevel } from "@/data/games/content/reading-detail";
import { readingVerifyByLevel } from "@/data/games/content/reading-verify";
import { listeningCatchMixedRoundsFor } from "@/data/games/content/listening-catch";
import { listeningScribeByLevel } from "@/data/games/content/listening-scribe";
import { listeningVerifyByLevel } from "@/data/games/content/listening-verify";
import { synonymAntonymByLevel } from "./synonym-antonym";

export function buildGamePack(gameId: GameId, level: CefrLevel): GamePack {
  switch (gameId) {
    case "sentence-build":
      return { kind: "word-order", rounds: sentenceBuildByLevel[level] };
    case "sentence-repair":
      return { kind: "multiple-choice", rounds: sentenceRepairByLevel[level] };
    case "tense-finder":
      return { kind: "multiple-choice", rounds: tenseFinderByLevel[level] };
    case "tense-changer":
      return { kind: "multiple-choice", rounds: tenseChangerByLevel[level] };
    case "meaning-choice":
      return { kind: "multiple-choice", rounds: meaningChoiceByLevel[level] };
    case "error-hunt":
      return { kind: "error-hunt", rounds: errorHuntByLevel[level] };
    case "hangman":
      return { kind: "hangman", rounds: hangmanByLevel[level] };
    case "word-match":
      return { kind: "word-match", rounds: wordMatchByLevel[level] };
    case "definition-find":
      return {
        kind: "definition-find",
        rounds: definitionFindByLevel[level],
      };
    case "picture-word":
      return { kind: "picture-word", rounds: pictureWordByLevel[level] };
    case "word-web":
      return { kind: "word-web", rounds: wordWebByLevel[level] };
    case "synonym-antonym":
      return {
        kind: "synonym-antonym",
        rounds: synonymAntonymByLevel[level],
      };
    case "reading-headline":
      return {
        kind: "multiple-choice",
        rounds: readingHeadlineByLevel[level],
      };
    case "reading-detail":
      return {
        kind: "multiple-choice",
        rounds: readingDetailByLevel[level],
      };
    case "reading-verify":
      return {
        kind: "multiple-choice",
        rounds: readingVerifyByLevel[level],
      };
    case "listening-catch":
      return {
        kind: "multiple-choice",
        rounds: listeningCatchMixedRoundsFor(level),
      };
    case "listening-scribe":
      return {
        kind: "listening-scribe",
        rounds: listeningScribeByLevel[level],
      };
    case "listening-verify":
      return {
        kind: "multiple-choice",
        rounds: listeningVerifyByLevel[level],
      };
    default: {
      const never: never = gameId;
      void never;
      return { kind: "multiple-choice", rounds: [] };
    }
  }
}
