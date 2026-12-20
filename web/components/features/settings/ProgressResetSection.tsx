"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SettingsSection } from "@/components/features/settings/SettingsSection";
import { clearClientProgressForScope } from "@/lib/progressResetClient";
import { useVocabularyStore } from "@/store/vocabularyStore";
import type { ProgressResetScope } from "@/types/api";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const SCOPES: ProgressResetScope[] = [
  "grammar",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
  "all",
];

export function ProgressResetSection() {
  const t = useTranslations("Settings");
  const tSkills = useTranslations("Skills");
  const resetProgress = useVocabularyStore((state) => state.resetProgress);
  const isLoading = useVocabularyStore((state) => state.isResettingProgress);
  const [pendingScope, setPendingScope] = useState<ProgressResetScope | null>(
    null,
  );
  const [error, setError] = useState(false);
  const [doneScope, setDoneScope] = useState<ProgressResetScope | null>(null);

  async function handleConfirm() {
    if (!pendingScope) {
      return;
    }

    setError(false);
    try {
      await resetProgress({ scope: pendingScope });
      clearClientProgressForScope(pendingScope);
      setDoneScope(pendingScope);
      setPendingScope(null);
    } catch {
      setError(true);
    }
  }

  return (
    <SettingsSection
      titleId="settings-progress-reset"
      title={t("progressResetTitle")}
      description={t("progressResetSubtitle")}
      icon={<RotateCcw className="size-5" aria-hidden />}
    >
      <ul className="grid grid-cols-1 gap-3 @xs:grid-cols-2">
        {SCOPES.map((scope) => (
          <li
            key={scope}
            className={scope === "all" ? "@xs:col-span-2" : "min-w-0"}
          >
            <Button
              variant="unstyled"
              type="button"
              disabled={isLoading}
              onClick={() => {
                setDoneScope(null);
                setError(false);
                setPendingScope(scope);
              }}
              className="settings-tile-button interaction-motion group/settings-tile flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border border-border bg-background/80 px-3.5 py-3 text-left hover:border-sky-500/45 hover:bg-sky-500/5 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-brand-950/40 dark:hover:text-sky-300"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors duration-[950ms] ease-[cubic-bezier(0.33,0,0.2,1)] group-hover/settings-tile:text-sky-700 dark:bg-brand-900 dark:text-brand-200 dark:group-hover/settings-tile:text-sky-300">
                <RotateCcw className="size-3.5" aria-hidden />
              </span>
              <span className="min-w-0 truncate text-sm font-medium text-brand-950 dark:text-brand-100">
                {scope === "all"
                  ? t("progressResetScope.all.title")
                  : tSkills(`${scope}.en`)}
              </span>
            </Button>
          </li>
        ))}
      </ul>

      {error && !pendingScope ? (
        <p className="text-sm text-destructive" role="alert">
          {<BoldMessageText text={t("progressResetError")} />}
        </p>
      ) : null}

      <Dialog
        open={pendingScope !== null}
        onOpenChange={(open) => {
          if (!open) {
            setPendingScope(null);
            setError(false);
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {<BoldMessageText text={t("progressResetConfirmTitle")} />}
            </DialogTitle>
            <DialogDescription>
              {pendingScope
                ? t(`progressResetScope.${pendingScope}.confirm`)
                : null}
            </DialogDescription>
          </DialogHeader>
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {<BoldMessageText text={t("progressResetError")} />}
            </p>
          ) : null}
          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => {
                setPendingScope(null);
                setError(false);
              }}
            >
              <X data-icon="inline-start" aria-hidden />
              {<BoldMessageText text={t("progressResetCancel")} />}
            </Button>
            <Button
              type="button"
              disabled={isLoading}
              onClick={() => {
                void handleConfirm();
              }}
            >
              <RotateCcw data-icon="inline-start" aria-hidden />
              {<BoldMessageText text={t("progressResetConfirm")} />}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={doneScope !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDoneScope(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-sm" showCloseButton={false}>
          <DialogHeader className="items-center text-center sm:items-center sm:text-center">
            <span className="mx-auto mb-1 flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
              <CheckCircle2 className="size-7" aria-hidden />
            </span>
            <DialogTitle className="font-display text-2xl text-emerald-700 dark:text-emerald-300">
              {doneScope ? t(`progressResetScope.${doneScope}.success`) : null}
            </DialogTitle>
            <DialogDescription className="sr-only">
              {doneScope ? t(`progressResetScope.${doneScope}.success`) : null}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button
              type="button"
              className="w-full sm:w-auto"
              onClick={() => setDoneScope(null)}
            >
              {<BoldMessageText text={t("progressResetSuccessClose")} />}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SettingsSection>
  );
}
