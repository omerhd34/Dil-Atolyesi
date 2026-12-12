"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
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
    <div className="grid gap-4 md:grid-cols-2">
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

export function SkillLevelBackLink({ href }: { href: string }) {
  const t = useTranslations("Dashboard");

  return (
    <ButtonLink href={href} variant="outline" size="sm" className="w-fit">
      <BoldMessageText text={t("vocabularyBackToLevels")} />
      <ArrowUpRight className="size-4" aria-hidden />
    </ButtonLink>
  );
}
