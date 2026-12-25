"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Timer } from "lucide-react";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import {
  GAME_ROUND_PILL_CLASS,
  GAME_SESSION_CARD_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
import { Button } from "@/components/ui/Button";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import { useNrgGate } from "@/hooks/useNrgGate";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { shuffleRandom } from "@/lib/seededRandom";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const SPRINT_SECONDS = 60;

type GameSprintSessionProps = {
  rounds: MultipleChoiceExercise[];
};

export function GameSprintSession({ rounds }: GameSprintSessionProps) {
  const t = useTranslations("Games");
  const { busy, payEntry } = useNrgGate();
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_SECONDS);
  const [score, setScore] = useState(0);
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [order] = useState(() => shuffleRandom(rounds));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const current = order[index % Math.max(order.length, 1)];

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!started) {
      return;
    }
    timerRef.current = setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          stopTimer();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return stopTimer;
  }, [started, stopTimer]);

  async function handleStart() {
    if (!(await payEntry("sprint"))) {
      return;
    }
    setStarted(true);
    setSecondsLeft(SPRINT_SECONDS);
    setScore(0);
    setIndex(0);
  }

  function handlePick(optionIndex: number) {
    if (!started || secondsLeft <= 0 || !current) {
      return;
    }
    if (optionIndex === current.correctIndex) {
      setScore((value) => value + 1);
    }
    setIndex((value) => value + 1);
  }

  const finished = started && secondsLeft <= 0;

  useEffect(() => {
    setHintOpen(false);
  }, [current?.id]);

  if (order.length === 0) {
    return null;
  }

  const timerPill = (
    <span className={`${GAME_ROUND_PILL_CLASS} inline-flex items-center gap-1`}>
      <Timer className="size-3.5" aria-hidden />
      {<BoldMessageText text={t("sprintTimeLeft", { seconds: secondsLeft })} />}
    </span>
  );

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      {!started ? (
        <>
          <GameSessionHeader
            roundNumber={1}
            totalRounds={order.length}
            stepLabel={t("sprintStepPrompt")}
            trailing={timerPill}
          />
          <p className="text-sm text-muted-foreground">
            {<BoldMessageText text={t("sprintInstruction")} />}
          </p>
          <NrgEntryNotice
            amount={NRG_SPEND_COSTS.sprint}
            mode="cost"
            className="self-start"
          />
          <Button
            type="button"
            disabled={busy}
            onClick={() => void handleStart()}
          >
            {<BoldMessageText text={t("sprintStart")} />}
          </Button>
        </>
      ) : (
        <>
          <p className="text-sm font-medium">
            {<BoldMessageText text={t("sprintScore", { score })} />}
          </p>
          {finished ? (
            <p className="text-sm text-muted-foreground">
              {<BoldMessageText text={t("sprintFinished")} />}
            </p>
          ) : current ? (
            <div className="space-y-3">
              <GameSessionHeader
                roundNumber={(index % order.length) + 1}
                totalRounds={order.length}
                stepLabel={t("sprintStepPrompt")}
                prompt={current.prompt}
                promptLarge={isLargeGamePrompt(current.prompt)}
                listenText={null}
                hintText={current.hint?.trim() ?? ""}
                hintOpen={hintOpen}
                onHintToggle={() => setHintOpen((v) => !v)}
                trailing={timerPill}
              />
              <InstantMultipleChoiceOptions
                appearance="card"
                options={current.options}
                selected={null}
                revealed={false}
                correctIndex={current.correctIndex}
                onSelect={handlePick}
                optionsAriaLabel={t("sprintOptionsAria")}
              />
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
