"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type DeleteAccountSectionProps = {
  className?: string;
};

export function DeleteAccountSection({ className }: DeleteAccountSectionProps) {
  const t = useTranslations("Settings");
  const router = useRouter();
  const deleteAccount = useAuthStore((state) => state.deleteAccount);
  const isLoading = useAuthStore((state) => state.isDeletingAccount);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState(false);

  async function handleConfirm() {
    setError(false);
    try {
      await deleteAccount();
      setDialogOpen(false);
      router.replace("/");
    } catch {
      setError(true);
    }
  }

  return (
    <>
      <section
        className={cn(
          "workshop-card flex flex-col gap-4 p-5 sm:p-6",
          "border-[color-mix(in_srgb,var(--account-accent)_35%,var(--glass-line))]",
          className,
        )}
        aria-labelledby="settings-delete-account-title"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--account-accent)_18%,transparent)] text-(--account-accent) shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--account-accent)_35%,transparent)] [&_svg]:size-4">
              <Trash2 aria-hidden />
            </span>
            <div className="min-w-0 flex flex-col gap-1">
              <h2
                id="settings-delete-account-title"
                className="section-title text-base font-semibold text-(--account-accent)"
              >
                {<BoldMessageText text={t("accountDeleteTitle")} />}
              </h2>
              <p className="text-sm leading-relaxed text-brand-600 dark:text-brand-400">
                {<BoldMessageText text={t("accountDeleteSubtitle")} />}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="w-full shrink-0 border border-[color-mix(in_srgb,var(--account-accent)_40%,transparent)] bg-transparent font-semibold text-(--account-accent) shadow-none hover:bg-[color-mix(in_srgb,var(--account-accent)_12%,transparent)] lg:w-auto"
            disabled={isLoading}
            onClick={() => {
              setError(false);
              setDialogOpen(true);
            }}
          >
            <Trash2 className="size-4" aria-hidden />
            {<BoldMessageText text={t("accountDeleteButton")} />}
          </Button>
        </div>

        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {<BoldMessageText text={t("accountDeleteError")} />}
          </p>
        ) : null}
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {<BoldMessageText text={t("accountDeleteConfirmTitle")} />}
            </DialogTitle>
            <DialogDescription>
              {<BoldMessageText text={t("accountDeleteConfirmBody")} />}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => setDialogOpen(false)}
            >
              {<BoldMessageText text={t("accountDeleteCancel")} />}
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={isLoading}
              onClick={() => {
                void handleConfirm();
              }}
            >
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <Trash2 className="size-4" aria-hidden />
              )}
              {<BoldMessageText text={t("accountDeleteConfirm")} />}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
