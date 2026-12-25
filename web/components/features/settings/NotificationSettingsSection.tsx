"use client";

import { Button } from "@/components/ui/Button";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  Bell,
  BookOpen,
  CalendarClock,
  Check,
  Clock,
  Dumbbell,
  Flame,
  Mail,
  MonitorSmartphone,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SettingsSection } from "@/components/features/settings/SettingsSection";
import { useNotificationPreferences } from "@/hooks/useNotificationPreferences";
import { requestBrowserNotificationPermission } from "@/lib/browserNotification";
import {
  formatReminderHour,
  REMINDER_HOURS,
} from "@/lib/reminderEmailSchedule";
import { VOCABULARY_PRACTICE_MIN_WORDS } from "@/lib/vocabularyLimits";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

function NotificationRow({
  title,
  description,
  icon,
  checked,
  disabled,
  onCheckedChange,
  extra,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  checked: boolean;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
  extra?: ReactNode;
}) {
  return (
    <li>
      <Button
        variant="unstyled"
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "settings-tile-button interaction-motion group/settings-tile flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60",
          checked
            ? "border-sky-500/45 bg-sky-500/5 dark:border-sky-400/40 dark:bg-sky-400/10"
            : "border-border bg-background/80 hover:border-sky-500/45 hover:bg-sky-500/5 dark:bg-brand-950/40",
        )}
      >
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors duration-950 ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/settings-tile:text-sky-700 dark:bg-brand-900 dark:text-brand-200 dark:group-hover/settings-tile:text-sky-300">
          {icon}
        </span>
        <span className="min-w-0 flex-1 space-y-0.5">
          <span className="block text-sm font-medium text-brand-950 dark:text-brand-100">
            {title}
          </span>
          <span className="block text-xs leading-snug text-brand-600 dark:text-brand-400">
            {description}
          </span>
          {extra}
        </span>
        <span
          className={cn(
            "settings-tile-check inline-flex size-6 shrink-0 items-center justify-center rounded-full transition-colors",
            checked
              ? "bg-sky-600 text-white dark:bg-sky-500 dark:text-sky-950"
              : "bg-brand-100 text-transparent dark:bg-brand-900",
          )}
          aria-hidden
        >
          <Check className="size-3.5" strokeWidth={2.5} />
        </span>
      </Button>
    </li>
  );
}

function ReminderHourRow({
  title,
  description,
  hour,
  disabled,
  onHourChange,
}: {
  title: string;
  description: string;
  hour: number;
  disabled?: boolean;
  onHourChange: (hour: number) => void;
}) {
  return (
    <li
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border border-border bg-background/80 px-3.5 py-3 dark:bg-brand-950/40",
        disabled && "opacity-60",
      )}
    >
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
        <Clock className="size-3.5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1 space-y-0.5">
        <span className="block text-sm font-medium text-brand-950 dark:text-brand-100">
          {title}
        </span>
        <span className="block text-xs leading-snug text-brand-600 dark:text-brand-400">
          {description}
        </span>
      </span>
      <Select
        value={hour}
        disabled={disabled}
        onValueChange={(value) => {
          if (value != null) {
            onHourChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label={title}
          className="shrink-0 cursor-pointer tabular-nums"
        >
          <SelectValue>{formatReminderHour(hour)}</SelectValue>
        </SelectTrigger>
        <SelectContent
          align="end"
          alignItemWithTrigger={false}
          sideOffset={8}
          className="w-68 rounded-2xl bg-white/95 p-1.5 shadow-xl ring-brand-950/10 backdrop-blur-xl dark:bg-brand-950/95 dark:ring-white/15"
        >
          <SelectGroup className="grid grid-cols-4 gap-1">
            {REMINDER_HOURS.map((option) => (
              <SelectItem
                key={option}
                value={option}
                className={cn(
                  "cursor-pointer justify-center rounded-lg px-0 py-2 font-medium tabular-nums transition-colors focus:bg-sky-500/15 dark:focus:bg-sky-400/20 [&>div]:justify-center [&>span]:hidden!",
                  option === hour && "bg-sky-600! text-white! **:text-white!",
                )}
              >
                {formatReminderHour(option)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </li>
  );
}

function NotificationSubsection({
  titleId,
  title,
  ariaLabel,
  children,
}: {
  titleId: string;
  title: string;
  ariaLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3
        id={titleId}
        className="text-sm font-medium text-brand-800 dark:text-brand-200"
      >
        {title}
      </h3>
      <ul className="flex flex-col gap-3" role="group" aria-label={ariaLabel}>
        {children}
      </ul>
    </div>
  );
}

export function NotificationSettingsSection() {
  const t = useTranslations("Settings");
  const user = useAuthStore((state) => state.user);
  const { preferences, patchPreferences } = useNotificationPreferences();
  const [pushHint, setPushHint] = useState<
    "idle" | "unsupported" | "denied" | "granted"
  >("idle");

  const hasVerifiedEmail = Boolean(user?.emailVerifiedAt);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPushHint("unsupported");
      return;
    }
    if (Notification.permission === "granted") {
      setPushHint("granted");
    } else if (Notification.permission === "denied") {
      setPushHint("denied");
    }
  }, []);

  async function handleBrowserPushChange(checked: boolean) {
    if (!checked) {
      patchPreferences({ browserPush: false });
      return;
    }

    const permission = await requestBrowserNotificationPermission();
    if (permission === "unsupported") {
      setPushHint("unsupported");
      patchPreferences({ browserPush: false });
      return;
    }
    if (permission !== "granted") {
      setPushHint("denied");
      patchPreferences({ browserPush: false });
      return;
    }

    setPushHint("granted");
    patchPreferences({ browserPush: true });
  }

  function handleEmailNotifyChange(checked: boolean) {
    if (checked && !hasVerifiedEmail) {
      patchPreferences({ emailNotify: false });
      return;
    }
    patchPreferences({ emailNotify: checked });
  }

  return (
    <SettingsSection
      id="bildirimler"
      className="scroll-mt-24"
      titleId="settings-notifications"
      title={t("notifications")}
      description={t("notificationsHint")}
      icon={<Bell className="size-5" aria-hidden />}
    >
      <div className="flex flex-col gap-4">
        <NotificationSubsection
          titleId="settings-notifications-schedule"
          title={t("notificationsScheduleTitle")}
          ariaLabel={t("notificationsScheduleTitle")}
        >
          <ReminderHourRow
            title={t("notificationsReminderHour")}
            description={t("notificationsReminderHourHint")}
            hour={preferences.reminderHour}
            disabled={
              !preferences.learnMissedDay &&
              !preferences.streakAtRisk &&
              !preferences.studyBreak &&
              !preferences.testReady
            }
            onHourChange={(reminderHour) => patchPreferences({ reminderHour })}
          />
        </NotificationSubsection>

        <NotificationSubsection
          titleId="settings-notifications-reminders"
          title={t("notificationsRemindersTitle")}
          ariaLabel={t("notificationsRemindersTitle")}
        >
          <NotificationRow
            title={t("notificationsLearnMissed")}
            description={t("notificationsLearnMissedHint")}
            icon={<BookOpen className="size-3.5" aria-hidden />}
            checked={preferences.learnMissedDay}
            onCheckedChange={(checked) =>
              patchPreferences({ learnMissedDay: checked })
            }
          />
          <NotificationRow
            title={t("notificationsStreakAtRisk")}
            description={t("notificationsStreakAtRiskHint")}
            icon={<Flame className="size-3.5" aria-hidden />}
            checked={preferences.streakAtRisk}
            onCheckedChange={(checked) =>
              patchPreferences({ streakAtRisk: checked })
            }
          />
          <NotificationRow
            title={t("notificationsTestReady")}
            description={t("notificationsTestReadyHint", {
              min: VOCABULARY_PRACTICE_MIN_WORDS,
            })}
            icon={<Dumbbell className="size-3.5" aria-hidden />}
            checked={preferences.testReady}
            onCheckedChange={(checked) =>
              patchPreferences({ testReady: checked })
            }
          />
          <NotificationRow
            title={t("notificationsStudyBreak")}
            description={t("notificationsStudyBreakHint")}
            icon={<CalendarClock className="size-3.5" aria-hidden />}
            checked={preferences.studyBreak}
            onCheckedChange={(checked) =>
              patchPreferences({ studyBreak: checked })
            }
          />
        </NotificationSubsection>

        <NotificationSubsection
          titleId="settings-notifications-channels"
          title={t("notificationsChannelsTitle")}
          ariaLabel={t("notificationsChannelsTitle")}
        >
          <NotificationRow
            title={t("notificationsEmail")}
            description={t("notificationsEmailHint")}
            icon={<Mail className="size-3.5" aria-hidden />}
            checked={preferences.emailNotify}
            disabled={!hasVerifiedEmail && !preferences.emailNotify}
            onCheckedChange={handleEmailNotifyChange}
            extra={
              !hasVerifiedEmail ? (
                <span className="block text-xs text-amber-700 dark:text-amber-300">
                  {<BoldMessageText text={t("notificationsEmailUnverified")} />}
                </span>
              ) : null
            }
          />

          <NotificationRow
            title={t("notificationsBrowserPush")}
            description={t("notificationsBrowserPushHint")}
            icon={<MonitorSmartphone className="size-3.5" aria-hidden />}
            checked={preferences.browserPush}
            disabled={pushHint === "unsupported"}
            onCheckedChange={(checked) => {
              void handleBrowserPushChange(checked);
            }}
            extra={
              pushHint === "unsupported" ? (
                <span className="block text-xs text-amber-700 dark:text-amber-300">
                  {
                    <BoldMessageText
                      text={t("notificationsBrowserPushUnsupported")}
                    />
                  }
                </span>
              ) : pushHint === "denied" ? (
                <span className="block text-xs text-amber-700 dark:text-amber-300">
                  {
                    <BoldMessageText
                      text={t("notificationsBrowserPushDenied")}
                    />
                  }
                </span>
              ) : null
            }
          />
        </NotificationSubsection>
      </div>
    </SettingsSection>
  );
}
