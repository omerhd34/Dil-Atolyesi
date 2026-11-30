"use client";

import type { MouseEvent } from "react";
import { BookA } from "lucide-react";
import { vocabularySubNav } from "@/components/layout/app/appNavLinks";
import { WorkshopCollapsibleNavItem } from "@/components/layout/app/WorkshopCollapsibleNavItem";
import {
  isVocabularyNavSectionActive,
  isVocabularySubNavItemActive,
} from "@/lib/workshopNav";
import { WORKSHOP_VOCABULARY_PATH } from "@/lib/workshopSectionRoutes";
import { usePathname } from "@/i18n/navigation";

type VocabularyNavItemProps = {
  onNavigate: (event: MouseEvent<HTMLElement>, href: string) => void;
};

export function VocabularyNavItem({ onNavigate }: VocabularyNavItemProps) {
  const pathname = usePathname();
  const sectionActive = isVocabularyNavSectionActive(pathname);

  return (
    <WorkshopCollapsibleNavItem
      parentHref={WORKSHOP_VOCABULARY_PATH}
      parentLabelKey="vocabulary"
      sectionActive={sectionActive}
      isSubItemActive={isVocabularySubNavItemActive}
      subNav={vocabularySubNav}
      subNavListId="vocabulary-sub-nav"
      subNavExpandKey="vocabularySubNavExpand"
      subNavCollapseKey="vocabularySubNavCollapse"
      Icon={BookA}
      onNavigate={onNavigate}
    />
  );
}
