"use client";

import { useTranslations } from "next-intl";
import { CircleCheckBig, Coins, Download, Zap } from "lucide-react";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNrgStore } from "@/store/nrgStore";

export function MyNrgSection() {
  const g = useTranslations("gamification");
  const t = useTranslations("NRG");
  const d = useTranslations("Dashboard");
  const data = useNrgStore((s) => s.data);
  const setDialogOpen = useNrgStore((s) => s.setDialogOpen);

  const rows = [
    {
      id: "nrg",
      title: t("nrg"),
      info: d("myNrgInfo"),
      Icon: Zap,
      items: [
        {
          key: "nrg",
          label: t("nrg"),
          Icon: Zap,
          iconWrapClass:
            "bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200",
          value: data && `${data.nrg} / ${data.nrgMax}`,
        },
        {
          key: "collect",
          label: g("nrg.dailyCollect"),
          Icon: Download,
          iconWrapClass:
            "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200",
          value: data && `${data.collectsToday} / ${data.collectCap}`,
        },
      ],
    },
    {
      id: "coins",
      title: t("coins"),
      info: d("myCoinInfo"),
      Icon: Coins,
      items: [
        {
          key: "coins",
          label: t("coins"),
          Icon: Coins,
          iconWrapClass:
            "bg-amber-500/15 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200",
          value: data && `${data.coins}`,
        },
        {
          key: "dailyTasks",
          label: g("dailyTasks.label"),
          Icon: CircleCheckBig,
          iconWrapClass:
            "bg-violet-500/15 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200",
          value: data && `${data.dailyTasks.length} / ${data.dailyTaskTotal}`,
        },
      ],
    },
  ];

  return (
    <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
      {rows.map(({ id, title, info, Icon: TitleIcon, items }) => (
        <section
          key={id}
          aria-labelledby={`my-${id}-heading`}
          className="workshop-card h-auto space-y-3 p-4 sm:p-5"
        >
          <h2
            id={`my-${id}-heading`}
            className="workshop-card__label min-w-0 text-base"
          >
            <TitleIcon className="size-5" strokeWidth={1.75} aria-hidden />
            {title}
            <DashboardMetricInfoTooltip description={info} />
          </h2>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {items.map(({ key, label, Icon, iconWrapClass, value }) => (
              <button
                key={key}
                type="button"
                disabled={!data}
                onClick={() => setDialogOpen(true)}
                className="flex cursor-pointer flex-col rounded-xl border border-border/60 bg-surface-muted/60 px-3 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-default dark:border-white/10 dark:bg-white/4"
              >
                <span className="flex w-full items-start justify-between gap-1.5">
                  <span
                    className="text-[0.65rem] font-semibold tracking-[0.06em] text-brand-600 uppercase dark:text-brand-400"
                    lang={key === "coins" ? "en" : undefined}
                  >
                    {label}
                  </span>
                  <span
                    className={cn(
                      "inline-flex size-7 shrink-0 items-center justify-center rounded-full",
                      iconWrapClass,
                    )}
                    aria-hidden
                  >
                    <Icon className="size-3.5" strokeWidth={1.75} />
                  </span>
                </span>
                {data ? (
                  <span className="mt-2 font-display text-2xl font-semibold tracking-tight text-brand-950 tabular-nums dark:text-brand-50">
                    {value}
                  </span>
                ) : (
                  <Skeleton className="mt-2 h-7 w-10 rounded-md" />
                )}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
