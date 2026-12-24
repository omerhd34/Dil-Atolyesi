"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { AuthFloatingField } from "@/components/features/auth/AuthFloatingField";
import { AuthFormMessage } from "@/components/features/auth/AuthFormMessage";
import { AuthPasswordToggle } from "@/components/features/auth/AuthPasswordToggle";
import { AuthSubmitButton } from "@/components/features/auth/AuthSubmitButton";
import { Link } from "@/i18n/navigation";
import { documentLocaleHeaders } from "@/lib/i18n/appLocale";
import { AUTH_ACCOUNT_PATH } from "@/lib/appPaths";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type ResetPasswordClientProps = {
  token: string | null;
};

export function ResetPasswordClient({ token }: ResetPasswordClientProps) {
  const t = useTranslations("Auth.resetPassword");
  const tAuth = useTranslations("Auth");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {<BoldMessageText text={t("invalidLink")} />}
        </p>
        <p className="page-subtitle mt-0">
          <Link
            href={AUTH_ACCOUNT_PATH}
            className="font-medium text-brand-800 underline-offset-2 hover:underline dark:text-brand-400"
          >
            {<BoldMessageText text={t("backToLogin")} />}
          </Link>
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="space-y-4">
        <p className="page-subtitle mt-0" aria-live="polite">
          {<BoldMessageText text={t("success")} />}
        </p>
        <p className="page-subtitle mt-0">
          <Link
            href={AUTH_ACCOUNT_PATH}
            className="font-medium text-brand-800 underline-offset-2 hover:underline dark:text-brand-400"
          >
            {<BoldMessageText text={t("goLogin")} />}
          </Link>
        </p>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (newPassword.length < 8) {
      setError(t("errors.passwordMin"));
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(t("errors.passwordMismatch"));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/v1/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...documentLocaleHeaders(),
        },
        body: JSON.stringify({ token, newPassword }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(
          data?.message || data?.error?.message || t("errors.invalidOrExpired"),
        );
        return;
      }

      setDone(true);
    } catch {
      setError(t("errors.network"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="split-form is-standalone space-y-4" onSubmit={handleSubmit} noValidate>
      <AuthFloatingField
        name="newPassword"
        type={showPassword ? "text" : "password"}
        autoComplete="new-password"
        label={t("newPassword")}
        value={newPassword}
        onChange={(event) => setNewPassword(event.target.value)}
        startIcon={<Lock className="size-4" aria-hidden />}
        endIcon={
          <AuthPasswordToggle
            show={showPassword}
            hideLabel={tAuth("hidePassword")}
            showLabel={tAuth("showPassword")}
            onToggle={() => setShowPassword((value) => !value)}
          />
        }
      />

      <AuthFloatingField
        name="confirmPassword"
        type={showConfirmPassword ? "text" : "password"}
        autoComplete="new-password"
        label={t("newPasswordRepeat")}
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        startIcon={<Lock className="size-4" aria-hidden />}
        endIcon={
          <AuthPasswordToggle
            show={showConfirmPassword}
            hideLabel={tAuth("hidePassword")}
            showLabel={tAuth("showPassword")}
            onToggle={() => setShowConfirmPassword((value) => !value)}
          />
        }
      />

      {error ? <AuthFormMessage>{error}</AuthFormMessage> : null}

      <AuthSubmitButton className="auth-submit-dark" disabled={isSubmitting}>
        {isSubmitting ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <Lock className="size-4" aria-hidden />
        )}
        {<BoldMessageText text={t("submit")} />}
      </AuthSubmitButton>
    </form>
  );
}
