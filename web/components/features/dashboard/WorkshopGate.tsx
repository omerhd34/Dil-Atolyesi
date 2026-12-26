"use client";

import { useLayoutEffect } from "react";
import { WorkshopAccountLoading } from "@/components/features/auth/WorkshopAccountLoading";
import { DashboardHomeLoading } from "@/components/features/dashboard/DashboardHomeLoading";
import { VocabularySectionSkeleton } from "@/components/features/dashboard/VocabularySectionSkeleton";
import { WorkshopLoading } from "@/components/features/dashboard/WorkshopLoading";
import { LearnMissedDayNotificationWatcher } from "@/components/features/dashboard/LearnMissedDayNotificationWatcher";
import { StudyActivityNotificationWatcher } from "@/components/features/dashboard/StudyActivityNotificationWatcher";
import { RankingsLoading } from "@/components/features/rankings/RankingsLoading";
import { SettingsLoading } from "@/components/features/settings/SettingsLoading";
import { TestReadyNotificationWatcher } from "@/components/features/dashboard/TestReadyNotificationWatcher";
import { useSessionHint } from "@/components/providers/SessionHintProvider";
import { useSectionUnlockSync } from "@/hooks/useSectionUnlockSync";
import { usePathname, useRouter } from "@/i18n/navigation";
import { AUTH_ACCOUNT_PATH, WORKSHOP_PATH } from "@/lib/appPaths";
import { useAuthStore } from "@/store/authStore";

type WorkshopGateProps = {
  children: React.ReactNode;
};

export function WorkshopGate({ children }: WorkshopGateProps) {
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);
  const sessionHint = useSessionHint();
  useSectionUnlockSync();
  const router = useRouter();
  const pathname = usePathname();
  const ready = status === "authenticated" && Boolean(user);
  const canShowApp = ready || (status === "unknown" && sessionHint !== null);
  const onDashboard =
    pathname === WORKSHOP_PATH || pathname.endsWith(WORKSHOP_PATH);
  const onVocabularyHub =
    pathname === "/vocabulary" || pathname.endsWith("/vocabulary");
  const onSettings = pathname === "/settings" || pathname.endsWith("/settings");
  const onRankings = pathname === "/rankings" || pathname.endsWith("/rankings");

  useLayoutEffect(() => {
    if (status === "anonymous") {
      router.replace(AUTH_ACCOUNT_PATH);
    }
  }, [router, status]);

  if (isLoggingOut || status === "anonymous") {
    return <WorkshopAccountLoading />;
  }

  if (!canShowApp) {
    if (onDashboard) {
      return <DashboardHomeLoading />;
    }
    if (onVocabularyHub) {
      return <VocabularySectionSkeleton />;
    }
    if (onSettings) {
      return <SettingsLoading />;
    }
    if (onRankings) {
      return <RankingsLoading />;
    }
    return <WorkshopLoading />;
  }

  return (
    <>
      <LearnMissedDayNotificationWatcher />
      <StudyActivityNotificationWatcher />
      <TestReadyNotificationWatcher />
      {children}
    </>
  );
}
