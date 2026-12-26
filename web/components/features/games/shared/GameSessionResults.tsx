"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, RotateCcw, Trophy } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NrgAmountTag } from "@/components/features/nrg/NrgAmountTag";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";

type ReportRound = (index: number, correct: boolean) => void;

const ReportRoundContext = createContext<ReportRound | null>(null);

export function useReportRound(index: number, correct: boolean | null) {
  const report = useContext(ReportRoundContext);

  useEffect(() => {
    if (correct !== null) {
      report?.(index, correct);
    }
  }, [report, index, correct]);
}

type GameSessionResultsProps = {
  total: number;
  restartBusy: boolean;
  onRestart: () => void;
  onComplete: (correct: number, total: number) => void;
  children: ReactNode;
};

export function GameSessionResults({
  total,
  restartBusy,
  onRestart,
  onComplete,
  children,
}: GameSessionResultsProps) {
  const t = useTranslations("Games");
  const [results, setResults] = useState<Record<number, boolean>>({});

  const report = useCallback<ReportRound>((index, correct) => {
    setResults((previous) =>
      previous[index] === correct
        ? previous
        : { ...previous, [index]: correct },
    );
  }, []);

  const outcomes = Object.values(results);
  const remaining = total - outcomes.length;
  const correct = outcomes.filter(Boolean).length;
  const finished = total > 0 && remaining === 0;
  const completedRef = useRef(false);

  useEffect(() => {
    if (!finished || completedRef.current) {
      return;
    }
    completedRef.current = true;
    onComplete(correct, total);
  }, [finished, correct, total, onComplete]);

  const lastAnswered = total > 0 && results[total - 1] !== undefined;

  return (
    <ReportRoundContext.Provider value={report}>
      <div className="space-y-4">
        {children}
        <div role="status" aria-live="polite">
          {finished ? (
            <GameSessionComplete
              correct={correct}
              total={total}
              restartBusy={restartBusy}
              onRestart={onRestart}
            />
          ) : lastAnswered ? (
            <p className="px-1 text-[15px] text-muted-foreground">
              <BoldMessageText
                text={t("sessionUnanswered", { count: remaining })}
              />
            </p>
          ) : null}
        </div>
      </div>
    </ReportRoundContext.Provider>
  );
}

type GameSessionCompleteProps = {
  correct: number;
  total: number;
  restartBusy: boolean;
  onRestart: () => void;
};

function GameSessionComplete({
  correct,
  total,
  restartBusy,
  onRestart,
}: GameSessionCompleteProps) {
  const t = useTranslations("Games");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  return (
    <div
      ref={panelRef}
      className="workshop-card relative flex scroll-mb-6 flex-col items-center gap-4 p-6 text-center motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in-0 motion-safe:zoom-in-95 sm:p-8"
    >
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-amber-400/20 text-amber-600 shadow-(--glass-inset) dark:text-amber-300">
        <Trophy className="size-8" aria-hidden />
      </span>
      <div className="space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[28px]">
          {t("sessionCompleteTitle")}
        </h2>
        <p className="text-base text-muted-foreground">
          <BoldMessageText
            text={
              correct === total
                ? t("sessionCompletePerfect", { total })
                : t("sessionCompleteScore", { correct, total })
            }
          />
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          type="button"
          className="gap-2"
          disabled={restartBusy}
          onClick={onRestart}
        >
          <RotateCcw className="size-4" aria-hidden />
          {t("playAgain")}
        </Button>
        <ButtonLink href="/games" variant="outline" className="gap-2">
          {t("backToGames")}
          <ArrowUpRight className="size-4" aria-hidden />
        </ButtonLink>
      </div>
      <span className="inline-flex self-start sm:absolute sm:bottom-6 sm:left-6">
        <NrgAmountTag amount={NRG_SPEND_COSTS.game} />
      </span>
    </div>
  );
}
