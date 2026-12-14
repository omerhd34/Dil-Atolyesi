"use client";

import { useTranslations } from "next-intl";
import type { LucideIcon } from "lucide-react";
import {
  BookA,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Headphones,
  Mic,
  PencilLine,
  PenLine,
  SpellCheck2,
  Gamepad2,
} from "lucide-react";
import {
  getGameCatalogItem,
  type GameSkillCategory,
} from "@/data/games/catalog";
import { Link } from "@/i18n/navigation";
import { resolveLegacyWorkshopHref } from "@/lib/workshopSectionRoutes";
import { resolveContinueActivityDisplay } from "@/lib/resolveContinueActivity";
import type { ContinueActivity } from "@/lib/continueActivityStorage";
import { cn } from "@/lib/utils";

export function useContinueActivityLabels() {
  const t = useTranslations("Dashboard");
  const tNav = useTranslations("AppNav");
  const tSkills = useTranslations("Skills");
  const tGameItems = useTranslations("Games.items");

  return {
    vocabularyTest: t("quickContinueKindTest"),
    vocabularyReferenceTitles: {
      "word-notebook": tNav("vocabularyStudiedToday"),
      "known-words": tNav("vocabularyKnown"),
      verbs: tNav("vocabularyVerbs"),
      "false-friends": tNav("vocabularyFalseFriends"),
    },
    combinedExercise: t("combinedExerciseTitle"),
    skillReading: tSkills("reading.tr"),
    skillListening: tSkills("listening.tr"),
    skillWriting: tSkills("writing.tr"),
    skillSpeaking: tSkills("speaking.tr"),
    skillTopics: tSkills("grammar.tr"),
    skillVocabulary: tSkills("vocabulary.tr"),
    skillGames: tSkills("games.tr"),
    skillHubHomeTitle: t("quickContinueSkillHubHome"),
    gameTitle: (translationKey: string) =>
      tGameItems(`${translationKey}.title`),
    gameCategory: (category: GameSkillCategory) => tSkills(`${category}.tr`),
    fallbackTitle: t("quickContinueFallback"),
  } as const;
}

export type ContinueActivityLabelBundle = ReturnType<
  typeof useContinueActivityLabels
>;

function continueActivityIcon(activity: ContinueActivity): LucideIcon {
  switch (activity.kind) {
    case "vocabulary_test":
    case "topic_exam":
      return ClipboardCheck;
    case "vocabulary_exercises":
    case "topic_exercises":
    case "combined_exercise":
    case "reading_exercises":
    case "listening_exercises":
    case "writing_exercises":
    case "speaking_exercises":
      return PencilLine;
    case "vocabulary_category":
      return BookA;
    case "vocabulary_reference":
    case "vocabulary_reference_exercises":
      return activity.vocabularyRefId === "verbs" ? SpellCheck2 : BookA;
    case "reading_text":
      return BookOpen;
    case "listening_audio":
      return Headphones;
    case "writing_model":
      return PenLine;
    case "speaking_model":
      return Mic;
    case "game_play": {
      const game = activity.gameId
        ? getGameCatalogItem(activity.gameId)
        : undefined;
      return game?.Icon ?? Gamepad2;
    }
    case "skill_hub":
      switch (activity.skill) {
        case "listening":
          return Headphones;
        case "writing":
          return PenLine;
        case "speaking":
          return Mic;
        case "topics":
          return SpellCheck2;
        case "vocabulary":
          return BookA;
        case "games":
          return Gamepad2;
        case "reading":
        default:
          return BookOpen;
      }
    case "topic_lesson":
      return SpellCheck2;
    default:
      return BookOpen;
  }
}

type ContinueActivityRowSize = "default" | "md" | "lg";

export function ContinueActivityRow({
  activity,
  goLabel,
  labels,
  size = "default",
}: {
  activity: ContinueActivity;
  goLabel: string;
  labels: ContinueActivityLabelBundle;
  size?: ContinueActivityRowSize;
}) {
  const display = resolveContinueActivityDisplay(activity, labels);
  const Icon = continueActivityIcon(activity);
  return (
    <li className="notification-list-item">
      <Link
        href={resolveLegacyWorkshopHref(activity.href)}
        className={cn(
          "quick-continue-row-link group flex min-w-0 items-center rounded-xl hover:bg-(--glass-btn) focus-visible:bg-(--glass-btn) focus-visible:outline-none",
          size === "lg"
            ? "gap-3.5 px-1.5 py-2.5 sm:py-3"
            : size === "md"
              ? "gap-3 px-1 py-2"
              : "gap-3 px-1 py-1.5",
        )}
        aria-label={`${goLabel}: ${display.title}`}
      >
        <span
          className={cn(
            "quick-continue-row-icon inline-flex shrink-0 items-center justify-center rounded-xl bg-(--glass-btn) text-brand-800 shadow-[inset_0_0_0_1px_var(--glass-line)] group-hover:bg-(--glass-btn-hover) group-hover:text-sky-700 dark:text-brand-100 dark:group-hover:text-sky-200",
            size === "lg"
              ? "size-12 sm:size-14"
              : size === "md"
                ? "size-11"
                : "size-10",
          )}
          aria-hidden
        >
          <Icon
            className={size === "lg" ? "size-5" : "size-4"}
            strokeWidth={1.75}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "quick-continue-row-title block truncate font-semibold text-brand-950 group-hover:text-sky-700 dark:text-brand-100 dark:group-hover:text-sky-300",
              size === "lg" ? "text-base sm:text-[1.05rem]" : "text-sm",
            )}
          >
            {display.title}
          </span>
          <span
            className={cn(
              "dashboard-text-dim mt-0.5 block font-medium",
              size === "lg" ? "text-sm" : "text-xs",
            )}
          >
            {display.kindLabel}
          </span>
        </span>
        <ChevronRight
          className={cn(
            "quick-continue-chevron shrink-0 text-brand-400 group-hover:text-brand-800 dark:text-brand-400 dark:group-hover:text-brand-100",
            size === "lg" ? "size-5" : "size-4",
          )}
          aria-hidden
        />
      </Link>
    </li>
  );
}
