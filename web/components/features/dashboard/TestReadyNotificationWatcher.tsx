"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useNotificationPreferences } from "@/hooks/useNotificationPreferences";
import { apiRequest } from "@/lib/apiClient";
import { showBrowserNotification } from "@/lib/browserNotification";
import { formatLocalDateKey, getLocalTimeSlotMs } from "@/lib/localDateTime";
import {
  dismissNotificationsOfType,
  ensureNotification,
  isNotificationKnown,
} from "@/lib/notificationsStorage";
import { REMINDER_EMAIL_TIME_ZONE } from "@/lib/reminderEmailSchedule";
import { WORKSHOP_VOCABULARY_PRACTICE_PATH } from "@/lib/workshopSectionRoutes";
import { useAuthStore } from "@/store/authStore";
import type { VocabularyTestReadinessPayload } from "@/types/api";

export function TestReadyNotificationWatcher() {
  const t = useTranslations("Dashboard");
  const accessToken = useAuthStore((state) => state.accessToken);
  const { preferences } = useNotificationPreferences();
  const { testReady, reminderHour } = preferences;

  useEffect(() => {
    if (!accessToken) {
      return;
    }

    let cancelled = false;
    let checking = false;
    let checkedId: string | null = null;

    const publish = async () => {
      const nowMs = Date.now();
      const dateKey = formatLocalDateKey(
        new Date(nowMs),
        REMINDER_EMAIL_TIME_ZONE,
      );
      const id = `test-ready-${dateKey}`;
      dismissNotificationsOfType("test_ready", id);

      const notifyAtMs = getLocalTimeSlotMs(
        nowMs,
        reminderHour,
        0,
        REMINDER_EMAIL_TIME_ZONE,
      );
      if (
        !testReady ||
        notifyAtMs == null ||
        checking ||
        checkedId === id ||
        isNotificationKnown(id)
      ) {
        return;
      }

      checking = true;
      try {
        const readiness = await apiRequest<VocabularyTestReadinessPayload>(
          "/vocabulary/test/readiness",
          { accessToken },
        );
        if (cancelled) {
          return;
        }
        checkedId = id;
        if (!readiness.ready) {
          return;
        }

        const notification = {
          id,
          type: "test_ready" as const,
          title: t("testReadyNotificationTitle"),
          body: t("testReadyNotificationBody", { count: readiness.wordCount }),
          href: WORKSHOP_VOCABULARY_PRACTICE_PATH,
          createdAt: new Date(notifyAtMs).toISOString(),
          read: false,
        };
        const { created } = ensureNotification(notification);
        if (created) {
          showBrowserNotification(notification);
        }
      } catch {
      } finally {
        checking = false;
      }
    };

    void publish();
    const intervalId = window.setInterval(() => void publish(), 30_000);
    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [accessToken, testReady, reminderHour, t]);

  return null;
}
