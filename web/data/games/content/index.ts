import type { GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { GamePack } from "@/data/games/types";
import { sentenceBuildByLevel } from "@/data/games/content/sentence-build";
import { sentenceRepairByLevel } from "@/data/games/content/sentence-repair";
import { tenseFinderByLevel } from "@/data/games/content/tense-finder";
import { tenseChangerByLevel } from "@/data/games/content/tense-changer";
import { meaningChoiceByLevel } from "@/data/games/content/meaning-choice";
import { translationTrapsByLevel } from "@/data/games/content/translation-traps";
import { errorHuntByLevel } from "@/data/games/content/error-hunt";
import { hangmanByLevel } from "@/data/games/content/hangman";
import { sixtySecondSprintByLevel } from "@/data/games/content/sixty-second-sprint";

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
    case "translation-traps":
      return {
        kind: "multiple-choice",
        rounds: translationTrapsByLevel[level],
      };
    case "error-hunt":
      return { kind: "error-hunt", rounds: errorHuntByLevel[level] };
    case "hangman":
      return { kind: "hangman", rounds: hangmanByLevel[level] };
    case "sixty-second-sprint":
      return { kind: "sprint", rounds: sixtySecondSprintByLevel[level] };
    default: {
      const never: never = gameId;
      void never;
      return { kind: "multiple-choice", rounds: [] };
    }
  }
}
