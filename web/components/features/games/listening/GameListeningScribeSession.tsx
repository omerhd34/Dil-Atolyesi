"use client";

import { useEffect, useState } from "react";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { GameListeningScribeRound } from "@/data/games/types";
import {
  canListeningScribeRetryEdit,
  canListeningScribeSubmitCheck,
  isListeningScribeCorrect,
  isListeningScribeInputLocked,
  LISTENING_SCRIBE_MAX_ATTEMPTS,
  scribeAnswerFromRound,
} from "@/lib/games/listeningScribe";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameListeningScribeSessionProps = {
  rounds: GameListeningScribeRound[];
};

export function GameListeningScribeSession({
  rounds,
}: GameListeningScribeSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [writtenAnswer, setWrittenAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);

  const round = rounds[index];

  useEffect(() => {
    setWrittenAnswer("");
    setChecked(false);
    setAttempts(0);
    setHintOpen(false);
  }, [round?.id]);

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
  const attemptsLeft = LISTENING_SCRIBE_MAX_ATTEMPTS - attempts;
  const displayAnswer = scribeAnswerFromRound(round);

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setWrittenAnswer("");
    setChecked(false);
    setAttempts(0);
    setHintOpen(false);
  }

  function handleCheck() {
    if (!writtenAnswer.trim() || locked) {
      return;
    }
    setChecked(true);
    setAttempts((value) => value + 1);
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
            disabled={locked}
            onChange={(event) => {
              const next = event.target.value;
              const canRetry = canListeningScribeRetryEdit(
                attempts,
                checked,
                isCorrect,
                LISTENING_SCRIBE_MAX_ATTEMPTS,
              );
              setWrittenAnswer(next);
              if (canRetry) {
                setChecked(false);
              }
            }}
            placeholder={tTopic("listeningWritePlaceholder")}
            autoComplete="off"
            spellCheck={false}
            className={cn(
              "h-11 rounded-lg border bg-surface px-3 text-brand-950 outline-none transition-colors",
              "placeholder:text-brand-600/60 focus:ring-2",
              "dark:bg-brand-900 dark:text-brand-100 dark:placeholder:text-brand-400/70",
              checked &&
                isCorrect &&
                "border-emerald-500/60 focus:border-emerald-500 focus:ring-emerald-500/20",
              checked &&
                !isCorrect &&
                "border-red-500/60 focus:border-red-500 focus:ring-red-500/20",
              !checked &&
                "border-brand-400/70 focus:border-brand-800 focus:ring-brand-800/20 dark:border-brand-600 dark:focus:border-brand-400 dark:focus:ring-brand-400/20",
            )}
          />
        </label>

        {checked && isCorrect ? (
          <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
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
          canGoNext={index < rounds.length - 1 && checked}
          onPrevious={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
          nextLabel={t("nextRound")}
        >
          {canListeningScribeSubmitCheck(
            attempts,
            checked,
            isCorrect,
            LISTENING_SCRIBE_MAX_ATTEMPTS,
          ) ? (
            <ExerciseCheckButton type="submit" disabled={!writtenAnswer.trim()}>
              <ListChecks className="size-4" aria-hidden />
              {<BoldMessageText text={t("checkAnswer")} />}
            </ExerciseCheckButton>
          ) : null}
        </ExerciseStepNav>
      </form>
    </div>
  );
}
