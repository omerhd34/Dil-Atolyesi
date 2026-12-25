"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { GameListeningScribeRound } from "@/data/games/types";
import {
  canListeningScribeRetryEdit,
  isListeningScribeCorrect,
  isListeningScribeInputLocked,
  LISTENING_SCRIBE_MAX_ATTEMPTS,
  scribeAnswerFromRound,
} from "@/lib/games/listeningScribe";
import {
  GAME_INPUT_CLASS,
  GAME_INPUT_FOCUS_CLASS,
  gameCardClass,
} from "@/components/features/games/shared/gameCardStyles";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameListeningScribeSessionProps = {
  rounds: GameListeningScribeRound[];
};

const INITIAL_PLAY = { writtenAnswer: "", checked: false, attempts: 0 };

export function GameListeningScribeSession({
  rounds,
}: GameListeningScribeSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [{ writtenAnswer, checked, attempts }, updatePlay] = useRoundState(
    index,
    INITIAL_PLAY,
  );
  const [hintOpen, setHintOpen] = useState(false);

  const round = rounds[index];

  useReportRound(
    index,
    round && checked && isListeningScribeCorrect(round, writtenAnswer)
      ? true
      : attempts >= LISTENING_SCRIBE_MAX_ATTEMPTS
        ? false
        : null,
  );

  useAutoAdvance({
    ready:
      checked &&
      round !== undefined &&
      isListeningScribeCorrect(round, writtenAnswer),
    index,
    total: rounds.length,
    goTo,
  });

  if (!round) {
    return null;
  }

  const isCorrect = isListeningScribeCorrect(round, writtenAnswer);
  const locked = isListeningScribeInputLocked(
    attempts,
    checked,
    isCorrect,
    LISTENING_SCRIBE_MAX_ATTEMPTS,
  );
  const canCheck = !checked && !locked && writtenAnswer.trim().length > 0;
  const attemptsLeft = LISTENING_SCRIBE_MAX_ATTEMPTS - attempts;
  const displayAnswer = scribeAnswerFromRound(round);

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
  }

  function handleCheck() {
    if (!canCheck) {
      return;
    }
    updatePlay((previous) => ({
      ...previous,
      checked: true,
      attempts: previous.attempts + 1,
    }));
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("listeningScribeStepPrompt")}
        listenText={round.speakText}
        hintText={round.hint ?? ""}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      {attempts > 0 && attemptsLeft > 0 && !locked ? (
        <p className="text-sm text-muted-foreground" role="status">
          {
            <BoldMessageText
              text={tTopic("listeningDictationAttemptsLeft", {
                remaining: attemptsLeft,
              })}
            />
          }
        </p>
      ) : null}

      {locked &&
      checked &&
      !isCorrect &&
      attempts >= LISTENING_SCRIBE_MAX_ATTEMPTS ? (
        <p className="text-sm font-medium text-muted-foreground" role="status">
          <BoldMessageText
            text={t("listeningScribeWrong", { answer: displayAnswer })}
          />
        </p>
      ) : null}

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleCheck();
        }}
      >
        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="sr-only">
            {<BoldMessageText text={tTopic("listeningWriteAria")} />}
          </span>
          <input
            type="text"
            value={writtenAnswer}
            readOnly={locked}
            onChange={(event) => {
              const next = event.target.value;
              const canRetry = canListeningScribeRetryEdit(
                attempts,
                checked,
                isCorrect,
                LISTENING_SCRIBE_MAX_ATTEMPTS,
              );
              const solved = isListeningScribeCorrect(round, next);
              updatePlay((previous) => ({
                writtenAnswer: next,
                checked: solved || (previous.checked && !canRetry),
                attempts: previous.attempts + (solved ? 1 : 0),
              }));
            }}
            placeholder={tTopic("listeningWritePlaceholder")}
            enterKeyHint="done"
            autoComplete="off"
            spellCheck={false}
            className={cn(
              gameCardClass(
                !checked ? "idle" : isCorrect ? "correct" : "wrong",
              ),
              GAME_INPUT_CLASS,
              "h-15 cursor-text px-5 text-lg placeholder:text-muted-foreground read-only:cursor-default",
              !checked && GAME_INPUT_FOCUS_CLASS,
            )}
          />
        </label>

        {checked && isCorrect ? (
          <p className="rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-900 dark:text-emerald-100">
            {<BoldMessageText text={t("mcGameCorrect")} />}
          </p>
        ) : null}

        {checked && !isCorrect && attempts < LISTENING_SCRIBE_MAX_ATTEMPTS ? (
          <p
            className="text-sm font-medium text-muted-foreground"
            role="status"
          >
            {<BoldMessageText text={t("listeningScribeTryAgain")} />}
          </p>
        ) : null}

        <ExerciseStepNav
          canGoPrevious={index > 0}
          canGoNext={index < rounds.length - 1}
          onPrevious={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
          nextLabel={t("nextRound")}
        >
          {!locked ? (
            <Button type="submit" disabled={!canCheck}>
              <Check className="size-4" aria-hidden />
              {t("checkAnswer")}
            </Button>
          ) : null}
        </ExerciseStepNav>
      </form>
    </div>
  );
}
