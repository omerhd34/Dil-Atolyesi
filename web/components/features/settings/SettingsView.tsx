"use client";

import { useTranslations } from "next-intl";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { Gauge } from "lucide-react";
import { ChangePasswordSection } from "@/components/features/settings/ChangePasswordSection";
import { NotificationSettingsSection } from "@/components/features/settings/NotificationSettingsSection";
import { ProfileSetting } from "@/components/features/settings/ProfileSetting";
import { ProgressResetSection } from "@/components/features/settings/ProgressResetSection";
import { SettingsSection } from "@/components/features/settings/SettingsSection";
import { DeleteAccountSection } from "@/components/features/settings/DeleteAccountSection";
import { SpeechAccentControl } from "@/components/features/settings/SpeechAccentControl";
import { SpeechBrowserVoiceHint } from "@/components/features/settings/SpeechBrowserVoiceHint";
import { SpeechSettingsPanel } from "@/components/features/settings/SpeechSettingsPanel";
import { SpeechRateControl } from "@/components/features/vocabulary/SpeechRateControl";
import { SpeechVoiceControl } from "@/components/features/vocabulary/SpeechVoiceControl";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function SettingsView() {
  const t = useTranslations("Settings");

  return (
    <div className="page-shell page-shell--settings">
      <header className="flex flex-col gap-1.5 border-b border-(--glass-line) pb-5">
        <h1 className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span>{<BoldMessageText text={t("title")} />}</span>
          {getDistinctSecondaryTitle(t("title"), t("titleEn")) ? (
            <EnglishTitleMark>
              {<BoldMessageText text={t("titleEn")} />}
            </EnglishTitleMark>
          ) : null}
        </h1>
        <p className="page-subtitle mt-0 max-w-2xl">
          {<BoldMessageText text={t("description")} />}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-2 xl:items-stretch">
        <ProfileSetting />
        <NotificationSettingsSection />
      </div>

      <SettingsSection
        className="h-auto"
        titleId="settings-speech"
        title={t("speechSettingsTitle")}
        description={t("speechSettingsHint")}
        icon={<Gauge className="size-5" aria-hidden />}
      >
        <div className="flex min-w-0 flex-col gap-4">
          <SpeechBrowserVoiceHint />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)] xl:items-stretch">
            <SpeechSettingsPanel>
              <SpeechVoiceControl variant="settings" />
            </SpeechSettingsPanel>
            <SpeechSettingsPanel>
              <SpeechAccentControl variant="settings" />
            </SpeechSettingsPanel>
            <SpeechSettingsPanel className="md:col-span-2 xl:col-span-1">
              <SpeechRateControl variant="settings" />
            </SpeechSettingsPanel>
          </div>
        </div>
      </SettingsSection>

      <div className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-2 xl:items-stretch">
        <ChangePasswordSection />
        <ProgressResetSection />
      </div>

      <DeleteAccountSection className="mt-auto shrink-0" />
    </div>
  );
}
