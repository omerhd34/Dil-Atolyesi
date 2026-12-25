import { ArrowRight } from "lucide-react";
import {
  parseTransformationPrompt,
  TRANSFORMATION_PROMPT_SEPARATOR,
} from "@/lib/games/parseTransformationPrompt";
import {
  GAME_PROMPT_CLASS,
  GAME_PROMPT_LARGE_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
import { turkishTenseLabel } from "@/data/games/content/tenseLabels";
import { cn } from "@/lib/utils";

function TransformationArrow({ className }: { className?: string }) {
  return (
    <ArrowRight
      className={cn("size-5 shrink-0", className)}
      strokeWidth={2.25}
      aria-hidden
    />
  );
}

type GameTransformationPromptProps = {
  text: string;
  className?: string;
};

function TenseName({ name }: { name: string }) {
  const turkish = turkishTenseLabel(name);

  return (
    <>
      {name}
      {turkish ? (
        <span className="text-sm font-medium"> {turkish}</span>
      ) : null}
    </>
  );
}

function TenseTransformation({
  sourceLabel,
  targetLabel,
}: {
  sourceLabel?: string | null;
  targetLabel: string;
}) {
  return (
    <div className="mx-auto flex w-fit max-w-full flex-col items-center gap-1 rounded-3xl text-center md:flex-row md:gap-2.5 bg-(--glass-2) p-1.5 text-base font-semibold leading-6 tracking-tight shadow-(--glass-btn-shadow)">
      {sourceLabel ? (
        <span className="min-w-0 px-4 py-1.5 md:pr-0 text-muted-foreground">
          <TenseName name={sourceLabel} />
        </span>
      ) : null}
      <TransformationArrow
        className={cn(
          "size-5 rotate-90 text-sky-600 md:rotate-0 dark:text-sky-300",
          !sourceLabel && "md:ml-2",
        )}
      />
      <span className="min-w-0 rounded-[1.125rem] bg-sky-200/70 px-4.5 py-1.5 text-sky-900 dark:bg-sky-400/20 dark:text-sky-100">
        <TenseName name={targetLabel} />
      </span>
    </div>
  );
}

export function GameTransformationPrompt({
  text,
  className,
}: GameTransformationPromptProps) {
  const parts = parseTransformationPrompt(text);

  if (!parts) {
    const sepIndex = text.indexOf(TRANSFORMATION_PROMPT_SEPARATOR);
    if (sepIndex < 0) {
      return (
        <p
          className={cn(
            "text-2xl font-semibold leading-snug tracking-tight text-brand-950 sm:text-[28px] dark:text-brand-50",
            className,
          )}
        >
          {text}
        </p>
      );
    }

    const before = text.slice(0, sepIndex).trim();
    const after = text
      .slice(sepIndex + TRANSFORMATION_PROMPT_SEPARATOR.length)
      .trim();

    return (
      <p
        className={cn(
          "flex flex-wrap items-center gap-2 text-2xl font-semibold leading-snug tracking-tight text-brand-950 sm:text-[28px] dark:text-brand-50",
          className,
        )}
      >
        <span>{before}</span>
        <span className="inline-flex size-9 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-500/15 dark:text-sky-300">
          <TransformationArrow className="rotate-90 sm:rotate-0" />
        </span>
        <span>{after}</span>
      </p>
    );
  }

  return (
    <div className={cn("space-y-3 pb-3 text-center", className)}>
      <p
        className={
          isLargeGamePrompt(parts.sourceText)
            ? GAME_PROMPT_LARGE_CLASS
            : GAME_PROMPT_CLASS
        }
      >
        {parts.sourceText}
      </p>
      <TenseTransformation
        sourceLabel={parts.sourceLabel}
        targetLabel={parts.targetLabel}
      />
    </div>
  );
}
