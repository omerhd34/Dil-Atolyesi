"use client";

import { Button } from "@/components/ui/Button";

import { useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { Bell, CheckCheck, ChevronRight, Settings, Trash2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { NotificationFeaturedAlert } from "@/components/features/dashboard/NotificationFeaturedAlert";
import { NotificationItem } from "@/components/features/dashboard/NotificationItem";
import { useAppNotifications } from "@/hooks/useAppNotifications";
import { formatNotificationTime } from "@/lib/notificationsPanelUtils";
import type {
  AppNotification,
  AppNotificationType,
} from "@/lib/notificationsStorage";
import { WORKSHOP_NOTIFICATIONS_PATH } from "@/lib/workshopSectionRoutes";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type NotificationFilter = "all" | AppNotificationType;

const notificationWorkshopButtonClassName =
  "cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/50";

const notificationWorkshopTabClassName = cn(
  notificationWorkshopButtonClassName,
  "notification-filter-tab inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-none",
);

type NotificationsPanelProps = {
  layout: "popover" | "page";
  onItemOpen?: () => void;
  showPageLink?: boolean;
  headerAction?: ReactNode;
};

export function NotificationsPanel({
  layout,
  onItemOpen,
  showPageLink = layout === "popover",
  headerAction,
}: NotificationsPanelProps) {
  const t = useTranslations("Dashboard");
  const {
    notifications,
    unreadCount,
    markRead,
    markAllRead,
    dismiss,
    dismissAll,
  } = useAppNotifications();
  const [filter, setFilter] = useState<NotificationFilter>("all");
  const isPage = layout === "page";

  const counts = useMemo(() => {
    const quiz = notifications.filter((item) => item.type === "quiz_ready");
    const study = notifications.filter(
      (item) => item.type === "learn_missed_day",
    );
    return {
      all: notifications.length,
      quiz_ready: quiz.length,
      learn_missed_day: study.length,
    };
  }, [notifications]);

  const featured = useMemo(
    () =>
      notifications.find((item) => item.type === "quiz_ready" && !item.read) ??
      null,
    [notifications],
  );

  const showFeatured = Boolean(featured) && filter !== "learn_missed_day";

  const filtered = useMemo(() => {
    const byType =
      filter === "all"
        ? notifications
        : notifications.filter((item) => item.type === filter);

    if (!showFeatured || !featured) {
      return byType;
    }

    return byType.filter((item) => item.id !== featured.id);
  }, [featured, filter, notifications, showFeatured]);

  const { today, earlier } = useMemo(() => {
    const now = new Date();
    const todayItems = filtered.filter((item) => {
      const created = new Date(item.createdAt);
      return (
        created.getFullYear() === now.getFullYear() &&
        created.getMonth() === now.getMonth() &&
        created.getDate() === now.getDate()
      );
    });
    const earlierItems = filtered.filter((item) => {
      const created = new Date(item.createdAt);
      return !(
        created.getFullYear() === now.getFullYear() &&
        created.getMonth() === now.getMonth() &&
        created.getDate() === now.getDate()
      );
    });
    return { today: todayItems, earlier: earlierItems };
  }, [filtered]);

  const filters: { id: NotificationFilter; label: string; count: number }[] = [
    { id: "all", label: t("notificationsFilterAll"), count: counts.all },
    {
      id: "quiz_ready",
      label: t("notificationsFilterQuiz"),
      count: counts.quiz_ready,
    },
    {
      id: "learn_missed_day",
      label: t("notificationsFilterStudy"),
      count: counts.learn_missed_day,
    },
  ];

  const isCompletelyEmpty = notifications.length === 0;

  function typeLabel(type: AppNotificationType): string | undefined {
    if (type === "quiz_ready") {
      return t("notificationsTypeQuiz");
    }
    return isPage ? t("notificationsTypeStudy") : undefined;
  }

  function renderGroup(label: string, items: AppNotification[]): ReactNode {
    if (items.length === 0) {
      return null;
    }

    return (
      <div className="space-y-2">
        <p className="px-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
          {label}
        </p>
        <ul className="space-y-2">
          {items.map((item) => (
            <NotificationItem
              key={item.id}
              item={item}
              layout={layout}
              typeLabel={typeLabel(item.type)}
              timeLabel={formatNotificationTime(item.createdAt)}
              dismissLabel={t("notificationsDismiss")}
              onOpen={() => {
                markRead(item.id);
                onItemOpen?.();
              }}
              onDismiss={() => dismiss(item.id)}
            />
          ))}
        </ul>
      </div>
    );
  }

  const actionButtons = (
    <div
      className={cn(
        "flex items-center gap-1.5",
        isPage ? "shrink-0" : "w-full",
      )}
    >
      {unreadCount > 0 ? (
        <Button
          variant={isPage ? "ghost" : "unstyled"}
          size={isPage ? "sm" : undefined}
          type="button"
          className={cn(
            notificationWorkshopButtonClassName,
            isPage
              ? "text-brand-700 dark:text-brand-200"
              : "inline-flex gap-1 px-1 py-0.5 text-xs font-medium text-brand-600 hover:text-sky-700 dark:text-brand-400 dark:hover:text-sky-300",
          )}
          onClick={markAllRead}
        >
          <CheckCheck className="size-3.5" aria-hidden />
          {<BoldMessageText text={t("notificationsMarkAllRead")} />}
        </Button>
      ) : null}
      <div className={cn("flex items-center gap-1.5", !isPage && "ml-auto")}>
        <Button
          variant={isPage ? "ghost" : "unstyled"}
          size={isPage ? "sm" : undefined}
          type="button"
          className={cn(
            notificationWorkshopButtonClassName,
            isPage
              ? "text-brand-700 hover:text-destructive dark:text-brand-200"
              : "inline-flex items-center gap-1 px-1 py-0.5 text-xs font-medium text-brand-600 hover:text-destructive dark:text-brand-400 dark:hover:text-red-300",
          )}
          onClick={dismissAll}
        >
          <Trash2 className="size-3.5" aria-hidden />
          {<BoldMessageText text={t("notificationsDismissAll")} />}
        </Button>
        {headerAction}
      </div>
    </div>
  );

  const filterTabs = (
    <div
      className={cn("flex gap-1.5 overflow-x-auto", isPage && "min-w-0 flex-1")}
      role="tablist"
      aria-label={t("notifications")}
    >
      {filters.map((item) => {
        const active = filter === item.id;
        return (
          <Button
            variant="unstyled"
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-btn-motion="off"
            className={cn(
              notificationWorkshopTabClassName,
              active
                ? "border-sky-600/40 bg-sky-500/15 font-semibold text-sky-950 dark:border-sky-400/50 dark:bg-sky-500/20 dark:text-sky-50"
                : "border-transparent bg-muted/50 text-brand-700 hover:bg-muted hover:text-brand-950 dark:bg-white/5 dark:text-brand-300 dark:hover:bg-white/10 dark:hover:text-brand-50",
            )}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
            <span
              className={cn(
                "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[0.65rem] font-semibold transition-none",
                active
                  ? "bg-sky-600 text-white dark:bg-sky-400 dark:text-sky-950"
                  : "bg-background/80 text-brand-600 dark:bg-white/10 dark:text-brand-300",
              )}
            >
              {item.count}
            </span>
          </Button>
        );
      })}
    </div>
  );

  const listBody = (
    <div
      className={cn(
        "min-h-0 overflow-y-auto",
        isCompletelyEmpty ? "space-y-0" : "space-y-4",
        isPage ? "max-h-none flex-1" : "max-h-80 px-2 py-2",
      )}
    >
      {showFeatured && featured ? (
        <NotificationFeaturedAlert
          item={featured}
          reviewLabel={t("notificationsReview")}
          onOpen={() => {
            markRead(featured.id);
            onItemOpen?.();
          }}
        />
      ) : null}

      {filtered.length === 0 && !showFeatured ? (
        <div
          className={cn(
            "flex flex-col items-center gap-3 text-center",
            isCompletelyEmpty ? "py-8" : "py-10",
          )}
        >
          <span
            className="flex size-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
            aria-hidden
          >
            <Bell className="size-5" strokeWidth={1.75} />
          </span>
          <p className="max-w-xs text-sm text-brand-600 dark:text-brand-400">
            {<BoldMessageText text={t("notificationsEmpty")} />}
          </p>
        </div>
      ) : (
        <>
          {renderGroup(t("notificationsToday"), today)}
          {renderGroup(t("notificationsEarlier"), earlier)}
        </>
      )}
    </div>
  );

  const footer = (
    <div className={cn("shrink-0", !isPage && "border-t border-border")}>
      {showPageLink ? (
        <Link
          href={WORKSHOP_NOTIFICATIONS_PATH}
          data-btn-motion="off"
          onClick={onItemOpen}
          className={cn(
            notificationWorkshopButtonClassName,
            "notification-settings-link flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-brand-800 hover:bg-muted/70 dark:text-brand-100 dark:hover:bg-white/5",
          )}
        >
          {<BoldMessageText text={t("notificationsOpenPage")} />}
          <ChevronRight
            className="notification-settings-chevron size-4 opacity-60"
            aria-hidden
          />
        </Link>
      ) : null}
      <Link
        href="/settings#bildirimler"
        data-btn-motion="off"
        onClick={onItemOpen}
        className={cn(
          notificationWorkshopButtonClassName,
          "notification-settings-link flex items-center justify-between gap-2 text-sm font-medium text-brand-800 dark:text-brand-100",
          isPage
            ? "rounded-2xl border border-border/70 px-4 py-3 hover:bg-muted/55"
            : "px-4 py-3 hover:bg-muted/70 dark:hover:bg-white/5",
          !isPage && showPageLink && "border-t border-border",
        )}
      >
        <span className="inline-flex items-center gap-2">
          <Settings className="size-4 opacity-70" aria-hidden />
          {<BoldMessageText text={t("notificationsSettings")} />}
        </span>
        <ChevronRight
          className="notification-settings-chevron size-4 opacity-60"
          aria-hidden
        />
      </Link>
    </div>
  );

  if (isPage) {
    return (
      <section
        className="w-full space-y-4"
        aria-labelledby="notifications-heading"
      >
        <header className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-200">
            <Bell className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0 space-y-1">
            <h1
              id="notifications-heading"
              className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>{<BoldMessageText text={t("notifications")} />}</span>
              <EnglishTitleMark>
                {<BoldMessageText text={t("notificationsEn")} />}
              </EnglishTitleMark>
            </h1>
            {unreadCount > 0 ? (
              <p className="page-subtitle mt-0">
                {
                  <BoldMessageText
                    text={t("unreadNotifications", { count: unreadCount })}
                  />
                }
              </p>
            ) : null}
          </div>
        </header>

        <div className="workshop-card space-y-4 p-4 sm:p-5">
          {!isCompletelyEmpty ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              {filterTabs}
              {actionButtons}
            </div>
          ) : null}
          {listBody}
          {footer}
        </div>
      </section>
    );
  }

  return (
    <div className="flex min-h-0 flex-col overflow-hidden">
      {!isCompletelyEmpty ? (
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border py-2 pr-2 pl-3">
          {actionButtons}
        </div>
      ) : null}

      {!isCompletelyEmpty ? (
        <div className="shrink-0 border-b border-border px-2 py-2">
          {filterTabs}
        </div>
      ) : null}

      {listBody}
      {footer}
    </div>
  );
}
