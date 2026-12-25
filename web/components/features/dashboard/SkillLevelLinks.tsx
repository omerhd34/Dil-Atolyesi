"use client";

import { useTranslations } from "next-intl";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { skillLevelPath } from "@/lib/cefrPaths";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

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
  hrefForLevel?: (level: L) => string;
};

export function SkillLevelNextLink<L extends string>({
  basePath,
  level,
  order,
  isUnlocked,
  hrefForLevel,
}: SkillLevelNextLinkProps<L>) {
  const t = useTranslations("Dashboard");
  const next = order[order.indexOf(level) + 1];

  if (!next || !isUnlocked(next)) {
    return null;
  }

  return (
    <nav className="flex justify-end border-t border-border pt-6">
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
        <BoldMessageText text={t("skillNextLevel")} />
        <ArrowDownRight className="size-4" aria-hidden />
      </ButtonLink>
    </nav>
  );
}
