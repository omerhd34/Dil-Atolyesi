import { ArrowRight } from "lucide-react";
import {
  parseTransformationPrompt,
  TRANSFORMATION_PROMPT_SEPARATOR,
} from "@/lib/games/parseTransformationPrompt";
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

function TenseChip({
  children,
  variant,
}: {
  children: string;
  variant: "source" | "target";
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-tight",
        variant === "source" &&
          "border-sky-500/25 bg-sky-500/12 text-sky-900 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-100",
        variant === "target" &&
          "border-brand-800/20 bg-brand-800/10 text-brand-900 dark:border-brand-300/25 dark:bg-brand-400/12 dark:text-brand-100",
      )}
    >
      <span className="truncate">{children}</span>
    </span>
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
            "text-lg font-semibold leading-snug tracking-tight text-brand-950 dark:text-brand-50",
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
          "flex flex-wrap items-center gap-2 text-lg font-semibold leading-snug tracking-tight text-brand-950 dark:text-brand-50",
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
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-sky-400/35",
        "bg-linear-to-br from-sky-500/14 via-background/92 to-indigo-500/8",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]",
        "selection:bg-sky-500/20 selection:text-brand-950 dark:selection:text-brand-50",
        "dark:border-sky-500/30 dark:from-sky-950/45 dark:via-background/55 dark:to-indigo-950/25",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -left-10 -top-10 size-32 rounded-full bg-sky-400/15 blur-2xl dark:bg-sky-500/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-8 -right-6 size-28 rounded-full bg-indigo-400/10 blur-2xl dark:bg-indigo-500/15"
        aria-hidden
      />

      <div className="relative grid min-h-14 grid-cols-1 items-center px-4 py-4 sm:min-h-16 sm:px-5 sm:py-5 md:grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1fr)] md:gap-x-0">
        <div className="flex min-w-0 items-center gap-2.5 pr-12 sm:gap-3 sm:pr-14 md:pr-3">
          {parts.sourceLabel ? (
            <TenseChip variant="source">{parts.sourceLabel}</TenseChip>
          ) : null}
          <p className="min-w-0 flex-1 text-left text-base leading-snug font-semibold text-balance text-brand-950 sm:text-lg dark:text-brand-50">
            {parts.sourceText}
          </p>
        </div>

        <span
          className="pointer-events-none absolute top-1/2 left-1/2 z-[1] inline-flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-sky-500/25 bg-background/70 text-sky-700 shadow-sm md:static md:col-start-2 md:translate-x-0 md:translate-y-0 md:justify-self-center dark:border-sky-400/20 dark:bg-brand-950/50 dark:text-sky-300"
          aria-hidden
        >
          <TransformationArrow />
        </span>

        <div className="flex w-full min-w-0 items-center justify-end pl-12 sm:pl-14 md:col-start-3 md:pl-3">
          <TenseChip variant="target">{parts.targetLabel}</TenseChip>
        </div>
      </div>
    </div>
  );
}
