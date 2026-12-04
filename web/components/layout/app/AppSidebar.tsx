"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { CircleHelp, LogOut, Settings } from "lucide-react";
import {
  appNavLinks,
  appNavTooltipKey,
  type AppNavLink,
} from "@/components/layout/app/appNavLinks";
import { sidebarNavButtonClassName } from "@/components/layout/app/sidebarNavButton";
import { BrandHomeLink } from "@/components/brand/BrandHomeLink";
import { GrammarNavItem } from "@/components/layout/app/GrammarNavItem";
import { VocabularyNavItem } from "@/components/layout/app/VocabularyNavItem";
import { NotificationsMenu } from "@/components/features/dashboard/NotificationsMenu";
import { SidebarThemeSetting } from "@/components/layout/app/SidebarThemeSetting";
import { ProfileAvatar } from "@/components/features/profile/ProfileAvatar";
import { Link, usePathname } from "@/i18n/navigation";
import { useProfileAvatarUpload } from "@/hooks/useProfileAvatarUpload";
import { isWorkshopNavLinkActive } from "@/lib/workshopNav";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { WORKSHOP_HELP_PATH } from "@/lib/workshopSectionRoutes";
import { resolveUserDisplayName } from "@/lib/resolveUserDisplayName";
import { cn } from "@/lib/utils";
import type { AuthUser } from "@/store/api";
import { useAuthStore } from "@/store/authStore";
import { SidebarEdgeToggle } from "@/components/layout/app/SidebarEdgeToggle";
import { SidebarProfilePointsPill } from "@/components/layout/app/SidebarProfilePointsPill";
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
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

type AppSidebarProps = {
  user: AuthUser;
  isLoggingOut: boolean;
  onLogout: () => void;
};

const railIconButtonClassName =
  "group-data-[collapsible=icon]:h-[42px] group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-[13px] group-data-[collapsible=icon]:px-0";

const sidebarBrandLabelClassName =
  "font-display text-xl font-semibold tracking-tight transition-colors duration-[950ms] ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/brand:text-sky-700 dark:group-hover/brand:text-sky-300";

const sidebarInsetXClassName = "px-4 group-data-[collapsible=icon]:px-3.5";

export function AppSidebarMobileBar() {
  const tNav = useTranslations("Nav");
  const { openMobile } = useSidebar();

  return (
    <div className="sticky top-0 z-30 mx-auto w-full min-w-0 max-w-7xl px-3 pt-3 2xs:px-4 sm:px-6 lg:hidden">
      <div className="glass-surface flex h-14 min-w-0 items-center justify-between gap-2 rounded-2xl px-3 text-sidebar-foreground 2xs:px-4">
        <BrandHomeLink
          href={WORKSHOP_PATH}
          label={tNav("brand")}
          className="min-w-0 flex-1 self-center text-sidebar-foreground"
          iconClassName="size-8 shrink-0 2xs:size-9"
          labelClassName={cn(
            sidebarBrandLabelClassName,
            "truncate text-lg 2xs:text-xl",
          )}
        />
        <SidebarTrigger
          className="shrink-0"
          aria-label={openMobile ? tNav("closeMenu") : tNav("openMenu")}
        />
      </div>
    </div>
  );
}

export function AppSidebar({ user, isLoggingOut, onLogout }: AppSidebarProps) {
  const t = useTranslations("AppNav");
  const tNav = useTranslations("Nav");
  const tSettings = useTranslations("Settings");
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const storeUser = useAuthStore((state) => state.user);
  const resolvedUser = storeUser ?? user;
  const displayName = resolveUserDisplayName(resolvedUser);
  const { pickFile, isUpdatingAvatar } = useProfileAvatarUpload();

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

  const helpActive =
    pathname === WORKSHOP_HELP_PATH ||
    pathname.startsWith(`${WORKSHOP_HELP_PATH}/`);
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
              <SidebarMenu className="gap-1 group-data-[collapsible=icon]:gap-1">
                {primaryNavLinks.map((item) => renderNavEntry(item))}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter
        className={cn(
          "gap-1 py-4 group-data-[collapsible=icon]:items-stretch group-data-[collapsible=icon]:pt-2 group-data-[collapsible=icon]:pb-3.5",
          sidebarInsetXClassName,
        )}
      >
        <SidebarSeparator className="mx-0 mb-1 bg-(--glass-line) group-data-[collapsible=icon]:mx-1" />
        <SidebarMenu className="gap-1 group-data-[collapsible=icon]:gap-1">
          <SidebarMenuItem>
            <SidebarThemeSetting />
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={helpActive}
              tooltip={t("helpTooltip")}
              className={sidebarNavButtonClassName}
              render={<Link href={WORKSHOP_HELP_PATH} />}
              onClick={() => setOpenMobile(false)}
            >
              <CircleHelp className="size-4" strokeWidth={1.75} aria-hidden />
              <span>{t("help")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <NotificationsMenu variant="sidebar" />
          </SidebarMenuItem>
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
        <div className="mb-1 rounded-[18px] bg-(--glass-2) p-2 shadow-[inset_0_0_0_1px_var(--glass-line)] group-data-[collapsible=icon]:mb-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:shadow-none">
          <div className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:h-10.5 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-1.5 group-data-[collapsible=icon]:flex-none group-data-[collapsible=icon]:p-0">
              <ProfileAvatar
                name={resolvedUser.name}
                email={resolvedUser.email}
                avatarUrl={resolvedUser.avatarUrl}
                shape="rounded"
                className="size-9 group-data-[collapsible=icon]:size-8"
                fallbackClassName="text-[0.65rem]"
                editable
                uploading={isUpdatingAvatar}
                onPickFile={pickFile}
                label={tSettings("profilePhotoChange")}
              />
              <p className="min-w-0 flex-1 truncate text-base font-medium text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                {displayName}
              </p>
            </div>
          </div>
          <SidebarProfilePointsPill className="group-data-[collapsible=icon]:hidden" />
        </div>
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
