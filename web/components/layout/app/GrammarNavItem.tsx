"use client";

import type { MouseEvent } from "react";
import { SpellCheck2 } from "lucide-react";
import { grammarSubNav } from "@/components/layout/app/appNavLinks";
import { WorkshopCollapsibleNavItem } from "@/components/layout/app/WorkshopCollapsibleNavItem";
import {
  isGrammarNavSectionActive,
  isGrammarSubNavItemActive,
} from "@/lib/workshopNav";
import { WORKSHOP_GRAMMAR_PATH } from "@/lib/workshopSectionRoutes";
import { usePathname } from "@/i18n/navigation";

type GrammarNavItemProps = {
  onNavigate: (event: MouseEvent<HTMLElement>, href: string) => void;
};

export function GrammarNavItem({ onNavigate }: GrammarNavItemProps) {
  const pathname = usePathname();
  const sectionActive = isGrammarNavSectionActive(pathname);

  return (
    <WorkshopCollapsibleNavItem
      parentHref={WORKSHOP_GRAMMAR_PATH}
      parentLabelKey="topics"
      sectionActive={sectionActive}
      isSubItemActive={isGrammarSubNavItemActive}
      subNav={grammarSubNav}
      subNavListId="grammar-sub-nav"
      subNavExpandKey="grammarSubNavExpand"
      subNavCollapseKey="grammarSubNavCollapse"
      Icon={SpellCheck2}
      onNavigate={onNavigate}
    />
  );
}
