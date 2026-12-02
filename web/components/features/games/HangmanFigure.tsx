import { cn } from "@/lib/utils";

type HangmanFigureProps = {
  mistakes: number;
  maxMistakes: number;
  className?: string;
};

export function HangmanFigure({
  mistakes,
  maxMistakes,
  className,
}: HangmanFigureProps) {
  const danger = mistakes >= maxMistakes;
  const stroke = danger
    ? "text-rose-600 dark:text-rose-400"
    : "text-brand-700 dark:text-brand-300";

  return (
    <svg
      viewBox="0 0 100 120"
      className={cn("h-36 w-28 shrink-0", stroke, className)}
      aria-hidden
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="108" x2="62" y2="108" />
        <line x1="28" y1="108" x2="28" y2="16" />
        <line x1="28" y1="16" x2="58" y2="16" />
        <line x1="58" y1="16" x2="58" y2="32" />
        {mistakes >= 1 ? <circle cx="58" cy="44" r="9" /> : null}
        {mistakes >= 2 ? <line x1="58" y1="53" x2="58" y2="78" /> : null}
        {mistakes >= 3 ? <line x1="58" y1="62" x2="44" y2="72" /> : null}
        {mistakes >= 4 ? <line x1="58" y1="62" x2="72" y2="72" /> : null}
        {mistakes >= 5 ? <line x1="58" y1="78" x2="46" y2="98" /> : null}
        {mistakes >= 6 ? <line x1="58" y1="78" x2="70" y2="98" /> : null}
      </g>
    </svg>
  );
}
