import type { NotificationPreferences } from "@/lib/notificationPreferencesStorage";

export type ServerNotificationPreferences = Pick<
  NotificationPreferences,
  "learnMissedDay" | "quizReady" | "emailNotify"
>;

export async function savePreferencesToServer(
  body: ServerNotificationPreferences,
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
