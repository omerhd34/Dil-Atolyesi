"use client";

import { Suspense, useEffect } from "react";
import { ContinueActivityTracker } from "@/components/features/dashboard/ContinueActivityTracker";
import {
  AppSidebar,
  AppSidebarMobileBar,
} from "@/components/layout/app/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useRouter } from "@/i18n/navigation";
import {
  SIDEBAR_COOKIE_MAX_AGE,
  SIDEBAR_COOKIE_NAME,
} from "@/lib/sidebarPreference";
import { useAuthStore } from "@/store/authStore";
import type { AuthUser } from "@/types/api";

import { migrateLocalStorageKey } from "@/lib/clientStorageKeys";

type AppShellProps = {
  user: AuthUser;
  sidebarOpen: boolean;
  children: React.ReactNode;
};

export function AppShell({ user, sidebarOpen, children }: AppShellProps) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(
        migrateLocalStorageKey("sidebar-collapsed"),
      );
      if (stored === null) {
        return;
      }

      const hasCookie = document.cookie
        .split("; ")
        .some((part) => part.startsWith(`${SIDEBAR_COOKIE_NAME}=`));

      if (!hasCookie) {
        const open = stored === "1" ? "false" : "true";
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${open}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
      }

      window.localStorage.removeItem(
        migrateLocalStorageKey("sidebar-collapsed"),
      );
    } catch {}
  }, []);

  async function handleLogout() {
    try {
      await logout();
    } catch {}
    router.push("/");
  }

  return (
    <TooltipProvider>
      <SidebarProvider
        defaultOpen={sidebarOpen}
        className="min-h-svh w-full min-w-0 overflow-x-clip bg-transparent"
      >
        <AppSidebar
          user={user}
          isLoggingOut={isLoggingOut}
          onLogout={() => void handleLogout()}
        />
        <SidebarInset className="min-w-0 overflow-x-clip">
          <AppSidebarMobileBar />
          <Suspense fallback={null}>
            <ContinueActivityTracker />
          </Suspense>
          <div className="flex min-w-0 flex-1 flex-col">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
