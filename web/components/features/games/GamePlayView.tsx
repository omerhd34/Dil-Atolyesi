"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { TopicLevelFilter } from "@/components/features/dashboard/TopicLevelFilter";
import { GameCatalogLocked } from "@/components/features/games/GameCatalogLocked";
import { GameLevelLocked } from "@/components/features/games/GameLevelLocked";
import { GamePageHeader } from "@/components/features/games/GamePageHeader";
import { GameSessionPlayer } from "@/components/features/games/GameSessionPlayer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getGameCatalogItem, type GameId } from "@/data/games/catalog";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import { buildGamePack } from "@/data/games/content";
import {
  canAccessGame,
  canAccessGameLevel,
  GAME_LEVEL_ORDER,
  getRequiredCompletedLevelForGame,
  getRequiredGameLevelToUnlock,
} from "@/lib/gameAccess";
import {
  useCanAccessGameLevel,
  useGameLevelUnlockedCheck,
} from "@/hooks/useGameLevelAccess";
import { useLevelStatus } from "@/hooks/useLevelStatus";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";

type GamePlayViewProps = {
  gameId: GameId;
};

export function GamePlayView({ gameId }: GamePlayViewProps) {
  const t = useTranslations("Games");
  const tDashboard = useTranslations("Dashboard");
  const { level: activeLevel } = useLevelStatus();
  const passedExams = usePassedLevelExams();
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>(activeLevel);
  const [lockDialogOpen, setLockDialogOpen] = useState(false);

  const isLevelUnlockedCheck = useGameLevelUnlockedCheck();
  const levelUnlocked = useCanAccessGameLevel(selectedLevel);
  const requiredLevel = getRequiredGameLevelToUnlock(selectedLevel);

  const pack = useMemo(
    () => buildGamePack(gameId, selectedLevel),
    [gameId, selectedLevel],
  );

  const hasContent =
    pack.kind === "multiple-choice" || pack.kind === "sprint"
      ? pack.rounds.length > 0
      : pack.rounds.length > 0;

  function handleLevelChange(level: CefrLevel) {
    setSelectedLevel(level);
    if (!canAccessGameLevel(level, passedExams)) {
      setLockDialogOpen(true);
      return;
    }
    setLockDialogOpen(false);
  }

  const catalogGame = getGameCatalogItem(gameId);
  if (!catalogGame) {
    return null;
  }

  const gameTitle = t(`items.${catalogGame.translationKey}.title`);
  const requiredCompletedLevel = getRequiredCompletedLevelForGame(gameId);
  const gameUnlocked = canAccessGame(gameId, passedExams);

  if (!gameUnlocked && requiredCompletedLevel) {
    return (
      <div className="space-y-4">
        <GamePageHeader translationKey={catalogGame.translationKey} />
        <GameCatalogLocked
          gameTitle={gameTitle}
          requiredLevel={requiredCompletedLevel}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <GamePageHeader translationKey={catalogGame.translationKey} />

      <TopicLevelFilter
        value={selectedLevel}
        onChange={handleLevelChange}
        levels={GAME_LEVEL_ORDER}
        isUnlocked={isLevelUnlockedCheck}
      />

      {!levelUnlocked && requiredLevel ? (
        <GameLevelLocked level={selectedLevel} requiredLevel={requiredLevel} />
      ) : !hasContent ? (
        <Alert>
          <AlertTitle>
            {tDashboard("vocabularyLevelEmptyTitle", { level: selectedLevel })}
          </AlertTitle>
          <AlertDescription>
            {t("levelEmpty", { level: selectedLevel })}
          </AlertDescription>
        </Alert>
      ) : (
        <GameSessionPlayer
          key={`${gameId}-${selectedLevel}`}
          gameId={gameId}
          level={selectedLevel}
        />
      )}

      <LevelLockedDialog
        open={lockDialogOpen}
        onOpenChange={setLockDialogOpen}
        title={t("levelLockedTitle", { level: selectedLevel })}
        description={
          requiredLevel
            ? t("levelLockedHint", {
                level: selectedLevel,
                requiredLevel,
              })
            : null
        }
        ctaLabel={tDashboard("vocabularyLevelLockedCta")}
      />
    </div>
  );
}
