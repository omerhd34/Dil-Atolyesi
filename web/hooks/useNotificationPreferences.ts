"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  NOTIFICATION_PREFERENCES_CHANGED_EVENT,
  readNotificationPreferences,
  updateNotificationPreferences,
  type NotificationPreferences,
} from "@/lib/notificationPreferencesStorage";
import {
  fetchServerPreferences,
  savePreferencesToServer,
} from "@/lib/notificationPreferencesClient";
import { useAuthStore } from "@/store/authStore";

let initialSyncDone = false;
let serverSyncedUserId: string | null = null;

export function useNotificationPreferences() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const userId = useAuthStore((state) => state.user?.id ?? null);
  const [preferences, setPreferences] = useState<NotificationPreferences>(
    DEFAULT_NOTIFICATION_PREFERENCES,
  );

  useEffect(() => {
    setPreferences(readNotificationPreferences());

    function sync(event: Event) {
      const custom = event as CustomEvent<NotificationPreferences>;
      setPreferences(custom.detail ?? readNotificationPreferences());
    }

    window.addEventListener(NOTIFICATION_PREFERENCES_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(NOTIFICATION_PREFERENCES_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!accessToken || initialSyncDone) {
      return;
    }
    initialSyncDone = true;
    const current = readNotificationPreferences();
    void savePreferencesToServer({
      learnMissedDay: current.learnMissedDay,
      emailNotify: current.emailNotify,
    });
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken || !userId || serverSyncedUserId === userId) {
      return;
    }
    serverSyncedUserId = userId;
    const before = readNotificationPreferences();
    void fetchServerPreferences(accessToken).then((server) => {
      if (serverSyncedUserId !== userId) {
        return;
      }
      if (!server) {
        serverSyncedUserId = null;
        return;
      }
      const current = readNotificationPreferences();
      updateNotificationPreferences({
        ...(current.reminderHour === before.reminderHour && {
          reminderHour: server.reminderHour,
        }),
        ...(current.streakAtRisk === before.streakAtRisk && {
          streakAtRisk: server.streakAtRisk,
        }),
        ...(current.studyBreak === before.studyBreak && {
          studyBreak: server.studyBreak,
        }),
        ...(current.testReady === before.testReady && {
          testReady: server.testReady,
        }),
      });
    });
  }, [accessToken, userId]);

  function patchPreferences(patch: Partial<NotificationPreferences>) {
    const next = updateNotificationPreferences(patch);
    setPreferences(next);
    void savePreferencesToServer({
      learnMissedDay: next.learnMissedDay,
      emailNotify: next.emailNotify,
      ...(patch.reminderHour !== undefined && {
        reminderHour: patch.reminderHour,
      }),
      ...(patch.streakAtRisk !== undefined && {
        streakAtRisk: patch.streakAtRisk,
      }),
      ...(patch.studyBreak !== undefined && {
        studyBreak: patch.studyBreak,
      }),
      ...(patch.testReady !== undefined && {
        testReady: patch.testReady,
      }),
    });
    return next;
  }

  return { preferences, patchPreferences };
}
