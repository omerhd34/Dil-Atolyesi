"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SettingsSection } from "@/components/features/settings/SettingsSection";
import { getApiErrorCode } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";

type FieldErrors = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

export function ChangePasswordSection() {
  const t = useTranslations("Settings");
  const tAuth = useTranslations("Auth");
  const changePassword = useAuthStore((state) => state.changePassword);
  const setPassword = useAuthStore((state) => state.setPassword);
  const hasPassword = useAuthStore((state) => state.user?.hasPassword ?? true);
  const isChanging = useAuthStore((state) => state.isChangingPassword);
  const isSetting = useAuthStore((state) => state.isSettingPassword);
  const isLoading = isChanging || isSetting;

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<"change" | "set" | null>(null);

  function passwordToggle(show: boolean, onToggle: () => void) {
    return (
      <Button
        variant="unstyled"
        type="button"
        tabIndex={-1}
        disabled={isLoading}
        data-btn-motion="off"
        className="vocabulary-speak-button inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-brand-500 hover:bg-brand-100 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20 disabled:pointer-events-none disabled:opacity-50 dark:text-brand-400 dark:hover:bg-brand-800 dark:hover:text-brand-100 dark:focus-visible:ring-brand-400/20"
        aria-label={show ? tAuth("hidePassword") : tAuth("showPassword")}
        onClick={onToggle}
      >
        {show ? (
          <EyeOff className="size-4" aria-hidden />
        ) : (
          <Eye className="size-4" aria-hidden />
        )}
      </Button>
    );
  }

  function validate(): FieldErrors {
    const errors: FieldErrors = {};

    if (hasPassword && !currentPassword) {
      errors.currentPassword = t("passwordCurrentRequired");
    }

    if (!newPassword) {
      errors.newPassword = t("passwordNewRequired");
    } else if (newPassword.length < 8) {
      errors.newPassword = t("passwordNewMin");
    } else if (
      hasPassword &&
      currentPassword &&
      newPassword === currentPassword
    ) {
      errors.newPassword = t("passwordSameAsCurrent");
    }

    if (!confirmPassword) {
      errors.confirmPassword = t("passwordConfirmRequired");
    } else if (newPassword && confirmPassword !== newPassword) {
      errors.confirmPassword = t("passwordMismatch");
    }

    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);
    setFormError(null);

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const wasSettingPassword = !hasPassword;

    try {
      if (wasSettingPassword) {
        await setPassword({ newPassword });
      } else {
        await changePassword({
          currentPassword,
          newPassword,
        });
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setFieldErrors({});
      setSuccess(wasSettingPassword ? "set" : "change");
    } catch (error) {
      const code = getApiErrorCode(error);

      if (code === "PASSWORD_ALREADY_SET") {
        setFormError(t("passwordAlreadySet"));
        return;
      }

      if (code === "INVALID_CURRENT_PASSWORD") {
        setFieldErrors({ currentPassword: t("passwordCurrentIncorrect") });
        return;
      }
      if (code === "SAME_PASSWORD") {
        setFieldErrors({ newPassword: t("passwordSameAsCurrent") });
        return;
      }
      setFormError(
        wasSettingPassword ? t("passwordSetError") : t("passwordChangeError"),
      );
    }
  }

  return (
    <SettingsSection
      titleId="settings-change-password"
      title={hasPassword ? t("passwordChangeTitle") : t("passwordSetTitle")}
      description={
        hasPassword ? t("passwordChangeSubtitle") : t("passwordSetSubtitle")
      }
      icon={<KeyRound className="size-5" aria-hidden />}
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        {hasPassword ? (
          <Input
            name="currentPassword"
            type={showCurrentPassword ? "text" : "password"}
            autoComplete="current-password"
            label={t("passwordCurrent")}
            value={currentPassword}
            disabled={isLoading}
            error={fieldErrors.currentPassword}
            endIcon={passwordToggle(showCurrentPassword, () =>
              setShowCurrentPassword((value) => !value),
            )}
            onChange={(event) => {
              setCurrentPassword(event.target.value);
              setSuccess(null);
            }}
          />
        ) : null}
        <Input
          name="newPassword"
          type={showNewPassword ? "text" : "password"}
          autoComplete="new-password"
          label={t("passwordNew")}
          value={newPassword}
          disabled={isLoading}
          error={fieldErrors.newPassword}
          endIcon={passwordToggle(showNewPassword, () =>
            setShowNewPassword((value) => !value),
          )}
          onChange={(event) => {
            setNewPassword(event.target.value);
            setSuccess(null);
          }}
        />
        <Input
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          autoComplete="new-password"
          label={t("passwordConfirm")}
          value={confirmPassword}
          disabled={isLoading}
          error={fieldErrors.confirmPassword}
          endIcon={passwordToggle(showConfirmPassword, () =>
            setShowConfirmPassword((value) => !value),
          )}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            setSuccess(null);
          }}
        />

        {formError ? (
          <p className="text-sm text-destructive" role="alert">
            {formError}
          </p>
        ) : null}

        {success ? (
          <p
            className="text-sm text-emerald-700 dark:text-emerald-300"
            role="status"
          >
            {success === "set"
              ? t("passwordSetSuccess")
              : t("passwordChangeSuccess")}
          </p>
        ) : null}

        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? (
            <Loader2 className="size-4 animate-spin text-current" aria-hidden />
          ) : (
            <KeyRound className="size-4 text-current" aria-hidden />
          )}
          {isLoading
            ? t("passwordChangeSubmitting")
            : hasPassword
              ? t("passwordChangeSubmit")
              : t("passwordSetSubmit")}
        </Button>
      </form>
    </SettingsSection>
  );
}
