"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { LogOut, Settings } from "lucide-react";
import {
  appNavLinks,
  appNavTooltipKey,
  type AppNavLink,
} from "@/components/layout/app/appNavLinks";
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
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

type AppSidebarProps = {
  isLoggingOut: boolean;
  onLogout: () => void;
};

const railIconButtonClassName =
  "group-data-[collapsible=icon]:h-[42px] group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-[13px] group-data-[collapsible=icon]:px-0";

const sidebarBrandLabelClassName =
  "font-display text-xl font-semibold tracking-tight transition-colors duration-[950ms] ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/brand:text-sky-700 dark:group-hover/brand:text-sky-300";

const sidebarInsetXClassName = "px-4 group-data-[collapsible=icon]:px-3.5";

const groupLabelClassName =
  "px-3 pt-1 pb-1.5 text-[0.65rem] font-semibold tracking-[0.12em] text-sidebar-foreground/90 group-data-[collapsible=icon]:hidden";

export function AppSidebar({ isLoggingOut, onLogout }: AppSidebarProps) {
  const t = useTranslations("AppNav");
  const tNav = useTranslations("Nav");
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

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
    const label = t(item.labelKey);
    const tooltip = t(appNavTooltipKey(item.labelKey));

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
  const gamesLinks = primaryNavLinks.filter(
    (item) => item.labelKey === "games",
  );
  const skillLinks = primaryNavLinks.filter(
    (item) => item.labelKey !== "home" && item.labelKey !== "games",
  );

  const settingsActive =
    pathname === "/settings" || pathname.startsWith("/settings/");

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
              <p className={groupLabelClassName}>{t("groupLearning")}</p>
              <SidebarMenu className="gap-1">
                {skillLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>

              <SidebarSeparator className="mx-0 my-2 bg-(--glass-line) group-data-[collapsible=icon]:mx-1" />
              <p className={groupLabelClassName}>{t("groupPractice")}</p>
              <SidebarMenu className="gap-1">
                {gamesLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>
            </nav>{" "}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter
        className={cn(
          "gap-1 py-4 group-data-[collapsible=icon]:items-stretch group-data-[collapsible=icon]:pt-2 group-data-[collapsible=icon]:pb-3.5",
          sidebarInsetXClassName,
        )}
      >
        <SidebarSeparator className="mx-0 mt-1 mb-2 bg-sidebar-foreground/20 group-data-[collapsible=icon]:mx-1" />{" "}
        <SidebarMenu className="gap-1 group-data-[collapsible=icon]:gap-1">
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={settingsActive}
              tooltip={t("settingsTooltip")}
              className={sidebarNavButtonClassName}
              render={<Link href="/settings" />}
              onClick={() => setOpenMobile(false)}
            >
              <Settings className="size-4" strokeWidth={1.75} aria-hidden />
              <span>{t("settings")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu className="gap-1 group-data-[collapsible=icon]:gap-1">
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={t("logoutTooltip")}
              className={cn(
                sidebarNavButtonClassName,
                "hover:text-destructive focus-visible:text-destructive dark:hover:text-red-300 dark:focus-visible:text-red-300",
                railIconButtonClassName,
              )}
              disabled={isLoggingOut}
              aria-label={t("logout")}
              onClick={onLogout}
            >
              <LogOut
                className="size-4 text-current"
                strokeWidth={1.75}
                aria-hidden
              />
              <span>{t("logout")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
