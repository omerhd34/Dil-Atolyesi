import type { NotificationPreferences } from "@/lib/notificationPreferencesStorage";

export type ServerNotificationPreferences = Pick<
  NotificationPreferences,
  | "learnMissedDay"
  | "streakAtRisk"
  | "studyBreak"
  | "testReady"
  | "emailNotify"
  | "reminderHour"
>;

export async function savePreferencesToServer(
  body: Partial<ServerNotificationPreferences>,
): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const { useAuthStore } = await import("@/store/authStore");
  const token = useAuthStore.getState().accessToken;
  if (!token) {
    return;
  }

  const { apiRequest } = await import("@/lib/apiClient");
  try {
    await apiRequest<{ saved: true }>("/notifications/preferences", {
      method: "PUT",
      body,
      accessToken: token,
    });
  } catch {}
}

export async function fetchServerPreferences(
  accessToken: string,
): Promise<ServerNotificationPreferences | null> {
  const { apiRequest } = await import("@/lib/apiClient");
  try {
    return await apiRequest<ServerNotificationPreferences>(
      "/notifications/preferences",
      { accessToken },
    );
  } catch {
    return null;
  }
}
