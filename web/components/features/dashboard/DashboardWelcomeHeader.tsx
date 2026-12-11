"use client";

import { useTranslations } from "next-intl";
import { Flame } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useStreakQuery } from "@/hooks/useStreakQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { resolveUserDisplayName } from "@/lib/resolveUserDisplayName";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function DashboardWelcomeHeader() {
  const t = useTranslations("Dashboard");
  const user = useAuthStore((s) => s.user);
  const { data: streak, isLoading } = useStreakQuery();
  const streakCount = streak?.currentStreak ?? 0;
  const showStreak = streakCount > 0;

  const displayName = user ? resolveUserDisplayName(user) : null;

  return (
    <header className="dashboard-welcome-header flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="page-title sm:text-[1.65rem]">
          {displayName
            ? t("homeWelcome", { name: displayName })
            : t("homeWelcomeGuest")}
        </h1>
        <p className="page-subtitle dashboard-text-dim mt-1.5 font-medium">
          {<BoldMessageText text={t("homeWelcomeSubtitle")} />}
        </p>
      </div>

      {isLoading ? (
        <Skeleton className="h-9 w-28 shrink-0 rounded-full" />
      ) : showStreak ? (
        <div
          className={cn(
            "inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold",
            "border border-orange-400/25 bg-orange-500/12 text-orange-800",
            "dark:border-orange-300/20 dark:bg-orange-400/10 dark:text-orange-100",
          )}
          role="status"
        >
          <Flame
            className="size-4 shrink-0 text-orange-600 dark:text-orange-300"
            aria-hidden
          />
          {<BoldMessageText text={t("homeStreakBadge", { count: streakCount })} />}
        </div>
      ) : null}
    </header>
  );
}
