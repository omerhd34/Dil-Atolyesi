import { cn } from "@/lib/utils";
import {
  displayHangmanLetter,
  hangmanDisplayChars,
  isHangmanVisibleChar,
} from "@/lib/games/hangman";

type HangmanLetterSlotsProps = {
  answer: string;
  guessed: Set<string>;
  finished: boolean;
  won: boolean;
};

export function HangmanLetterSlots({
  answer,
  guessed,
  finished,
  won,
}: HangmanLetterSlotsProps) {
  const chars = hangmanDisplayChars(answer);

  return (
    <div className="flex flex-wrap items-end justify-center gap-x-1.5 gap-y-3">
      {chars.map((char, index) => {
        const lower = char.toLowerCase();
        const visible = isHangmanVisibleChar(char);
        const revealed = visible && (guessed.has(lower) || finished);

        if (char === " ") {
          return <span key={`space-${index}`} className="w-3 sm:w-4" />;
        }

        if (!visible) {
          return (
            <span
              key={`punct-${index}`}
              className="px-0.5 pb-1 text-center font-mono text-2xl font-semibold text-foreground"
            >
              {displayHangmanLetter(char)}
            </span>
          );
        }

        return (
          <div
            key={`slot-${index}`}
            className={cn(
              "flex min-w-9 flex-col items-center gap-1 sm:min-w-10",
            )}
          >
            <span
              className={cn(
                "w-full text-center text-3xl font-semibold tabular-nums transition-colors",
                revealed ? "text-foreground" : "text-transparent select-none",
                won && "text-emerald-700 dark:text-emerald-300",
                finished &&
                  !guessed.has(lower) &&
                  "text-rose-700 dark:text-rose-300",
              )}
              aria-hidden={!revealed}
            >
              {revealed ? displayHangmanLetter(char) : "\u00A0"}
            </span>
            <span
              className={cn(
                "h-1 w-full rounded-full",
                revealed
                  ? "bg-emerald-500/70"
                  : finished
                    ? "bg-rose-500/60"
                    : "bg-brand-300 dark:bg-brand-600",
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
