/* eslint-disable react-hooks/refs */
"use client";

import { useEffect, useRef, useState } from "react";
import { PlacementListeningRate } from "@/components/features/placement/PlacementListeningRate";
import { LessonSpeakButton } from "@/components/features/topics/LessonSpeakButton";
import { useTranslations } from "next-intl";
import { ArrowRight, ClipboardCheck, Clock, ListChecks, Zap } from "lucide-react";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import {
  PLACEMENT_DURATION_MS,
  placementQuestions,
  type PlacementAnswer,
  type PlacementQuestion,
} from "@/data/placement/questions";
import { usePlacementLevel } from "@/hooks/usePlacementLevel";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { skillLevelPath } from "@/lib/cefrPaths";
import { progressSkillMetaByKey } from "@/lib/progressSkillMeta";
import { resolvePlacementLevel } from "@/lib/placement/resolvePlacementLevel";
import { pauseSpeaking } from "@/lib/speakText";
import { writePlacementLevel } from "@/lib/placementStorage";
import { CEFR_LEVEL_BADGE_CLASS, CEFR_LEVEL_ORDER } from "@/lib/topicAccess";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import { useNrgGate } from "@/hooks/useNrgGate";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { useNrgStore } from "@/store/nrgStore";
import { cn } from "@/lib/utils";

type Phase = "intro" | "test" | "result";

const OPTION_MARKS = ["A", "B", "C", "D", "E"] as const;
const UNKNOWN_CHOICE_INDEX = 4;
const ADVANCE_AFTER_ANSWER_MS = 1000;
const LISTENING_PLAY_LIMIT = 3;

function revealedChoiceClass(isAnswer: boolean, isPicked: boolean): string {
  if (isAnswer) {
    return "border border-emerald-500 bg-emerald-100 text-emerald-950 hover:bg-emerald-100 hover:text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-50 dark:hover:bg-emerald-950/70 dark:hover:text-emerald-50";
  }
  if (isPicked) {
    return "border border-red-500 bg-red-100 text-red-950 hover:bg-red-100 hover:text-red-950 dark:border-red-400 dark:bg-red-950/70 dark:text-red-50 dark:hover:bg-red-950/70 dark:hover:text-red-50";
  }
  return "";
}

function revealedMarkClass(isAnswer: boolean, isPicked: boolean): string {
  if (isAnswer) {
    return "bg-emerald-600 text-white dark:bg-emerald-500";
  }
  if (isPicked) {
    return "bg-red-600 text-white dark:bg-red-500";
  }
  return "bg-brand-500/10";
}

const LEVEL_STEPS = [
  {
    icon: ListChecks,
    titleKey: "stepQuestions",
    hintKey: "stepQuestionsHint",
  },
  {
    icon: Clock,
    titleKey: "stepStop",
    hintKey: "stepStopHint",
  },
] as const;

function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function PlacementTestSection() {
  const t = useTranslations("Placement");
  const tLevels = useTranslations("Dashboard");
  const tGate = useTranslations("Gamification");
  const nrg = useNrgStore((state) => state.data?.nrg);
  const insufficientNrg =
    nrg !== undefined && nrg < NRG_SPEND_COSTS.placement;
  const savedLevel = usePlacementLevel();
  const { busy, payEntry } = useNrgGate();
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState<PlacementAnswer | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<Record<string, PlacementAnswer>>({});
  const [resultLevel, setResultLevel] = useState(savedLevel);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [remainingMs, setRemainingMs] = useState(PLACEMENT_DURATION_MS);
  const answersRef = useRef(answers);
  const finishedRef = useRef(false);
  answersRef.current = answers;

  useEffect(() => {
    return () => {
      pauseSpeaking();
    };
  }, [index, phase]);

  const question = placementQuestions[index];
  const total = placementQuestions.length;
  const levelName = resultLevel
    ? tLevels(`vocabularyLevels.${resultLevel}.name`)
    : "";

  function levelLabel(level: CefrLevel) {
    return tLevels(`vocabularyLevels.${level}.name`);
  }

  function finish(nextAnswers: Record<string, PlacementAnswer>) {
    if (finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    const level = resolvePlacementLevel(nextAnswers);
    writePlacementLevel(level);
    setResultLevel(level);
    setDeadline(null);
    setPhase("result");
  }

  async function start() {
    if (!(await payEntry("placement"))) {
      return;
    }
    finishedRef.current = false;
    setAnswers({});
    setIndex(0);
    setDraft(null);
    setRevealed(false);
    setDeadline(Date.now() + PLACEMENT_DURATION_MS);
    setRemainingMs(PLACEMENT_DURATION_MS);
    setPhase("test");
  }

  useEffect(() => {
    if (phase !== "test" || deadline === null) {
      return;
    }
    const tick = () => {
      const left = Math.max(0, deadline - Date.now());
      setRemainingMs(left);
      if (left === 0) {
        finish(answersRef.current);
      }
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [phase, deadline]);

  function revealChoice(answer: PlacementAnswer) {
    if (revealed || !question) {
      return;
    }
    setDraft(answer);
    setRevealed(true);
    setAnswers((current) => ({ ...current, [question.id]: answer }));
  }

  function checkFill() {
    if (revealed || !question || question.type !== "fill_blank") {
      return;
    }
    const value = draft?.kind === "text" ? draft.value : "";
    const answer: PlacementAnswer = { kind: "text", value };
    setDraft(answer);
    setRevealed(true);
    setAnswers((current) => ({ ...current, [question.id]: answer }));
  }

  function continueTest() {
    if (!question || !revealed) {
      return;
    }
    if (index >= total - 1) {
      finish(answers);
      return;
    }
    setIndex((value) => value + 1);
    setDraft(null);
    setRevealed(false);
  }

  const continueRef = useRef(continueTest);
  continueRef.current = continueTest;

  useEffect(() => {
    if (phase !== "test" || !revealed) {
      return;
    }
    const id = window.setTimeout(() => {
      continueRef.current();
    }, ADVANCE_AFTER_ANSWER_MS);
    return () => window.clearTimeout(id);
  }, [phase, revealed, index]);

  return (
    <section aria-labelledby="placement-heading" className="space-y-4">
      <SectionPageHeading
        id="placement-heading"
        title={t("title")}
        titleEn={t("titleEn")}
        icon={ClipboardCheck}
        iconClassName="border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-200"
      />

      {phase === "intro" ? (
        <div className="flex flex-col items-start gap-4">
          <div className="grid w-full items-stretch gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
            <Card className="h-full">
              <CardContent className="flex flex-1 flex-col gap-5">
                <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {LEVEL_STEPS.map((step) => {
                    const Icon = step.icon;
                    return (
                      <li
                        key={step.titleKey}
                        className="rounded-2xl bg-brand-500/6 px-3 py-3 dark:bg-white/5"
                      >
                        <span className="mb-2 flex size-8 items-center justify-center rounded-xl bg-sky-500/12 text-sky-800 dark:text-sky-100">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <p className="text-sm font-semibold text-brand-950 dark:text-brand-50">
                          <BoldMessageText text={t(step.titleKey)} />
                        </p>
                        <p className="mt-1 text-sm text-brand-600 dark:text-brand-300">
                          <BoldMessageText text={t(step.hintKey)} />
                        </p>
                      </li>
                    );
                  })}
                  <li
                    className={cn(
                      "rounded-2xl px-3 py-3",
                      insufficientNrg
                        ? "bg-rose-500/10"
                        : "bg-brand-500/6 dark:bg-white/5",
                    )}
                  >
                    <span
                      className={cn(
                        "mb-2 flex size-8 items-center justify-center rounded-xl",
                        insufficientNrg
                          ? "bg-rose-500/12 text-rose-800 dark:text-rose-100"
                          : "bg-sky-500/12 text-sky-800 dark:text-sky-100",
                      )}
                    >
                      <Zap className="size-4" aria-hidden />
                    </span>
                    <p className="text-sm font-semibold text-brand-950 dark:text-brand-50">
                      <BoldMessageText
                        text={t("stepPower", {
                          amount: NRG_SPEND_COSTS.placement,
                        })}
                      />
                    </p>
                    <p
                      role="status"
                      className={cn(
                        "mt-1 text-sm",
                        insufficientNrg
                          ? "text-rose-900 dark:text-rose-100"
                          : "text-brand-600 dark:text-brand-300",
                      )}
                    >
                      <BoldMessageText
                        text={
                          insufficientNrg
                            ? tGate("gate.insufficient", {
                                amount: NRG_SPEND_COSTS.placement,
                                current: nrg,
                              })
                            : t("stepPowerHint")
                        }
                      />
                    </p>
                  </li>
                </ul>
                {savedLevel ? (
                  <p className="text-sm text-brand-700 dark:text-brand-200">
                    <BoldMessageText
                      text={t("savedResult", {
                        level: savedLevel,
                        name: levelLabel(savedLevel),
                      })}
                    />
                  </p>
                ) : null}
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardContent className="flex flex-1 flex-col gap-3">
                <p className="text-sm font-semibold text-brand-950 dark:text-brand-50">
                  <BoldMessageText text={t("levelPathTitle")} />
                </p>
                <ol className="grid flex-1 auto-rows-fr grid-cols-2 gap-3">
                  {CEFR_LEVEL_ORDER.map((level) => {
                    const reached =
                      savedLevel !== null &&
                      CEFR_LEVEL_ORDER.indexOf(level) <=
                        CEFR_LEVEL_ORDER.indexOf(savedLevel);
                    return (
                      <li
                        key={level}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl px-3 py-2",
                          reached
                            ? "bg-sky-500/10"
                            : "bg-brand-500/5 dark:bg-white/5",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-semibold",
                            CEFR_LEVEL_BADGE_CLASS[level],
                          )}
                        >
                          {level}
                        </span>
                        <span className="text-sm text-brand-800 dark:text-brand-100">
                          <BoldMessageText text={levelLabel(level)} />
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </CardContent>
            </Card>
          </div>
          <Button
            type="button"
            className="w-fit"
            disabled={busy}
            onClick={() => void start()}
          >
            <BoldMessageText text={savedLevel ? t("retake") : t("start")} />
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      ) : null}

      {phase === "test" && question ? (
        <Card className="mx-auto w-full max-w-3xl">
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-brand-600 dark:text-brand-300">
                  <BoldMessageText
                    text={t("questionProgress", {
                      current: index + 1,
                      total,
                    })}
                  />
                </p>
                <p
                  className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-brand-900 dark:text-brand-50"
                  aria-label={t("timeRemaining", {
                    time: formatRemaining(remainingMs),
                  })}
                >
                  <Clock className="size-4" aria-hidden />
                  {formatRemaining(remainingMs)}
                </p>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-brand-500/10 dark:bg-white/10"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={total}
                aria-valuenow={index + 1}
                aria-label={t("questionProgress", {
                  current: index + 1,
                  total,
                })}
              >
                <div
                  className="h-full rounded-full bg-sky-500"
                  style={{ width: `${((index + 1) / total) * 100}%` }}
                />
              </div>
              <QuestionBody
                question={question}
                draft={draft}
                revealed={revealed}
                onChoice={revealChoice}
                onFillChange={(value) => setDraft({ kind: "text", value })}
                onCheckFill={checkFill}
              />
            </div>
          </CardContent>
        </Card>
      ) : null}

      {phase === "result" && resultLevel ? (
        <Card className="mx-auto w-full max-w-2xl">
          <CardContent className="flex flex-col items-start gap-4">
            <span
              className={cn(
                "flex size-16 items-center justify-center rounded-2xl text-xl font-semibold",
                CEFR_LEVEL_BADGE_CLASS[resultLevel],
              )}
            >
              {resultLevel}
            </span>
            <div className="space-y-2">
              <p className="font-display text-2xl font-semibold tracking-tight text-brand-950 dark:text-brand-50">
                <BoldMessageText
                  text={t("resultTitle", {
                    level: resultLevel,
                    name: levelName,
                  })}
                />
              </p>
              <p className="max-w-xl text-sm leading-relaxed text-brand-700 dark:text-brand-200">
                <BoldMessageText
                  text={t("resultBody", { level: resultLevel })}
                />
              </p>
            </div>
            <NrgEntryNotice amount={NRG_SPEND_COSTS.placement} mode="requirement" />
            <div className="flex flex-wrap gap-2">
              <ButtonLink href={skillLevelPath("/grammar", resultLevel)}>
                <BoldMessageText
                  text={t("openLevel", { level: resultLevel })}
                />
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => void start()}
              >
                <BoldMessageText text={t("retake")} />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </section>
  );
}

function QuestionBody({
  question,
  draft,
  revealed,
  onChoice,
  onFillChange,
  onCheckFill,
}: {
  question: PlacementQuestion;
  draft: PlacementAnswer | null;
  revealed: boolean;
  onChoice: (answer: PlacementAnswer) => void;
  onFillChange: (value: string) => void;
  onCheckFill: () => void;
}) {
  const t = useTranslations("Placement");
  const [listensUsed, setListensUsed] = useState(0);
  useEffect(() => {
    setListensUsed(0);
  }, [question.id]);
  const skillLabel =
    question.skill === "grammar"
      ? t("skillGrammar")
      : question.skill === "vocabulary"
        ? t("skillVocabulary")
        : question.skill === "reading"
          ? t("skillReading")
          : t("skillListening");
  const lead =
    question.type === "true_false"
      ? t("promptTrueFalse")
      : question.type === "fill_blank"
        ? t("promptFill")
        : null;

  return (
    <div className="flex flex-col gap-4">
      {question.passage ? (
        <p className="rounded-2xl bg-brand-500/6 p-4 text-sm leading-relaxed whitespace-pre-wrap text-brand-800 dark:bg-white/5 dark:text-brand-100">
          {question.passage}
        </p>
      ) : null}
      {question.listenText || question.listenLines?.length ? (
        <div className="flex items-center gap-3 rounded-2xl bg-brand-500/6 p-4 dark:bg-white/5">
          <LessonSpeakButton
            text={
              question.listenText ||
              question.listenLines?.map((line) => line.text).join(" ") ||
              ""
            }
            lines={question.listenLines}
            size="icon-sm"
            ariaLabel={t("playListening")}
            maxPlays={LISTENING_PLAY_LIMIT}
            onPlaysUsedChange={setListensUsed}
          />
          <p className="min-w-0 flex-1 text-sm leading-relaxed text-brand-800 dark:text-brand-100">
            <BoldMessageText text={t("listeningHint")} />
          </p>
          <PlacementListeningRate />
          <p className="shrink-0 text-sm font-medium text-brand-700 dark:text-brand-200">
            <BoldMessageText
              text={
                listensUsed >= LISTENING_PLAY_LIMIT
                  ? t("listeningPlaysDone")
                  : t("listeningPlaysLeft", {
                      count: LISTENING_PLAY_LIMIT - listensUsed,
                    })
              }
            />
          </p>
        </div>
      ) : null}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              "min-w-0 space-y-1",
              !question.passage &&
                !question.listenText &&
                !question.listenLines?.length &&
                "pt-3",
            )}
          >
            {lead ? (
              <p className="text-sm text-brand-600 dark:text-brand-300">
                <BoldMessageText text={lead} />
              </p>
            ) : null}
            <p className="font-display text-xl font-semibold tracking-tight whitespace-pre-line text-brand-950 dark:text-brand-50">
              {question.prompt}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-xl px-2.5 py-1 text-xs font-semibold",
              progressSkillMetaByKey(question.skill)?.tileClass,
            )}
          >
            <BoldMessageText text={skillLabel} />
          </span>
        </div>

        {question.type === "multiple_choice" ? (
          <div className="grid gap-2">
            {question.options.map((option, optionIndex) => {
              const isAnswer = optionIndex === question.answerIndex;
              const isPicked =
                draft?.kind === "choice" && draft.index === optionIndex;
              return (
                <Button
                  key={option}
                  type="button"
                  variant={
                    revealed && (isAnswer || isPicked) ? "ghost" : "outline"
                  }
                  className={cn(
                    "h-auto w-full justify-start gap-3 px-3 py-3 text-left whitespace-normal",
                    revealed && "pointer-events-none",
                    revealed && revealedChoiceClass(isAnswer, isPicked),
                  )}
                  aria-pressed={isPicked}
                  onClick={() =>
                    onChoice({ kind: "choice", index: optionIndex })
                  }
                >
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold",
                      revealed
                        ? revealedMarkClass(isAnswer, isPicked)
                        : "bg-brand-500/10",
                    )}
                  >
                    {OPTION_MARKS[optionIndex]}
                  </span>
                  <span>{option}</span>
                </Button>
              );
            })}
            <Button
              type="button"
              variant={
                revealed &&
                draft?.kind === "choice" &&
                draft.index === UNKNOWN_CHOICE_INDEX
                  ? "ghost"
                  : "outline"
              }
              className={cn(
                "h-auto w-full justify-start gap-3 px-3 py-3 text-left whitespace-normal",
                revealed && "pointer-events-none",
                revealed &&
                  draft?.kind === "choice" &&
                  draft.index === UNKNOWN_CHOICE_INDEX &&
                  revealedChoiceClass(false, true),
              )}
              aria-pressed={
                draft?.kind === "choice" && draft.index === UNKNOWN_CHOICE_INDEX
              }
              onClick={() =>
                onChoice({ kind: "choice", index: UNKNOWN_CHOICE_INDEX })
              }
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold",
                  revealed &&
                    draft?.kind === "choice" &&
                    draft.index === UNKNOWN_CHOICE_INDEX
                    ? revealedMarkClass(false, true)
                    : "bg-brand-500/10",
                )}
              >
                {OPTION_MARKS[UNKNOWN_CHOICE_INDEX]}
              </span>
              <span>
                <BoldMessageText text={t("unknownChoice")} />
              </span>
            </Button>
          </div>
        ) : null}

        {question.type === "true_false" ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {[true, false].map((value) => {
              const isAnswer = question.answer === value;
              const isPicked =
                draft?.kind === "boolean" && draft.value === value;
              return (
                <Button
                  key={value ? "true" : "false"}
                  type="button"
                  variant={
                    revealed && (isAnswer || isPicked) ? "ghost" : "outline"
                  }
                  className={cn(
                    "h-auto py-3",
                    revealed && "pointer-events-none",
                    revealed && revealedChoiceClass(isAnswer, isPicked),
                  )}
                  aria-pressed={isPicked}
                  onClick={() => onChoice({ kind: "boolean", value })}
                >
                  <BoldMessageText
                    text={t(value ? "trueOption" : "falseOption")}
                  />
                </Button>
              );
            })}
          </div>
        ) : null}

        {question.type === "fill_blank" ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <Input
                label={t("fillLabel")}
                name="placement-fill"
                value={draft?.kind === "text" ? draft.value : ""}
                placeholder={t("fillPlaceholder")}
                disabled={revealed}
                autoComplete="off"
                onChange={(event) => onFillChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    onCheckFill();
                  }
                }}
              />
            </div>
            {revealed ? null : (
              <Button type="button" onClick={onCheckFill}>
                <BoldMessageText text={t("check")} />
              </Button>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
