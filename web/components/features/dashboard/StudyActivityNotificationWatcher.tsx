"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useNotificationPreferences } from "@/hooks/useNotificationPreferences";
import { useStreakQuery } from "@/hooks/useStreakQuery";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { showBrowserNotification } from "@/lib/browserNotification";
import {
  dismissNotificationsOfType,
  ensureNotification,
  isNotificationKnown,
} from "@/lib/notificationsStorage";
import { getStreakAtRiskNotice } from "@/lib/streakAtRisk";
import { getStudyBreakNotice } from "@/lib/studyBreak";
import { useAuthStore } from "@/store/authStore";
import { useStreakStore } from "@/store/streakStore";

function readNotices(hour: number, accountCreatedAt: string) {
  const { data } = useStreakStore.getState();
  if (!data) {
    return { streakAtRisk: null, studyBreak: null };
  }
  const { currentStreak, lastActivityAt } = data;
  const nowMs = Date.now();
  return {
    streakAtRisk: getStreakAtRiskNotice(
      { nowMs, currentStreak, lastActivityAt },
      hour,
    ),
    studyBreak: getStudyBreakNotice(
      { nowMs, lastActivityAt, accountCreatedAt },
      hour,
    ),
  };
}

export function StudyActivityNotificationWatcher() {
  const t = useTranslations("Dashboard");
  const accountCreatedAt = useAuthStore((state) => state.user?.createdAt);
  const { preferences } = useNotificationPreferences();
  const { streakAtRisk, studyBreak, reminderHour } = preferences;
  useStreakQuery();

  useEffect(() => {
    if (!accountCreatedAt) {
      return;
    }

    let cancelled = false;
    let refreshing = false;

    const readPending = () => {
      const notices = readNotices(reminderHour, accountCreatedAt);
      if (streakAtRisk && notices.streakAtRisk) {
        return {
          type: "streak_at_risk" as const,
          notice: notices.streakAtRisk,
          title: t("streakAtRiskNotificationTitle", {
            days: notices.streakAtRisk.days,
          }),
          body: t("streakAtRiskNotificationBody"),
        };
      }
      if (studyBreak && notices.studyBreak) {
        return {
          type: "study_break" as const,
          notice: notices.studyBreak,
          title: t("studyBreakNotificationTitle", {
            days: notices.studyBreak.days,
          }),
          body: t("studyBreakNotificationBody"),
        };
      }
      return null;
    };

    const publish = async () => {
      if (refreshing || !useStreakStore.getState().data) {
        return;
      }

      const today = readNotices(0, accountCreatedAt);
      dismissNotificationsOfType(
        "streak_at_risk",
        today.streakAtRisk?.id ?? null,
      );
      dismissNotificationsOfType("study_break", today.studyBreak?.id ?? null);

      const candidate = readPending();
      if (!candidate || isNotificationKnown(candidate.notice.id)) {
        return;
      }

      refreshing = true;
      await useStreakStore.getState().fetchStreak({ force: true });
      refreshing = false;

      if (cancelled || useStreakStore.getState().status !== "success") {
        return;
      }

      const pending = readPending();
      if (!pending) {
        return;
      }

      const notification = {
        id: pending.notice.id,
        type: pending.type,
        title: pending.title,
        body: pending.body,
        href: WORKSHOP_PATH,
        createdAt: new Date(pending.notice.notifyAtMs).toISOString(),
        read: false,
      };
      const { created } = ensureNotification(notification);
      if (created) {
        showBrowserNotification(notification);
      }
    };

    void publish();
    const id = window.setInterval(() => void publish(), 30_000);
    const unsubscribe = useStreakStore.subscribe((state, previous) => {
      if (state.status === "success" && state.data !== previous.data) {
        void publish();
      }
    });
    return () => {
      cancelled = true;
      window.clearInterval(id);
      unsubscribe();
    };
  }, [accountCreatedAt, streakAtRisk, studyBreak, reminderHour, t]);

  return null;
}
