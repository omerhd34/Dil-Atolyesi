"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import {
  appNavLinks,
  type AppNavLink,
} from "@/components/layout/app/appNavLinks";
import { useAppNavText } from "@/hooks/useAppNavText";
import { sidebarNavButtonClassName } from "@/components/layout/app/sidebarNavButton";
import { BrandHomeLink } from "@/components/brand/BrandHomeLink";
import { GrammarNavItem } from "@/components/layout/app/GrammarNavItem";
import { VocabularyNavItem } from "@/components/layout/app/VocabularyNavItem";
import { Link, usePathname } from "@/i18n/navigation";
import { isWorkshopNavLinkActive } from "@/lib/workshopNav";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { resolveUserDisplayName } from "@/lib/resolveUserDisplayName";
import { cn } from "@/lib/utils";
import { SidebarEdgeToggle } from "@/components/layout/app/SidebarEdgeToggle";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { NrgPills } from "@/components/features/nrg/NrgPills";
import { TotalPointsPill } from "@/components/features/points/TotalPointsPill";
import { useNrgStore } from "@/store/nrgStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const sidebarBrandLabelClassName =
  "font-display text-xl font-semibold tracking-tight transition-colors duration-[950ms] ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/brand:text-sky-700 dark:group-hover/brand:text-sky-300";

const sidebarInsetXClassName = "px-4 group-data-[collapsible=icon]:px-3.5";

const groupLabelClassName =
  "px-3 pt-1 pb-1.5 text-[0.65rem] font-semibold tracking-[0.12em] text-sidebar-foreground/90 group-data-[collapsible=icon]:hidden";

export function AppSidebar() {
  const { t, label: navLabel, tooltip: navTooltip } = useAppNavText();
  const tNav = useTranslations("Nav");
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const setNrgDialogOpen = useNrgStore((s) => s.setDialogOpen);

  function openNrgDialog() {
    setOpenMobile(false);
    setNrgDialogOpen(true);
  }

  function isActive(href: string): boolean {
    return isWorkshopNavLinkActive(pathname, href);
  }

  function handleNavClick(_event: MouseEvent<HTMLElement>, href: string) {
    setOpenMobile(false);
    if (href === WORKSHOP_PATH) {
      return;
    }
  }

  function renderLink(item: AppNavLink) {
    const Icon = item.Icon;
    const active = isActive(item.href);
    const label = navLabel(item.labelKey);
    const tooltip = navTooltip(item.labelKey);

    return (
      <SidebarMenuItem key={item.labelKey}>
        <SidebarMenuButton
          isActive={active}
          tooltip={tooltip}
          className={sidebarNavButtonClassName}
          render={<Link href={item.href} />}
          onClick={(event) => handleNavClick(event, item.href)}
        >
          <Icon className="size-4" strokeWidth={1.75} aria-hidden />
          <span>{label}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  function renderNavEntry(item: AppNavLink) {
    if (item.labelKey === "topics") {
      return <GrammarNavItem key={item.labelKey} onNavigate={handleNavClick} />;
    }
    if (item.labelKey === "vocabulary") {
      return (
        <VocabularyNavItem key={item.labelKey} onNavigate={handleNavClick} />
      );
    }
    return renderLink(item);
  }

  const primaryNavLinks = appNavLinks.filter(
    (item) => item.labelKey !== "help",
  );

  const homeLinks = primaryNavLinks.filter((item) => item.labelKey === "home");
  const practiceLinks = primaryNavLinks.filter(
    (item) => item.labelKey === "games",
  );
  const progressNavOrder = ["placement", "rankings", "achievements"] as const;
  const progressLinks = progressNavOrder
    .map((labelKey) =>
      primaryNavLinks.find((item) => item.labelKey === labelKey),
    )
    .filter((item): item is AppNavLink => item != null);
  const skillLinks = primaryNavLinks.filter(
    (item) =>
      ![
        "home",
        "games",
        "placement",
        "rankings",
        "achievements",
        "faq",
      ].includes(item.labelKey),
  );
  const faqLinks = primaryNavLinks.filter((item) => item.labelKey === "faq");

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader className="p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:pt-4.5 group-data-[collapsible=icon]:pb-2.5">
        <div className="flex w-full min-w-0 items-center justify-between gap-2 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-2">
          <BrandHomeLink
            href={WORKSHOP_PATH}
            label={tNav("brand")}
            className="max-w-fit min-w-0 self-start overflow-visible text-sidebar-foreground group-data-[collapsible=icon]:self-center"
            iconClassName="size-9 group-data-[collapsible=icon]:size-10"
            labelClassName={cn(
              sidebarBrandLabelClassName,
              "group-data-[collapsible=icon]:hidden",
            )}
          />
          <SidebarEdgeToggle className="group-data-[collapsible=icon]:size-10" />
        </div>
      </SidebarHeader>
      <SidebarContent className="scroll-pt-1 pt-1 group-data-[collapsible=icon]:pt-1">
        <SidebarGroup
          className={cn(
            "pb-0 pt-0 group-data-[collapsible=icon]:pt-0",
            sidebarInsetXClassName,
          )}
        >
          <SidebarGroupContent>
            <nav aria-label={t("menu")}>
              <SidebarMenu className="gap-1">
                {homeLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>

              <SidebarSeparator className="mx-0 my-2 bg-(--glass-line) group-data-[collapsible=icon]:mx-1" />
              <p className={groupLabelClassName}>
                {<BoldMessageText text={t("groupLearning")} />}
              </p>
              <SidebarMenu className="gap-1">
                {skillLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>

              <SidebarSeparator className="mx-0 my-2 bg-(--glass-line) group-data-[collapsible=icon]:mx-1" />
              <p className={groupLabelClassName}>
                {<BoldMessageText text={t("groupPractice")} />}
              </p>
              <SidebarMenu className="gap-1">
                {practiceLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>

              <SidebarSeparator className="mx-0 my-2 bg-(--glass-line) group-data-[collapsible=icon]:mx-1" />
              <p className={groupLabelClassName}>
                {<BoldMessageText text={t("groupProgress")} />}
              </p>
              <SidebarMenu className="gap-1">
                {progressLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>

              <SidebarSeparator className="mx-0 my-2 bg-(--glass-line) group-data-[collapsible=icon]:mx-1" />
              <SidebarMenu className="gap-1">
                {faqLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>

              <div className="md:hidden">
                <SidebarSeparator className="mx-0 my-2 bg-(--glass-line)" />
                <div className="flex flex-wrap items-center gap-2 px-1 py-2">
                  <TotalPointsPill />
                  <NrgPills onClick={openNrgDialog} />
                </div>
              </div>
            </nav>{" "}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
