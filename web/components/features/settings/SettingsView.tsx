"use client";

import { useTranslations } from "next-intl";
import { Gauge, Palette } from "lucide-react";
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

export function SettingsView() {
  const t = useTranslations("Settings");

  return (
    <div className="page-shell">
      <header className="space-y-1.5 border-b border-(--glass-line) pb-5">
        <h1 className="page-title">{t("title")}</h1>
        <p className="page-subtitle mt-0 max-w-2xl">{t("description")}</p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
        <ProfileSetting />
        <NotificationSettingsSection />
      </div>

      <div className="grid gap-5 lg:grid-cols-1 lg:items-start lg:gap-6">
        <SettingsSection
          titleId="settings-speech"
          title={t("speechSettingsTitle")}
          description={t("speechSettingsHint")}
          icon={<Gauge className="size-5" aria-hidden />}
        >
          <div className="space-y-5">
            <SpeechBrowserVoiceHint />
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)] lg:items-stretch">
              <SpeechSettingsPanel>
                <SpeechVoiceControl variant="settings" />
              </SpeechSettingsPanel>
              <SpeechSettingsPanel>
                <SpeechAccentControl variant="settings" />
              </SpeechSettingsPanel>
              <SpeechSettingsPanel>
                <SpeechRateControl variant="settings" />
              </SpeechSettingsPanel>
            </div>
          </div>
        </SettingsSection>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
        <ChangePasswordSection />
        <ProgressResetSection />
      </div>

      <DeleteAccountSection />
    </div>
  );
}
