"use client";

import { useMemo } from "react";
import type { GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { GamePack } from "@/data/games/types";
import { buildGamePack } from "@/data/games/content";
import { limitGamePackRounds } from "@/lib/games/limitGameSessionRounds";
import { GameErrorHuntSession } from "@/components/features/games/grammar/GameErrorHuntSession";
import { GameHangmanSession } from "@/components/features/games/vocabulary/GameHangmanSession";
import { GameWordMatchSession } from "@/components/features/games/vocabulary/GameWordMatchSession";
import { GameDefinitionFindSession } from "@/components/features/games/vocabulary/GameDefinitionFindSession";
import { GamePictureWordSession } from "@/components/features/games/vocabulary/GamePictureWordSession";
import { GameWordWebSession } from "@/components/features/games/vocabulary/GameWordWebSession";
import { GameMcSessionContainer } from "@/components/features/games/shared/mc/GameMcSessionContainer";
import { GameSentenceRepairSession } from "@/components/features/games/grammar/GameSentenceRepairSession";
import { GameSprintSession } from "@/components/features/games/shared/GameSprintSession";
import { GameWordOrderSession } from "@/components/features/games/grammar/GameWordOrderSession";
import { GameListeningScribeSession } from "@/components/features/games/listening/GameListeningScribeSession";
import { GameSynonymAntonymSession } from "../vocabulary/GameSynonymAntonymSession";

const MC_GAME_IDS = new Set<GameId>([
  "tense-finder",
  "tense-changer",
  "meaning-choice",
  "reading-headline",
  "reading-detail",
  "reading-verify",
  "listening-catch",
  "listening-verify",
]);

type GameSessionPlayerProps = {
  gameId: GameId;
  level: CefrLevel;
};

function renderPack(pack: GamePack, gameId: GameId) {
  switch (pack.kind) {
    case "listening-scribe":
      return <GameListeningScribeSession rounds={pack.rounds} />;
    case "word-order":
      return (
        <GameWordOrderSession
          rounds={pack.rounds}
          stepPromptKey="wordOrderBuildPrompt"
        />
      );
    case "multiple-choice":
      if (gameId === "sentence-repair") {
        return <GameSentenceRepairSession rounds={pack.rounds} />;
      }
      if (MC_GAME_IDS.has(gameId)) {
        return <GameMcSessionContainer gameId={gameId} rounds={pack.rounds} />;
      }
      return null;
    case "error-hunt":
      return <GameErrorHuntSession rounds={pack.rounds} />;
    case "hangman":
      return <GameHangmanSession rounds={pack.rounds} />;
    case "word-match":
      return <GameWordMatchSession rounds={pack.rounds} />;
    case "definition-find":
      return <GameDefinitionFindSession rounds={pack.rounds} />;
    case "picture-word":
      return <GamePictureWordSession rounds={pack.rounds} />;
    case "word-web":
      return <GameWordWebSession rounds={pack.rounds} />;
    case "synonym-antonym":
      return <GameSynonymAntonymSession rounds={pack.rounds} />;
    case "sprint":
      return <GameSprintSession rounds={pack.rounds} />;
    default: {
      const never: never = pack;
      void never;
      return null;
    }
  }
}

export function GameSessionPlayer({ gameId, level }: GameSessionPlayerProps) {
  const pack = useMemo(
    () => limitGamePackRounds(buildGamePack(gameId, level)),
    [gameId, level],
  );

  if (
    pack.rounds.length === 0 &&
    pack.kind !== "multiple-choice" &&
    pack.kind !== "sprint" &&
    pack.kind !== "listening-scribe"
  ) {
    return null;
  }

  return renderPack(pack, gameId);
}
