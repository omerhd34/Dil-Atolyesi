"use client";

import { Button } from "@/components/ui/Button";

import type { LucideIcon } from "lucide-react";
import type { MouseEvent } from "react";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { AppNavLabelKey } from "@/components/layout/app/appNavLinks";
import { useAppNavText } from "@/hooks/useAppNavText";
import { sidebarNavButtonClassName } from "@/components/layout/app/sidebarNavButton";
import { Link, usePathname } from "@/i18n/navigation";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export type WorkshopSubNavEntry = {
  readonly href: string;
  readonly labelKey: AppNavLabelKey;
};

type SubNavToggleMessageKey =
  | "grammarSubNavExpand"
  | "grammarSubNavCollapse"
  | "vocabularySubNavExpand"
  | "vocabularySubNavCollapse";

type WorkshopCollapsibleNavItemProps = {
  parentHref: string;
  parentLabelKey: AppNavLabelKey;
  parentTooltipKey?: AppNavLabelKey;
  sectionActive: boolean;
  isSubItemActive: (pathname: string, href: string) => boolean;
  subNav: readonly WorkshopSubNavEntry[];
  subNavListId: string;
  subNavExpandKey: SubNavToggleMessageKey;
  subNavCollapseKey: SubNavToggleMessageKey;
  Icon: LucideIcon;
  onNavigate: (event: MouseEvent<HTMLElement>, href: string) => void;
};

const sidebarSubNavToggleClassName =
  "absolute inset-y-0 right-1.5 z-[1] my-auto flex size-8 shrink-0 items-center justify-center rounded-md p-0 text-sidebar-foreground/70 ring-sidebar-ring outline-hidden hover:bg-transparent hover:text-sidebar-foreground focus-visible:ring-2";

export function WorkshopCollapsibleNavItem({
  parentHref,
  parentLabelKey,
  parentTooltipKey = parentLabelKey,
  sectionActive,
  isSubItemActive,
  subNav,
  subNavListId,
  subNavExpandKey,
  subNavCollapseKey,
  Icon,
  onNavigate,
}: WorkshopCollapsibleNavItemProps) {
  const { t, label: navLabel, tooltip: navTooltip } = useAppNavText();
  const pathname = usePathname();
  const parentLabel = navLabel(parentLabelKey);
  const parentTooltip = navTooltip(parentTooltipKey);
  const [subNavOpen, setSubNavOpen] = useState(true);

  return (
    <SidebarMenuItem>
      <div className="relative">
        <SidebarMenuButton
          isActive={sectionActive}
          tooltip={parentTooltip}
          className={cn(sidebarNavButtonClassName, sectionActive && "pr-9")}
          render={<Link href={parentHref} />}
          onClick={(event) => onNavigate(event, parentHref)}
        >
          <Icon className="size-4" strokeWidth={1.75} aria-hidden />
          <span>{parentLabel}</span>
        </SidebarMenuButton>

        {sectionActive ? (
          <Button
            variant="unstyled"
            type="button"
            aria-expanded={subNavOpen}
            aria-controls={subNavListId}
            aria-label={t(subNavOpen ? subNavCollapseKey : subNavExpandKey)}
            className={sidebarSubNavToggleClassName}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setSubNavOpen((open) => !open);
            }}
          >
            {subNavOpen ? (
              <ChevronDown className="size-4 shrink-0" aria-hidden />
            ) : (
              <ChevronRight className="size-4 shrink-0" aria-hidden />
            )}
          </Button>
        ) : null}
      </div>

      {sectionActive && subNavOpen ? (
        <SidebarMenuSub
          id={subNavListId}
          className="mx-3.5 mt-1 mb-1 border-l-0 px-2.5 translate-x-0 gap-0.5"
        >
          {subNav.map((item) => {
            const itemActive = isSubItemActive(pathname, item.href);

            return (
              <SidebarMenuSubItem key={item.href}>
                <SidebarMenuSubButton
                  isActive={itemActive}
                  size="sm"
                  tooltip={navTooltip(item.labelKey)}
                  className={cn(
                    "group/sub-link h-7 gap-2 rounded-md px-2 text-sm font-medium text-sidebar-foreground/55",
                    "hover:bg-transparent hover:text-sky-600 dark:hover:text-sky-300",
                    "data-active:bg-transparent data-active:font-semibold data-active:text-sky-600 dark:data-active:text-sky-300",
                    "data-active:hover:bg-transparent",
                  )}
                  render={<Link href={item.href} />}
                  aria-current={itemActive ? "page" : undefined}
                  onClick={(event) => onNavigate(event, item.href)}
                >
                  <span
                    className={cn(
                      "size-1.5 shrink-0 rounded-full bg-sidebar-foreground/30 transition-colors",
                      itemActive && "bg-sky-500 dark:bg-sky-300",
                      !itemActive &&
                        "group-hover/sub-link:bg-sky-500 dark:group-hover/sub-link:bg-sky-300",
                    )}
                    aria-hidden
                  />
                  <span className="truncate">{navLabel(item.labelKey)}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            );
          })}
        </SidebarMenuSub>
      ) : null}
    </SidebarMenuItem>
  );
}
