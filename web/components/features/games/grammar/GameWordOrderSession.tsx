"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, RotateCcw } from "lucide-react";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import {
  GAME_PROMPT_UNDERLINE_CLASS,
  GAME_SESSION_CARD_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { GameWordOrderRound } from "@/data/games/types";
import {
  gameCardClass,
  type GameCardState,
} from "@/components/features/games/shared/gameCardStyles";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameWordOrderSessionProps = {
  rounds: GameWordOrderRound[];
};

type DropTarget = "sentence" | "bank";

type RoundPlayState = {
  slots: Array<string | null>;
  bank: string[];
  revealed: boolean;
};

const DRAG_BANK_MIME = "application/x-game-word-bank-index";
const DRAG_SLOT_MIME = "application/x-game-word-slot-index";

function createInitialPlayState(round: GameWordOrderRound): RoundPlayState {
  return {
    slots: round.answer.map(() => null),
    bank: round.words.map(normalizeToken),
    revealed: false,
  };
}

function normalizeToken(token: string): string {
  return token.trim().toLowerCase();
}

function slotsMatchAnswer(
  slots: ReadonlyArray<string | null>,
  answer: readonly string[],
): boolean {
  return slots.every(
    (slot, slotIndex) =>
      normalizeToken(slot ?? "") === normalizeToken(answer[slotIndex] ?? ""),
  );
}

function findAcceptedAnswer(
  slots: ReadonlyArray<string | null>,
  round: GameWordOrderRound,
): readonly string[] | null {
  const candidates = [
    round.answer,
    ...(round.alternatives ?? []).map((sentence) => sentence.split(" ")),
  ];
  return (
    candidates.find((candidate) => slotsMatchAnswer(slots, candidate)) ?? null
  );
}

const WORD_CHIP_CLASS =
  "inline-flex min-h-12 max-w-full items-center px-4 py-2 text-[17px] leading-snug select-none";

function resolveDropTarget(
  clientX: number,
  clientY: number,
): DropTarget | null {
  const el = document.elementFromPoint(clientX, clientY);
  if (!el) {
    return null;
  }
  const dropEl = el.closest("[data-drop-target]");
  if (!dropEl || !(dropEl instanceof HTMLElement)) {
    return null;
  }
  const value = dropEl.dataset.dropTarget;
  if (value === "sentence" || value === "bank") {
    return value;
  }
  return null;
}

export function GameWordOrderSession({ rounds }: GameWordOrderSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const playStatesRef = useRef<Map<string, RoundPlayState>>(new Map());
  const round = rounds[index];

  const roundsKey = useMemo(
    () => rounds.map((item) => item.id).join("|"),
    [rounds],
  );

  const [slots, setSlots] = useState<Array<string | null>>(() =>
    round ? createInitialPlayState(round).slots : [],
  );
  const [bank, setBank] = useState(() =>
    round ? createInitialPlayState(round).bank : [],
  );
  const [revealed, setRevealed] = useState(false);
  const [dropHighlight, setDropHighlight] = useState<DropTarget | null>(null);
  const [draggingKey, setDraggingKey] = useState<string | null>(null);

  useEffect(() => {
    setHintOpen(false);
  }, [round?.id]);

  useEffect(() => {
    playStatesRef.current.clear();
    setIndex(0);
    setHintOpen(false);
    const first = rounds[0];
    if (!first) {
      setSlots([]);
      setBank([]);
      setRevealed(false);
      return;
    }
    const initial = createInitialPlayState(first);
    setSlots(initial.slots);
    setBank(initial.bank);
    setRevealed(initial.revealed);
    setDropHighlight(null);
    setDraggingKey(null);
  }, [roundsKey, rounds]);

  const acceptedAnswer = useMemo(
    () => (round ? findAcceptedAnswer(slots, round) : null),
    [round, slots],
  );
  const isCorrect = acceptedAnswer !== null;

  const placedCount = slots.filter((slot) => slot !== null).length;
  const slotsEmpty = placedCount === 0;

  function applyPlayState(state: RoundPlayState) {
    setSlots(state.slots);
    setBank(state.bank);
    setRevealed(state.revealed);
    setDropHighlight(null);
    setDraggingKey(null);
  }

  function persistCurrentRound() {
    if (!round) {
      return;
    }
    playStatesRef.current.set(round.id, {
      slots: [...slots],
      bank: [...bank],
      revealed,
    });
  }

  function resetRound(nextRound: GameWordOrderRound) {
    playStatesRef.current.delete(nextRound.id);
    applyPlayState(createInitialPlayState(nextRound));
    setHintOpen(false);
  }

  function goToRound(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= rounds.length) {
      return;
    }
    persistCurrentRound();
    const nextRound = rounds[nextIndex];
    if (!nextRound) {
      return;
    }
    const saved = playStatesRef.current.get(nextRound.id);
    applyPlayState(saved ?? createInitialPlayState(nextRound));
    setIndex(nextIndex);
    setHintOpen(false);
  }

  function pickFromBank(bankIndex: number) {
    if (revealed || !round) {
      return;
    }
    const word = bank[bankIndex];
    if (!word) {
      return;
    }
    const emptyIndex = slots.findIndex((slot) => slot === null);
    if (emptyIndex < 0) {
      return;
    }
    const nextSlots = slots.map((slot, slotIndex) =>
      slotIndex === emptyIndex ? word : slot,
    );
    setSlots(nextSlots);
    setBank((prev) => [
      ...prev.slice(0, bankIndex),
      ...prev.slice(bankIndex + 1),
    ]);
    if (nextSlots.every((slot) => slot !== null)) {
      setRevealed(true);
    }
  }

  function handleClearSlot(slotIndex: number) {
    if (revealed) {
      return;
    }
    const word = slots[slotIndex];
    if (!word) {
      return;
    }
    setSlots((prev) =>
      prev.map((slot, current) => (current === slotIndex ? null : slot)),
    );
    setBank((prev) => [...prev, word]);
  }

  function handleDragAssign(
    source: { kind: "bank"; index: number } | { kind: "slot"; index: number },
    target: DropTarget,
  ) {
    if (revealed) {
      return;
    }
    if (source.kind === "bank" && target === "sentence") {
      pickFromBank(source.index);
      return;
    }
    if (source.kind === "slot" && target === "bank") {
      handleClearSlot(source.index);
    }
  }

  function handleNext() {
    if (index >= rounds.length - 1 || !round || !revealed) {
      return;
    }
    goToRound(index + 1);
  }

  function handlePrevious() {
    if (index <= 0) {
      return;
    }
    goToRound(index - 1);
  }

  useReportRound(index, revealed ? isCorrect : null);

  if (!round) {
    return null;
  }

  const targetAnswer = acceptedAnswer ?? round.answer;
  const listenText = targetAnswer.join(" ");
  const hintText = round.hint?.trim() ?? "";

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        prompt={
          <span className={GAME_PROMPT_UNDERLINE_CLASS}>
            <BoldMessageText text={round.promptTr} />
          </span>
        }
        promptLarge={isLargeGamePrompt(round.promptTr)}
        listenText={revealed ? listenText : null}
        hintText={hintText}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((v) => !v)}
      />

      <div
        data-drop-target="sentence"
        onDragOver={(event) => {
          if (revealed) {
            return;
          }
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
          setDropHighlight("sentence");
        }}
        onDragLeave={() => setDropHighlight(null)}
        onDrop={(event) => {
          event.preventDefault();
          setDropHighlight(null);
          setDraggingKey(null);
          const bankRaw = event.dataTransfer.getData(DRAG_BANK_MIME);
          if (bankRaw !== "") {
            handleDragAssign(
              { kind: "bank", index: Number(bankRaw) },
              "sentence",
            );
          }
        }}
        className={cn(
          "relative min-h-[4.5rem] rounded-2xl border border-dashed p-3 transition-colors sm:min-h-[5rem] sm:p-4",
          dropHighlight === "sentence"
            ? "border-sky-500/50 bg-sky-500/10"
            : "border-brand-400/70 bg-(--glass-2)/40 dark:border-brand-600",
          slotsEmpty && !revealed && "flex items-center justify-center",
        )}
        role="group"
        aria-label={t("wordSlotsAria")}
      >
        {slotsEmpty && !revealed ? (
          <p className="pointer-events-none text-center text-[15px] text-muted-foreground">
            {<BoldMessageText text={t("wordOrderSlotsPlaceholder")} />}
          </p>
        ) : null}
        <div
          className={cn(
            revealed &&
              !isCorrect &&
              "grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
          )}
        >
          <div
            className={cn(
              "flex flex-wrap items-center gap-2.5",
              (!revealed || isCorrect) && "justify-center",
            )}
          >
            {slots.map((rawSlot, slotIndex) => {
              const slot = rawSlot === null ? null : normalizeToken(rawSlot);
              if (!slot && !revealed) {
                return null;
              }
              const target = normalizeToken(targetAnswer[slotIndex] ?? "");
              const showCorrect = revealed && slot === target;
              const showWrong = revealed && slot !== null && slot !== target;
              const dragKey = `slot-${slotIndex}`;

              return (
                <DraggableWordChip
                  key={`slot-${slotIndex}`}
                  dragKey={dragKey}
                  text={slot ?? ""}
                  disabled={revealed || !slot}
                  isDragging={draggingKey === dragKey}
                  onDragActive={setDraggingKey}
                  onDragHighlight={setDropHighlight}
                  onAssign={(target) =>
                    handleDragAssign({ kind: "slot", index: slotIndex }, target)
                  }
                  dragMime={DRAG_SLOT_MIME}
                  dragPayload={String(slotIndex)}
                  onClick={() => handleClearSlot(slotIndex)}
                  state={showCorrect ? "correct" : showWrong ? "wrong" : "idle"}
                />
              );
            })}
          </div>
          {revealed && !isCorrect ? (
            <>
              <ArrowRight
                className="size-8 rotate-90 justify-self-center text-muted-foreground md:rotate-0"
                aria-hidden
              />
              <div
                className="flex flex-wrap items-center gap-2.5 md:justify-end"
                role="status"
                aria-live="polite"
              >
                <span className="sr-only">
                  {t("wordOrderWrongAnswerPrefix")}
                  {listenText}
                </span>
                {round.answer.map((word, wordIndex) => (
                  <span
                    key={`answer-${wordIndex}`}
                    className={cn(gameCardClass("correct"), WORD_CHIP_CLASS)}
                    aria-hidden
                  >
                    {normalizeToken(word)}
                  </span>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>

      <div className="flex min-h-14 flex-wrap items-center gap-3">
        {!revealed ? (
          <div
            data-drop-target="bank"
            onDragOver={(event) => {
              if (revealed) {
                return;
              }
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
              setDropHighlight("bank");
            }}
            onDragLeave={() => setDropHighlight(null)}
            onDrop={(event) => {
              event.preventDefault();
              setDropHighlight(null);
              setDraggingKey(null);
              const slotRaw = event.dataTransfer.getData(DRAG_SLOT_MIME);
              if (slotRaw !== "") {
                handleDragAssign(
                  { kind: "slot", index: Number(slotRaw) },
                  "bank",
                );
              }
            }}
            className={cn(
              "flex min-h-14 min-w-0 flex-1 basis-60 flex-wrap items-center gap-2.5 rounded-2xl transition-shadow",
              dropHighlight === "bank" &&
                "ring-2 ring-sky-500/35 ring-offset-4 ring-offset-transparent",
            )}
            role="group"
            aria-label={t("wordBankAria")}
          >
            {bank.map((word, wordIndex) => {
              const dragKey = `bank-${wordIndex}`;
              return (
                <DraggableWordChip
                  key={`${word}-${wordIndex}`}
                  dragKey={dragKey}
                  text={word}
                  disabled={revealed}
                  isDragging={draggingKey === dragKey}
                  onDragActive={setDraggingKey}
                  onDragHighlight={setDropHighlight}
                  onAssign={(target) =>
                    handleDragAssign({ kind: "bank", index: wordIndex }, target)
                  }
                  dragMime={DRAG_BANK_MIME}
                  dragPayload={String(wordIndex)}
                  onClick={() => pickFromBank(wordIndex)}
                  state={revealed ? "muted" : "idle"}
                />
              );
            })}
          </div>
        ) : null}

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ExerciseStepNav
            canGoPrevious={index > 0}
            canGoNext={index < rounds.length - 1 && revealed}
            onPrevious={handlePrevious}
            onNext={handleNext}
            nextLabel={t("nextRound")}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0"
            disabled={revealed || slotsEmpty}
            onClick={() => resetRound(round)}
            aria-label={t("tryAgain")}
          >
            <RotateCcw className="size-4" aria-hidden />
          </Button>
        </div>
      </div>

      {revealed && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {<BoldMessageText text={t("wordOrderCorrect")} />}
        </p>
      ) : null}
    </div>
  );
}

const POINTER_DRAG_THRESHOLD_PX = 8;

type DraggableWordChipProps = {
  dragKey: string;
  text: string;
  disabled: boolean;
  isDragging: boolean;
  dragMime: string;
  dragPayload: string;
  state: GameCardState;
  onClick: () => void;
  onAssign: (target: DropTarget) => void;
  onDragActive: (key: string | null) => void;
  onDragHighlight: (target: DropTarget | null) => void;
};

function DraggableWordChip({
  dragKey,
  text,
  disabled,
  isDragging,
  dragMime,
  dragPayload,
  state,
  onClick,
  onAssign,
  onDragActive,
  onDragHighlight,
}: DraggableWordChipProps) {
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const skipClickRef = useRef(false);
  const pointerOriginRef = useRef<{ x: number; y: number } | null>(null);

  function handleTapSelect() {
    if (disabled || skipClickRef.current) {
      skipClickRef.current = false;
      return;
    }
    onClick();
  }

  return (
    <span
      role="button"
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      draggable={!disabled}
      onClick={handleTapSelect}
      onKeyDown={(event) => {
        if (disabled) {
          return;
        }
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      onDragStart={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        skipClickRef.current = true;
        event.dataTransfer.setData(dragMime, dragPayload);
        event.dataTransfer.effectAllowed = "move";
        onDragActive(dragKey);
      }}
      onDragEnd={() => {
        skipClickRef.current = false;
        onDragActive(null);
        onDragHighlight(null);
      }}
      onPointerDown={(event) => {
        if (disabled || event.button !== 0) {
          return;
        }
        if (event.pointerType === "mouse") {
          return;
        }
        draggingRef.current = true;
        movedRef.current = false;
        pointerOriginRef.current = { x: event.clientX, y: event.clientY };
        onDragActive(dragKey);
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!draggingRef.current || disabled) {
          return;
        }
        const origin = pointerOriginRef.current;
        if (origin) {
          const dx = event.clientX - origin.x;
          const dy = event.clientY - origin.y;
          if (dx * dx + dy * dy >= POINTER_DRAG_THRESHOLD_PX ** 2) {
            movedRef.current = true;
          }
        }
        onDragHighlight(resolveDropTarget(event.clientX, event.clientY));
      }}
      onPointerUp={(event) => {
        if (!draggingRef.current) {
          return;
        }
        draggingRef.current = false;
        const target = resolveDropTarget(event.clientX, event.clientY);
        if (target) {
          skipClickRef.current = true;
          onAssign(target);
        } else if (!movedRef.current) {
          skipClickRef.current = false;
        } else {
          skipClickRef.current = true;
        }
        pointerOriginRef.current = null;
        onDragActive(null);
        onDragHighlight(null);
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={(event) => {
        draggingRef.current = false;
        movedRef.current = false;
        pointerOriginRef.current = null;
        onDragActive(null);
        onDragHighlight(null);
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      className={cn(
        gameCardClass(state, !disabled),
        WORD_CHIP_CLASS,
        "touch-manipulation",
        !disabled && "active:cursor-grabbing",
        isDragging && "opacity-55 ring-2 ring-sky-500/40",
      )}
    >
      {text}
    </span>
  );
}
