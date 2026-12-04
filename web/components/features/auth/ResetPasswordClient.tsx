"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Lock } from "lucide-react";
import { AuthFloatingField } from "@/components/features/auth/AuthFloatingField";
import { AuthFormMessage } from "@/components/features/auth/AuthFormMessage";
import { AuthPasswordToggle } from "@/components/features/auth/AuthPasswordToggle";
import { AuthSubmitButton } from "@/components/features/auth/AuthSubmitButton";
import { Link } from "@/i18n/navigation";
import { AUTH_ACCOUNT_PATH } from "@/lib/appPaths";

type ResetPasswordClientProps = {
  token: string | null;
};

export function ResetPasswordClient({ token }: ResetPasswordClientProps) {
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
          Şifre sıfırlama bağlantısı geçersiz veya eksik.
        </p>
        <p className="page-subtitle mt-0">
          <Link
            href={AUTH_ACCOUNT_PATH}
            className="font-medium text-brand-800 underline-offset-2 hover:underline dark:text-brand-400"
          >
            Giriş ekranına dön
          </Link>
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="space-y-4">
        <p className="page-subtitle mt-0" aria-live="polite">
          Şifren başarıyla güncellendi. Yeni şifrenle giriş yapabilirsin.
        </p>
        <p className="page-subtitle mt-0">
          <Link
            href={AUTH_ACCOUNT_PATH}
            className="font-medium text-brand-800 underline-offset-2 hover:underline dark:text-brand-400"
          >
            Giriş yap
          </Link>
        </p>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (newPassword.length < 8) {
      setError("Yeni şifren en az 8 karakter olmalıdır.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Girdiğin şifreler eşleşmiyor.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/v1/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(
          data?.message ||
            data?.error?.message ||
            "Şifre sıfırlama bağlantısı geçersiz veya süresi dolmuş.",
        );
        return;
      }

      setDone(true);
    } catch {
      setError("Sunucuya bağlanılamadı, lütfen tekrar dene.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="split-form space-y-4" onSubmit={handleSubmit} noValidate>
      <AuthFloatingField
        name="newPassword"
        type={showPassword ? "text" : "password"}
        autoComplete="new-password"
        label="Yeni Şifre"
        value={newPassword}
        onChange={(event) => setNewPassword(event.target.value)}
        startIcon={<Lock className="size-4" aria-hidden />}
        endIcon={
          <AuthPasswordToggle
            show={showPassword}
            hideLabel="Şifreyi gizle"
            showLabel="Şifreyi göster"
            onToggle={() => setShowPassword((value) => !value)}
          />
        }
      />

      <AuthFloatingField
        name="confirmPassword"
        type={showConfirmPassword ? "text" : "password"}
        autoComplete="new-password"
        label="Yeni Şifre (Tekrar)"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        startIcon={<Lock className="size-4" aria-hidden />}
        endIcon={
          <AuthPasswordToggle
            show={showConfirmPassword}
            hideLabel="Şifreyi gizle"
            showLabel="Şifreyi göster"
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
        Şifreyi Güncelle
      </AuthSubmitButton>
    </form>
  );
}
