"use client";

import { useLayoutEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { DashboardHomeLoading } from "@/components/features/dashboard/DashboardHomeLoading";
import { AppShell } from "@/components/layout/app/AppShell";
import { useRouter, usePathname } from "@/i18n/navigation";
import { isAuthAccountPath, WORKSHOP_PATH } from "@/lib/appPaths";
import { prefetchWorkshopDashboardData } from "@/lib/prefetchWorkshopDashboard";
import type { SessionHint } from "@/lib/sessionHint";
import { useAuthStore } from "@/store/authStore";
import type { AuthUser } from "@/types/api";

type SiteChromeProps = {
  children: React.ReactNode;
  initialUser: SessionHint | null;
  sidebarOpen: boolean;
};

function toAuthUser(user: AuthUser | SessionHint): AuthUser {
  if ("createdAt" in user) {
    return user;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    phone: null,
    emailVerifiedAt: null,
    createdAt: "",
    avatarUrl: null,
  };
}

export function SiteChrome({
  children,
  initialUser,
  sidebarOpen,
}: SiteChromeProps) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);
  const onAccountPage = isAuthAccountPath(pathname);
  const hasSessionHint =
    status === "authenticated" ||
    (status === "unknown" && initialUser !== null);

  useLayoutEffect(() => {
    if (onAccountPage && hasSessionHint) {
      if (status === "authenticated") {
        prefetchWorkshopDashboardData();
      }
      router.replace(WORKSHOP_PATH);
    }
  }, [hasSessionHint, onAccountPage, router, status]);

  if (onAccountPage && hasSessionHint) {
    const redirectUser =
      status === "authenticated" && user ? user : initialUser;
    if (!redirectUser) {
      return null;
    }
    return (
      <AppShell user={toAuthUser(redirectUser)} sidebarOpen={sidebarOpen}>
        <DashboardHomeLoading />
      </AppShell>
    );
  }

  const shellUser =
    status === "authenticated"
      ? user
      : status === "unknown"
        ? initialUser
        : null;

  const workshopChromeUser = shellUser && !onAccountPage ? shellUser : null;

  if (workshopChromeUser) {
    return (
      <AppShell user={toAuthUser(workshopChromeUser)} sidebarOpen={sidebarOpen}>
        {children}
      </AppShell>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
