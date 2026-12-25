"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, RotateCcw } from "lucide-react";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import {
  GAME_INPUT_BOX_FOCUS_CLASS,
  gameCardClass,
} from "@/components/features/games/shared/gameCardStyles";
import {
  GAME_PROMPT_UNDERLINE_CLASS,
  GAME_SESSION_CARD_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import type { GameSentenceRepairRound } from "@/data/games/types";
import {
  isSentenceRepairCorrect,
  sentenceRepairFix,
  SENTENCE_REPAIR_MAX_ATTEMPTS,
  SENTENCE_REPAIR_MAX_LENGTH,
} from "@/lib/games/sentenceRepair";
import { cn } from "@/lib/utils";

type GameSentenceRepairSessionProps = {
  rounds: GameSentenceRepairRound[];
};

const INITIAL_PLAY = { writtenAnswer: "", checked: false, attempts: 0 };

export function GameSentenceRepairSession({
  rounds,
}: GameSentenceRepairSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [{ writtenAnswer, checked, attempts }, updatePlay] = useRoundState(
    index,
    INITIAL_PLAY,
  );
  const [hintOpen, setHintOpen] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const round = rounds[index];

  useReportRound(
    index,
    round && checked && isSentenceRepairCorrect(round, writtenAnswer)
      ? true
      : attempts >= SENTENCE_REPAIR_MAX_ATTEMPTS
        ? false
        : null,
  );

  useAutoAdvance({
    ready:
      checked &&
      round !== undefined &&
      isSentenceRepairCorrect(round, writtenAnswer),
    index,
    total: rounds.length,
    goTo,
  });

  if (!round) {
    return null;
  }

  const isCorrect = checked && isSentenceRepairCorrect(round, writtenAnswer);
  const isWrong = checked && !isCorrect;
  const attemptsLeft = SENTENCE_REPAIR_MAX_ATTEMPTS - attempts;
  const finished = isCorrect || attemptsLeft <= 0;
  const canCheck = !checked && !finished && writtenAnswer.trim().length > 0;
  const fix = sentenceRepairFix(round);
  const feedbackId = `${round.id}-feedback`;

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
  }

  function handleReset() {
    updatePlay((previous) => ({
      ...previous,
      writtenAnswer: "",
      checked: false,
    }));
    inputRef.current?.focus();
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
        prompt={
          <span className={GAME_PROMPT_UNDERLINE_CLASS}>{round.prompt}</span>
        }
        promptLarge={isLargeGamePrompt(round.prompt)}
        listenText={finished ? (round.speakText ?? round.answer) : null}
        hintText={round.hint}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleCheck();
        }}
      >
        <div
          className={cn(
            gameCardClass(isCorrect ? "correct" : isWrong ? "wrong" : "idle"),
            "transition-[background-color,box-shadow] duration-200",
            !checked && GAME_INPUT_BOX_FOCUS_CLASS,
          )}
        >
          <textarea
            ref={inputRef}
            rows={1}
            maxLength={SENTENCE_REPAIR_MAX_LENGTH}
            value={writtenAnswer}
            readOnly={finished}
            onChange={(event) => {
              const next = event.target.value;
              const solved = isSentenceRepairCorrect(round, next);
              updatePlay((previous) => ({
                writtenAnswer: next,
                checked: solved,
                attempts: previous.attempts + (solved ? 1 : 0),
              }));
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                handleCheck();
              }
            }}
            aria-label={t("sentenceRepairInputPlaceholder")}
            aria-invalid={isWrong}
            aria-describedby={feedbackId}
            placeholder={t("sentenceRepairInputPlaceholder")}
            lang="en"
            enterKeyHint="done"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="sentences"
            spellCheck={false}
            className="field-sizing-content block min-h-15 w-full cursor-text resize-none bg-transparent px-5 py-4 text-lg caret-sky-500 outline-none placeholder:text-muted-foreground"
          />

          <div
            id={feedbackId}
            className={cn(
              isCorrect
                ? "sr-only"
                : "flex flex-col gap-2 px-5 pb-4 text-base font-normal leading-relaxed text-foreground empty:hidden sm:flex-row sm:items-baseline sm:justify-between sm:gap-4",
            )}
            role="status"
            aria-live="polite"
          >
            {isCorrect ? (
              <p>
                <BoldMessageText text={t("sentenceRepairCorrect")} />
              </p>
            ) : null}
            {isWrong ? (
              <div className="min-w-0 space-y-2">
                {finished ? (
                  <p>
                    <BoldMessageText
                      text={t("sentenceRepairAnswer", { answer: round.answer })}
                    />
                  </p>
                ) : null}
                <p>
                  <BoldMessageText
                    text={
                      fix.kind === "replace"
                        ? t("sentenceRepairFixReplace", fix)
                        : fix.kind === "insert"
                          ? t("sentenceRepairFixInsert", fix)
                          : t("sentenceRepairFixRemove", fix)
                    }
                  />{" "}
                  <BoldMessageText text={round.hint} />
                </p>
              </div>
            ) : null}
            {attempts > 0 && !finished ? (
              <p className="ml-auto shrink-0 text-sm text-muted-foreground">
                <BoldMessageText
                  text={tTopic("listeningDictationAttemptsLeft", {
                    remaining: attemptsLeft,
                  })}
                />
              </p>
            ) : null}
          </div>
        </div>

        <ExerciseStepNav
          canGoPrevious={index > 0}
          canGoNext={index < rounds.length - 1 && finished}
          onPrevious={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
          nextLabel={t("nextRound")}
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0"
            disabled={finished || writtenAnswer.length === 0}
            onClick={handleReset}
            aria-label={t("tryAgain")}
          >
            <RotateCcw className="size-4" aria-hidden />
          </Button>
          {!finished ? (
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
