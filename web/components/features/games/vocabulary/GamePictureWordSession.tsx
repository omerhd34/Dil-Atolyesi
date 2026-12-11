"use client";

import { useEffect, useState } from "react";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { VocabularyWordImage } from "@/components/features/vocabulary/VocabularyWordImage";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { GamePictureWordRound } from "@/data/games/types";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GamePictureWordSessionProps = {
  rounds: GamePictureWordRound[];
};

export function GamePictureWordSession({
  rounds,
}: GamePictureWordSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);

  const round = rounds[index];

  useEffect(() => {
    setHintOpen(false);
  }, [round?.id]);

  if (!round) {
    return null;
  }

  const isCorrect = checked && selected === round.correctIndex;
  const selectPromptId = `${round.id}-picture-prompt`;
  const hintText = round.hint?.trim() ?? "";

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setSelected(null);
    setChecked(false);
    setHintOpen(false);
  }

  function handleCheck() {
    if (selected === null || checked) {
      return;
    }
    setChecked(true);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("pictureWordStepPrompt")}
        hintText={hintText}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      <div className="mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl border border-border/80 shadow-sm sm:max-w-[260px]">
        <VocabularyWordImage
          wordId={round.id}
          wordEn={round.wordEn}
          image={round.image}
          alt={round.wordEn}
          className="size-full"
        />
      </div>

      <p id={selectPromptId} className="sr-only">
        {<BoldMessageText text={t("pictureWordStepPrompt")} />} {round.wordEn}
      </p>

      <InstantMultipleChoiceOptions
        options={round.options}
        correctIndex={round.correctIndex}
        selected={selected}
        revealed={checked}
        onSelect={(optionIndex) => {
          if (checked) {
            return;
          }
          setSelected(optionIndex);
        }}
        labelledBy={selectPromptId}
        optionsAriaLabel={tTopic("optionsAria")}
        className={cn("grid-cols-2")}
      />

      {checked && !isCorrect ? (
        <p
          className="text-sm font-medium text-muted-foreground"
          role="status"
          aria-live="polite"
        >
          <BoldMessageText
            text={t("mcGameWrong", {
              answer: round.options[round.correctIndex] ?? "",
            })}
          />
        </p>
      ) : null}
      {checked && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {<BoldMessageText text={t("mcGameCorrect")} />}
        </p>
      ) : null}

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleCheck();
        }}
      >
        <ExerciseStepNav
          canGoPrevious={index > 0}
          canGoNext={index < rounds.length - 1 && checked}
          onPrevious={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
          nextLabel={t("nextRound")}
        >
          {!checked ? (
            <ExerciseCheckButton type="submit" disabled={selected === null}>
              <ListChecks className="size-4" aria-hidden />
              {<BoldMessageText text={t("checkAnswer")} />}
            </ExerciseCheckButton>
          ) : null}
        </ExerciseStepNav>
      </form>
    </div>
  );
}
