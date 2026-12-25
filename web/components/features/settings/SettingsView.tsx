"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { Gauge, Languages } from "lucide-react";
import { ChangePasswordSection } from "@/components/features/settings/ChangePasswordSection";
import { LanguageSetting } from "@/components/features/settings/LanguageSetting";
import { NotificationSettingsSection } from "@/components/features/settings/NotificationSettingsSection";
import { ProfileSetting } from "@/components/features/settings/ProfileSetting";
import { ProgressResetSection } from "@/components/features/settings/ProgressResetSection";
import { SettingsLoading } from "@/components/features/settings/SettingsLoading";
import { SettingsSection } from "@/components/features/settings/SettingsSection";
import { DeleteAccountSection } from "@/components/features/settings/DeleteAccountSection";
import { SpeechAccentControl } from "@/components/features/settings/SpeechAccentControl";
import { SpeechBrowserVoiceHint } from "@/components/features/settings/SpeechBrowserVoiceHint";
import { SpeechSettingsPanel } from "@/components/features/settings/SpeechSettingsPanel";
import { SpeechRateControl } from "@/components/features/vocabulary/SpeechRateControl";
import { SpeechVoiceControl } from "@/components/features/vocabulary/SpeechVoiceControl";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { useAuthStore } from "@/store/authStore";

export function SettingsView() {
  const t = useTranslations("Settings");
  const hasUser = useAuthStore((state) => state.user !== null);
  const waitedForUserRef = useRef(false);

  useEffect(() => {
    if (!hasUser) {
      waitedForUserRef.current = true;
      return;
    }
    if (!waitedForUserRef.current) {
      return;
    }
    waitedForUserRef.current = false;
    const targetId = window.location.hash.slice(1);
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView();
    }
  }, [hasUser]);

  if (!hasUser) {
    return <SettingsLoading />;
  }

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
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 xl:grid-rows-[auto_1fr]">
          <ProfileSetting />
          <SettingsSection
            titleId="settings-language"
            title={t("language")}
            description={t("languageHint")}
            icon={<Languages className="size-5" aria-hidden />}
          >
            <LanguageSetting />
          </SettingsSection>
        </div>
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
