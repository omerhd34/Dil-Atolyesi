"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, GripVertical, RotateCcw } from "lucide-react";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { GameWordOrderRound } from "@/data/games/types";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameWordOrderSessionProps = {
  rounds: GameWordOrderRound[];
  stepPromptKey?: "wordOrderBuildPrompt";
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
    bank: [...round.words],
    revealed: false,
  };
}

function normalizeToken(token: string): string {
  return token.trim();
}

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

export function GameWordOrderSession({
  rounds,
  stepPromptKey = "wordOrderBuildPrompt",
}: GameWordOrderSessionProps) {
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

  const isCorrect = useMemo(() => {
    if (!round) {
      return false;
    }
    return slots.every(
      (slot, slotIndex) =>
        normalizeToken(slot ?? "") ===
        normalizeToken(round.answer[slotIndex] ?? ""),
    );
  }, [round, slots]);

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
    setSlots((prev) =>
      prev.map((slot, slotIndex) => (slotIndex === emptyIndex ? word : slot)),
    );
    setBank((prev) => [
      ...prev.slice(0, bankIndex),
      ...prev.slice(bankIndex + 1),
    ]);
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

  function handleCheck() {
    if (!round || revealed) {
      return;
    }
    const filled = slots.every((slot) => slot !== null);
    if (!filled) {
      return;
    }
    setRevealed(true);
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

  if (!round) {
    return null;
  }

  const filled = slots.every((slot) => slot !== null);
  const listenText = round.answer.join(" ");
  const hintText = round.hint?.trim() ?? "";

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t(stepPromptKey)}
        prompt={<BoldMessageText text={round.promptTr} />}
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
            : "border-border/90 bg-(--glass-2)/40",
          slotsEmpty && !revealed && "flex items-center justify-center",
        )}
        role="group"
        aria-label={t("wordSlotsAria")}
      >
        {slotsEmpty && !revealed ? (
          <p className="pointer-events-none text-center text-sm text-muted-foreground/80">
            {<BoldMessageText text={t("wordOrderSlotsPlaceholder")} />}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {slots.map((slot, slotIndex) => {
            if (!slot && !revealed) {
              return null;
            }
            const target = round.answer[slotIndex] ?? "";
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
                className={cn(
                  showCorrect &&
                    "border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100",
                  showWrong &&
                    "border-red-500/40 bg-red-500/10 text-red-900 dark:text-red-100",
                  slot &&
                    !revealed &&
                    "border-sky-500/35 bg-card text-brand-900 shadow-sm hover:border-sky-500/55 dark:text-brand-100",
                )}
              />
            );
          })}
        </div>
      </div>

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
            handleDragAssign({ kind: "slot", index: Number(slotRaw) }, "bank");
          }
        }}
        className={cn(
          "flex flex-wrap gap-2 rounded-2xl border border-border bg-(--glass-2)/50 p-3 transition-colors sm:p-4",
          dropHighlight === "bank" && "ring-2 ring-sky-500/35",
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
              className="border-border bg-card text-brand-900 shadow-sm hover:border-sky-500/40 hover:bg-sky-500/8 dark:text-brand-100"
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-stretch gap-2 sm:flex-nowrap">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-11 shrink-0"
          disabled={revealed}
          onClick={() => resetRound(round)}
          aria-label={t("tryAgain")}
        >
          <RotateCcw className="size-4" aria-hidden />
        </Button>
        {filled && !revealed ? (
          <ExerciseCheckButton
            type="button"
            className="h-11 min-w-0 flex-1"
            onClick={handleCheck}
          >
            <Check className="size-4 shrink-0" aria-hidden />
            {<BoldMessageText text={t("checkAnswer")} />}
          </ExerciseCheckButton>
        ) : (
          <div
            className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/12 px-4 text-sm font-medium text-teal-900 dark:text-teal-100"
            aria-live="polite"
          >
            {
              <BoldMessageText
                text={t("wordsRemaining", { count: bank.length })}
              />
            }
          </div>
        )}
      </div>

      {revealed && !isCorrect ? (
        <div className="space-y-1 rounded-xl border border-border/80 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          <p>{<BoldMessageText text={t("wordOrderWrong")} />}</p>
          <p>
            <BoldMessageText
              text={`${(<BoldMessageText text={t("wordOrderWrongAnswerPrefix")} />)}**${round.answer.join(" ")}**`}
            />
          </p>
        </div>
      ) : null}
      {revealed && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {<BoldMessageText text={t("wordOrderCorrect")} />}
        </p>
      ) : null}

      <ExerciseStepNav
        canGoPrevious={index > 0}
        canGoNext={index < rounds.length - 1 && revealed}
        onPrevious={handlePrevious}
        onNext={handleNext}
        nextLabel={t("nextRound")}
      />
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
  className?: string;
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
  className,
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
        "inline-flex h-11 max-w-full cursor-pointer touch-manipulation items-center gap-1 rounded-xl border px-2.5 text-sm font-medium transition-colors active:cursor-grabbing sm:cursor-grab",
        isDragging && "opacity-55 ring-2 ring-sky-500/40",
        disabled && "cursor-default opacity-60",
        className,
      )}
    >
      {!disabled ? (
        <GripVertical
          className="size-3.5 shrink-0 text-muted-foreground/70"
          aria-hidden
        />
      ) : null}
      {text}
    </span>
  );
}
