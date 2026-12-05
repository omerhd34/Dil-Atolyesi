"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  NOTIFICATION_PREFERENCES_CHANGED_EVENT,
  readNotificationPreferences,
  updateNotificationPreferences,
  type NotificationPreferences,
} from "@/lib/notificationPreferencesStorage";
import { savePreferencesToServer } from "@/lib/notificationPreferencesClient";
import { useAuthStore } from "@/store/authStore";

export function useNotificationPreferences() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const initialSyncDone = useRef(false);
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
    if (!accessToken || initialSyncDone.current) {
      return;
    }
    initialSyncDone.current = true;
    const current = readNotificationPreferences();
    void savePreferencesToServer({
      learnMissedDay: current.learnMissedDay,
      emailNotify: current.emailNotify,
    });
  }, [accessToken]);

  function patchPreferences(patch: Partial<NotificationPreferences>) {
    const next = updateNotificationPreferences(patch);
    setPreferences(next);
    void savePreferencesToServer({
      learnMissedDay: next.learnMissedDay,
      emailNotify: next.emailNotify,
    });
    return next;
  }

  return { preferences, patchPreferences };
}
