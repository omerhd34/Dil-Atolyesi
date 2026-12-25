"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import {
  GAME_SESSION_CARD_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { multipleChoiceSpeakText } from "@/lib/exerciseSpeakText";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const LISTENING_CATCH_FEEDBACK_LABEL_CLASS =
  "text-sm font-medium text-muted-foreground";
const LISTENING_CATCH_FEEDBACK_VALUE_CLASS =
  "font-semibold text-sky-800 dark:text-sky-200";

export type GameMcSessionCopy = {
  stepPrompt: string;
  correct: string;
  wrongKey: "mcGameWrong";
};

type GameMcSessionProps = {
  rounds: MultipleChoiceExercise[];
  copy: GameMcSessionCopy;
  optionsClassName?: string;
  getOptionHint?: (option: string) => string | null;
  stepPromptHidden?: boolean;
  renderPrompt?: (exercise: MultipleChoiceExercise) => ReactNode;
  getListenText?: (exercise: MultipleChoiceExercise) => string | null;
  listenBeforeAnswer?: boolean;
  revealSpokenTextAfterCheck?: boolean;
};

export function GameMcSession({
  rounds,
  copy,
  optionsClassName,
  getOptionHint,
  stepPromptHidden = false,
  renderPrompt,
  getListenText = multipleChoiceSpeakText,
  listenBeforeAnswer = false,
  revealSpokenTextAfterCheck = false,
}: GameMcSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, updateSelected] = useRoundState<number | null>(index, null);
  const checked = selected !== null;
  const [hintOpen, setHintOpen] = useState(false);

  const exercise = rounds[index];

  useEffect(() => {
    setHintOpen(false);
  }, [exercise?.id]);

  useReportRound(
    index,
    selected === null || !exercise ? null : selected === exercise.correctIndex,
  );

  useAutoAdvance({
    ready: checked,
    index,
    total: rounds.length,
    goTo,
  });

  if (!exercise) {
    return null;
  }

  const isCorrect = checked && selected === exercise.correctIndex;
  const listenWord = getListenText(exercise);
  const showListen = listenWord && (listenBeforeAnswer || checked);
  const selectPromptId = `${exercise.id}-mc-prompt`;
  const hintText = exercise.hint?.trim() ?? "";
  const promptText = exercise.prompt.trim();
  const promptNode = renderPrompt ? (
    renderPrompt(exercise)
  ) : promptText ? (
    <LessonBoldText text={exercise.prompt} />
  ) : null;

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <p id={selectPromptId} className="sr-only">
        {copy.stepPrompt}
        {promptText ? ` ${promptText}` : null}
      </p>

      <div className="flex flex-col gap-3">
        <GameSessionHeader
          roundNumber={index + 1}
          totalRounds={rounds.length}
          stepLabel={stepPromptHidden ? null : copy.stepPrompt}
          prompt={promptNode}
          promptLarge={!renderPrompt && isLargeGamePrompt(promptText)}
          listenText={showListen ? listenWord : null}
          hintText={hintText}
          hintOpen={hintOpen}
          onHintToggle={() => setHintOpen((value) => !value)}
        />

        <InstantMultipleChoiceOptions
          appearance="card"
          options={exercise.options}
          getOptionHint={getOptionHint}
          correctIndex={exercise.correctIndex}
          selected={selected}
          revealed={checked}
          onSelect={(optionIndex) => {
            if (checked) {
              return;
            }
            updateSelected(() => optionIndex);
          }}
          labelledBy={selectPromptId}
          optionsAriaLabel={tTopic("optionsAria")}
          className={cn(optionsClassName)}
        />
      </div>

      {checked && revealSpokenTextAfterCheck && listenWord ? (
        <p
          className={LISTENING_CATCH_FEEDBACK_LABEL_CLASS}
          role="status"
          aria-live="polite"
        >
          <BoldMessageText
            text={t("listeningCatchSpokenReveal", { text: listenWord })}
            emphasisClassName={LISTENING_CATCH_FEEDBACK_VALUE_CLASS}
          />
        </p>
      ) : null}

      {checked && !isCorrect && !revealSpokenTextAfterCheck ? (
        <p className="sr-only" role="status" aria-live="polite">
          <BoldMessageText
            text={t(copy.wrongKey, {
              answer: exercise.options[exercise.correctIndex] ?? "",
            })}
          />
        </p>
      ) : null}
      {checked && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {copy.correct}
        </p>
      ) : null}

      <ExerciseStepNav
        canGoPrevious={index > 0}
        canGoNext={index < rounds.length - 1 && checked}
        onPrevious={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        nextLabel={t("nextRound")}
      />
    </div>
  );
}
