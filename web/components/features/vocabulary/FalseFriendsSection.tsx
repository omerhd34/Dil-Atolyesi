"use client";

import { useTranslations } from "next-intl";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { Languages } from "lucide-react";
import { FalseFriendsTable } from "@/components/features/vocabulary/FalseFriendsTable";
import { falseFriends } from "@/data/vocabulary/falseFriends";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function FalseFriendsSection() {
  const t = useTranslations("Vocabulary");

  return (
    <section aria-labelledby="false-friends-heading" className="space-y-6">
      <SectionPageHeading
        id="false-friends-heading"
        title={t("falseFriendsTitle")}
        titleEn={t("falseFriendsTitleEn")}
        subtitle={t("falseFriendsSubtitle")}
        icon={Languages}
        iconClassName="border-teal-500/30 bg-teal-500/12 text-teal-800 dark:text-teal-200"
      />

      <div className="rounded-2xl border border-dashed border-brand-300/80 bg-brand-50/50 px-4 py-3 text-sm text-brand-900 dark:border-brand-700 dark:bg-brand-950/30 dark:text-brand-100">
        {<BoldMessageText text={t("falseFriendsHint")} />}
      </div>

      <FalseFriendsTable entries={falseFriends} />
    </section>
  );
}
