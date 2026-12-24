"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type DashboardItemCardHeaderProps = {
  indexBadge: ReactNode;
  progressLabel: string;
  locked?: boolean;
  title: ReactNode;
  titleSecondary?: ReactNode;
  description?: ReactNode;
  progressWithTitle?: boolean;
};

function LockedBadge() {
  const t = useTranslations("Dashboard");

  return (
    <Badge
      variant="outline"
      className="gap-1 border-amber-500/40 text-amber-700 dark:text-amber-300"
    >
      <Lock className="size-3" aria-hidden />
      {<BoldMessageText text={t("locked")} />}
    </Badge>
  );
}

export function DashboardItemCardHeader({
  indexBadge,
  progressLabel,
  locked = false,
  title,
  titleSecondary,
  description,
  progressWithTitle = false,
}: DashboardItemCardHeaderProps) {
  const useTitleProgressRow = progressWithTitle && !indexBadge;

  if (useTitleProgressRow) {
    return (
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {locked ? (
              <div className="mb-1">
                <LockedBadge />
              </div>
            ) : null}
            <CardTitle className="leading-snug">{title}</CardTitle>
            {titleSecondary ? (
              <div className="-mt-1.5">{titleSecondary}</div>
            ) : null}
            {description ? <div className="mt-1">{description}</div> : null}
          </div>
          <Badge variant="outline" className="shrink-0 tabular-nums">
            {progressLabel}
          </Badge>
        </div>
      </CardHeader>
    );
  }

  return (
    <CardHeader>
      <div className="flex flex-wrap items-center gap-2">
        {indexBadge}
        {locked ? <LockedBadge /> : null}
        <Badge variant="outline" className="ml-auto tabular-nums">
          {progressLabel}
        </Badge>
      </div>

      <div>
        <CardTitle className="leading-snug">{title}</CardTitle>
        {titleSecondary ? (
          <div className="-mt-1.5">{titleSecondary}</div>
        ) : null}
        {description ? <div className="mt-1">{description}</div> : null}
      </div>
    </CardHeader>
  );
}

type DashboardItemTitleSecondaryProps = {
  text: string;
  speakText?: string;
  speakButtonClassName?: string;
};

export function DashboardItemTitleSecondary({
  text,
  speakText,
  speakButtonClassName,
}: DashboardItemTitleSecondaryProps) {
  return (
    <div className="flex min-w-0 items-center gap-0.5">
      {text ? (
        <CardDescription className="min-w-0 font-medium leading-tight tracking-wide text-brand-500 italic dark:text-brand-400">
          {text}
        </CardDescription>
      ) : null}
      <SpeakEnglishTitleButton
        text={speakText ?? text}
        className={speakButtonClassName}
      />
    </div>
  );
}

export function dashboardItemTitleSecondary(
  text: string,
  options?: { speakText?: string; speakButtonClassName?: string },
) {
  return (
    <DashboardItemTitleSecondary
      text={text}
      speakText={options?.speakText}
      speakButtonClassName={options?.speakButtonClassName}
    />
  );
}

export function dashboardItemDescription(text: string) {
  return (
    <CardDescription className="text-brand-600 dark:text-brand-300">
      {text}
    </CardDescription>
  );
}

export function dashboardItemSummary(text: string) {
  return <CardDescription className="line-clamp-2">{text}</CardDescription>;
}
