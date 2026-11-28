"use client";

import { useTranslations } from "next-intl";
import type { LucideIcon } from "lucide-react";
import {
  BookA,
  BookOpen,
  ClipboardCheck,
  Headphones,
  Mic,
  PenLine,
  SpellCheck2,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useVocabularyQuizQuery } from "@/store/api";
import {
  WORKSHOP_GRAMMER_PATH,
  WORKSHOP_LISTENING_PATH,
  WORKSHOP_READING_PATH,
  WORKSHOP_SPEAKING_PATH,
  WORKSHOP_VOCABULARY_PATH,
  WORKSHOP_WRITING_PATH,
} from "@/lib/workshopSectionRoutes";
import type { AppNavLabelKey } from "@/components/layout/app/appNavLinks";

type ChipTone =
  | "review"
  | "grammar"
  | "vocabulary"
  | "reading"
  | "listening"
  | "writing"
  | "speaking";

const SKILL_CHIPS: {
  href: string;
  tone: ChipTone;
  labelKey: AppNavLabelKey;
  Icon: LucideIcon;
}[] = [
  {
    href: WORKSHOP_GRAMMER_PATH,
    tone: "grammar",
    labelKey: "topics",
    Icon: SpellCheck2,
  },
  {
    href: WORKSHOP_VOCABULARY_PATH,
    tone: "vocabulary",
    labelKey: "vocabulary",
    Icon: BookA,
  },
  {
    href: WORKSHOP_READING_PATH,
    tone: "reading",
    labelKey: "reading",
    Icon: BookOpen,
  },
  {
    href: WORKSHOP_LISTENING_PATH,
    tone: "listening",
    labelKey: "listening",
    Icon: Headphones,
  },
  {
    href: WORKSHOP_WRITING_PATH,
    tone: "writing",
    labelKey: "writing",
    Icon: PenLine,
  },
  {
    href: WORKSHOP_SPEAKING_PATH,
    tone: "speaking",
    labelKey: "speaking",
    Icon: Mic,
  },
];

type ChipProps = {
  href: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

function QuickActionChip({ href, children, ...rest }: ChipProps) {
  return (
    <Link href={href} className="dashboard-quick-action-chip" {...rest}>
      {children}
    </Link>
  );
}

export function DashboardQuickActionChips() {
  const t = useTranslations("Dashboard");
  const tNav = useTranslations("AppNav");
  const { data: quiz } = useVocabularyQuizQuery();
  const dueCount = quiz?.dueCount ?? 0;

  return (
    <nav
      aria-label={t("homeQuickActionsAria")}
      className="dashboard-quick-actions flex flex-wrap gap-2"
    >
      {dueCount > 0 ? (
        <QuickActionChip
          href="/vocabulary/exam"
          aria-label={t("homeQuickActionReview", { count: dueCount })}
        >
          <ClipboardCheck className="size-3.5" aria-hidden />
          {t("homeQuickActionReview", { count: dueCount })}
        </QuickActionChip>
      ) : null}

      {SKILL_CHIPS.map(({ href, tone, labelKey, Icon }) => (
        <QuickActionChip key={tone} href={href}>
          <Icon className="size-3.5" aria-hidden />
          {tNav(labelKey)}
        </QuickActionChip>
      ))}
    </nav>
  );
}
