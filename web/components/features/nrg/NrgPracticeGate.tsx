"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import { Button } from "@/components/ui/Button";
import { useNrgGate } from "@/hooks/useNrgGate";
import { requiredNrgForQuestions } from "@/lib/gamification/rules";

type NrgPracticeGateProps = {
  questionCount: number;
  children: ReactNode;
};

export function NrgPracticeGate({
  questionCount,
  children,
}: NrgPracticeGateProps) {
  const t = useTranslations("Gamification");
  const [started, setStarted] = useState(false);
  const { busy, checkRequirement } = useNrgGate();
  const required = requiredNrgForQuestions(questionCount);

  if (started || questionCount <= 0) {
    return children;
  }

  return (
    <div className="workshop-card mx-auto flex max-w-2xl flex-col items-center gap-4 p-6 text-center sm:p-8">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
        <Play className="size-5" aria-hidden />
      </span>
      <div className="space-y-1.5">
        <h3 className="section-title">{t("gate.practiceTitle")}</h3>
        <p className="page-subtitle mt-0">
          <BoldMessageText
            text={t("gate.practiceBody", { count: questionCount })}
          />
        </p>
      </div>
      <NrgEntryNotice amount={required} mode="requirement" />
      <Button
        type="button"
        disabled={busy}
        onClick={() => {
          void checkRequirement(required).then((ok) => {
            if (ok) setStarted(true);
          });
        }}
      >
        <Play className="size-4" aria-hidden />
        {t("gate.practiceStart")}
      </Button>
    </div>
  );
}
