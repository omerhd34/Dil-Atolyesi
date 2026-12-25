"use client";

import { useCallback, useMemo, useState } from "react";
import type { GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { GamePack } from "@/data/games/types";
import { buildGamePack } from "@/data/games/content";
import { useHydrated } from "@/hooks/useHydrated";
import { awardGameSession } from "@/lib/points/gameAward";
import { limitGamePackRounds } from "@/lib/games/limitGameSessionRounds";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { GameStartCard } from "@/components/features/games/shared/GameStartCard";
import { useNrgGate } from "@/hooks/useNrgGate";
import { GameSessionResults } from "@/components/features/games/shared/GameSessionResults";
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
      return <GameWordOrderSession rounds={pack.rounds} />;
    case "sentence-repair":
      return <GameSentenceRepairSession rounds={pack.rounds} />;
    case "multiple-choice":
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

function GameSessionSkeleton() {
  return (
    <div className={GAME_SESSION_CARD_CLASS} aria-hidden>
      <Skeleton className="h-9 w-2/3" />
      <div className="space-y-3">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

function GameSessionContent({
  gameId,
  level,
  paid,
  onRestart,
}: GameSessionPlayerProps & { paid: boolean; onRestart: () => void }) {
  const [started, setStarted] = useState(paid);
  const { busy, payEntry } = useNrgGate();
  const pack = useMemo(
    () => limitGamePackRounds(buildGamePack(gameId, level)),
    [gameId, level],
  );

  const handleComplete = useCallback(
    (correct: number, total: number) => {
      void awardGameSession(gameId, level, correct, total);
    },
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

  if (pack.kind === "sprint") {
    return renderPack(pack, gameId);
  }

  if (!started && pack.rounds.length > 0) {
    return (
      <GameStartCard
        roundCount={pack.rounds.length}
        busy={busy}
        onStart={() => {
          void payEntry("game").then((ok) => {
            if (ok) setStarted(true);
          });
        }}
      />
    );
  }

  return (
    <GameSessionResults
      total={pack.rounds.length}
      restartBusy={busy}
      onRestart={() => {
        void payEntry("game").then((ok) => {
          if (ok) onRestart();
        });
      }}
      onComplete={handleComplete}
    >
      {renderPack(pack, gameId)}
    </GameSessionResults>
  );
}

export function GameSessionPlayer(props: GameSessionPlayerProps) {
  const hydrated = useHydrated();
  const [run, setRun] = useState(0);

  if (!hydrated) {
    return <GameSessionSkeleton />;
  }

  return (
    <GameSessionContent
      key={run}
      {...props}
      paid={run > 0}
      onRestart={() => setRun((value) => value + 1)}
    />
  );
}
