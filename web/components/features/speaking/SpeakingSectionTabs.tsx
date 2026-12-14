"use client";

import { Button } from "@/components/ui/Button";

import { useTranslations } from "next-intl";
import { MessagesSquare, PencilLine } from "lucide-react";
import type { SpeakingSectionTab } from "@/lib/speakingSectionTab";
import { cn } from "@/lib/utils";

type SpeakingSectionTabsProps = {
  activeTab: SpeakingSectionTab;
  onChange: (tab: SpeakingSectionTab) => void;
};

export function SpeakingSectionTabs({
  activeTab,
  onChange,
}: SpeakingSectionTabsProps) {
  const t = useTranslations("Speaking");

  return (
    <nav
      aria-label={t("tabsAria")}
      className="flex gap-1 border-b border-border"
    >
      {(
        [
          { id: "model" as const, label: t("tabModel"), Icon: MessagesSquare },
          { id: "practice" as const, label: t("tabPractice"), Icon: PencilLine },
        ] as const
      ).map((tab) => (
        <Button variant="unstyled"
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            "interaction-motion inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-base",
            activeTab === tab.id
              ? "font-semibold text-sky-600 dark:text-sky-400"
              : "font-medium text-brand-500 hover:text-sky-700 dark:text-brand-400 dark:hover:text-sky-300",
          )}
          aria-current={activeTab === tab.id ? "page" : undefined}
        >
          <tab.Icon className="size-4" aria-hidden />
          {tab.label}
        </Button>
      ))}
    </nav>
  );
}
