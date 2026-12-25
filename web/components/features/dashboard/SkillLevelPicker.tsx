"use client";

import { useTranslations } from "next-intl";
import { ArrowDownRight, ArrowUpRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CefrLevelCard } from "@/components/features/dashboard/CefrLevelCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { skillLevelPath } from "@/lib/cefrPaths";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export type SkillLevelPickerItem = {
  level: CefrLevel;
  unlocked: boolean;
  count: number;
  percent: number;
};

type SkillLevelPickerProps = {
  items: SkillLevelPickerItem[];
  basePath: string;
  blurb: (level: CefrLevel) => string;
  countLabel: (count: number) => string;
  onLocked: (level: CefrLevel) => void;
};

export function SkillLevelPicker({
  items,
  basePath,
  blurb,
  countLabel,
  onLocked,
}: SkillLevelPickerProps) {
  const t = useTranslations("Dashboard");

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const name = t(`vocabularyLevels.${item.level}.name`);
        const countText = countLabel(item.count);
        return (
          <CefrLevelCard
            key={item.level}
            level={item.level}
            name={name}
            blurb={blurb(item.level)}
            badge={countText}
            meta=""
            percent={item.percent}
            unlocked={item.unlocked}
            href={skillLevelPath(basePath, item.level)}
            openAria={t("vocabularyLevelOpenAria", {
              level: item.level,
              name,
            })}
            lockedAria={t("vocabularyLevelLockedTitle", { level: item.level })}
            progressAria={
              item.unlocked
                ? t("skillLevelProgressAria", {
                    level: item.level,
                    progress: item.percent,
                  })
                : t("vocabularyLevelLockedTitle", { level: item.level })
            }
            onLocked={() => onLocked(item.level)}
          />
        );
      })}
    </div>
  );
}

export function SkillLevelBackLink({
  href,
  label,
}: {
  href: string;
  label?: string;
}) {
  const t = useTranslations("Dashboard");

  return (
    <ButtonLink href={href} variant="outline" size="sm" className="w-fit">
      <BoldMessageText text={label ?? t("vocabularyBackToLevels")} />
      <ArrowUpRight className="size-4" aria-hidden />
    </ButtonLink>
  );
}

type SkillLevelNextLinkProps<L extends string> = {
  basePath: string;
  level: L;
  order: readonly L[];
  isUnlocked: (level: L) => boolean;
  onLocked: (level: L) => void;
  hrefForLevel?: (level: L) => string;
};

export function SkillLevelNextLink<L extends string>({
  basePath,
  level,
  order,
  isUnlocked,
  onLocked,
  hrefForLevel,
}: SkillLevelNextLinkProps<L>) {
  const t = useTranslations("Dashboard");
  const next = order[order.indexOf(level) + 1];

  if (!next) {
    return null;
  }

  const label = <BoldMessageText text={t("skillNextLevel")} />;

  return (
    <nav className="flex justify-end border-t border-border pt-6">
      {isUnlocked(next) ? (
        <ButtonLink
          href={
            hrefForLevel
              ? hrefForLevel(next)
              : skillLevelPath(basePath, next as unknown as CefrLevel)
          }
          variant="outline"
          size="sm"
          className="gap-1.5"
        >
          {label}
          <ArrowDownRight className="size-4" aria-hidden />
        </ButtonLink>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5"
          onClick={() => onLocked(next)}
        >
          <Lock className="size-4" aria-hidden />
          {label}
        </Button>
      )}
    </nav>
  );
}
