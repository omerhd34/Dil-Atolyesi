"use client";

import { Button } from "@/components/ui/Button";

import { useTranslations } from "next-intl";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import {
  Link2,
  Loader2,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
} from "lucide-react";
import { AuthCardHero } from "@/components/features/auth/AuthCardHero";
import { AuthCardNav } from "@/components/features/auth/AuthCardNav";
import { AuthEmailField } from "@/components/features/auth/AuthEmailField";
import { AuthFloatingField } from "@/components/features/auth/AuthFloatingField";
import { AuthFormMessage } from "@/components/features/auth/AuthFormMessage";
import { AuthPasswordToggle } from "@/components/features/auth/AuthPasswordToggle";
import { AuthRememberMe } from "@/components/features/auth/AuthRememberMe";
import { AuthGoogleButton } from "@/components/features/auth/AuthGoogleButton";
import { AuthOAuthDivider } from "@/components/features/auth/AuthOAuthDivider";
import { AuthSubmitButton } from "@/components/features/auth/AuthSubmitButton";
import { AuthTabs } from "@/components/features/auth/AuthTabs";
import { WorkshopAccountLoading } from "@/components/features/auth/WorkshopAccountLoading";
import type { AuthMode } from "@/components/features/auth/auth-types";
import { useRouter } from "@/i18n/navigation";
import { documentLocaleHeaders } from "@/lib/i18n/appLocale";
import { getApiErrorCode } from "@/lib/apiClient";
import { migrateLocalStorageKey } from "@/lib/clientStorageKeys";
import { AUTH_ACCOUNT_PATH } from "@/lib/appPaths";
import { createLoginSchema, createRegisterSchema } from "@/lib/authValidation";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export type { AuthMode };

type WorkshopAccountAuthProps = {
  initialMode?: AuthMode;
  googleAuthEnabled?: boolean;
};

const GOOGLE_ERROR_KEYS = {
  denied: "googleDenied",
  state_invalid: "googleStateInvalid",
  email_unverified: "googleEmailUnverified",
  redirect_mismatch: "googleRedirectMismatch",
  token_failed: "googleTokenFailed",
  account_mismatch: "googleAccountMismatch",
  webview: "googleWebView",
  database_unavailable: "serverUnavailable",
  generic: "googleGeneric",
} as const;

export function WorkshopAccountAuth({
  initialMode = "giris",
  googleAuthEnabled = false,
}: WorkshopAccountAuthProps) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const authStatus = useAuthStore((state) => state.status);
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const isLoggingIn = useAuthStore((state) => state.isLoggingIn);
  const isRegistering = useAuthStore((state) => state.isRegistering);

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    identifier?: string;
    password?: string | boolean;
    confirmPassword?: string;
    terms?: string;
  }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState<string | null>(null);
  const [isSendingForgot, setIsSendingForgot] = useState(false);
  const [loginPressed, setLoginPressed] = useState(false);

  const isLoading = isLoggingIn || isRegistering || isSendingForgot;

  function pulseLoginButton() {
    setLoginPressed(false);
    window.requestAnimationFrame(() => {
      setLoginPressed(true);
    });
  }

  useLayoutEffect(() => {
    if (authStatus === "authenticated") {
      router.replace("/dashboard");
    }
  }, [authStatus, router]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.toString()) {
      return;
    }

    const googleError = params.get("google_error");
    if (googleError) {
      const errorKey =
        GOOGLE_ERROR_KEYS[googleError as keyof typeof GOOGLE_ERROR_KEYS] ??
        GOOGLE_ERROR_KEYS.generic;
      setFormError(t(`errors.${errorKey}`));
    }

    if (authStatus === "anonymous" && params.get("mod") === "kayit") {
      setMode("kayit");
    }

    router.replace(AUTH_ACCOUNT_PATH);
  }, [authStatus, router, t]);

  useEffect(() => {
    if (authStatus !== "anonymous") {
      return;
    }

    const rememberKeys = [
      migrateLocalStorageKey("remember-login"),
      migrateLocalStorageKey("remember-email"),
    ];
    for (const key of rememberKeys) {
      const remembered = window.localStorage.getItem(key);
      if (remembered) {
        setLoginIdentifier(remembered);
        setRememberMe(true);
        break;
      }
    }
  }, [authStatus]);

  const loginSchema = useMemo(
    () =>
      createLoginSchema({
        identifierRequired: t("errors.identifierRequired"),
        emailInvalid: t("errors.emailInvalid"),
        usernameInvalid: t("errors.usernameInvalid"),
        passwordRequired: t("errors.passwordRequired"),
      }),
    [t],
  );

  const registerSchema = useMemo(
    () =>
      createRegisterSchema({
        emailRequired: t("errors.emailRequired"),
        emailInvalid: t("errors.emailInvalid"),
        passwordRequired: t("errors.passwordRequired"),
        passwordMin: t("errors.passwordMin"),
      }),
    [t],
  );

  function switchMode(next: AuthMode) {
    setMode(next);
    setFormError(null);
    setFieldErrors({});
    setSubmittedEmail(null);
    setForgotNotice(null);
    setConfirmPassword("");
    setAcceptedTerms(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  async function onLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    pulseLoginButton();
    setFormError(null);

    const parsed = loginSchema.safeParse({
      identifier: loginIdentifier,
      password,
    });
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        identifier: flat.identifier?.[0],
        password: flat.password?.[0] ? true : undefined,
      });
      return;
    }

    setFieldErrors({});

    try {
      const rememberKey = migrateLocalStorageKey("remember-login");
      const legacyRememberKey = migrateLocalStorageKey("remember-email");
      if (rememberMe) {
        window.localStorage.setItem(rememberKey, parsed.data.identifier);
        window.localStorage.removeItem(legacyRememberKey);
      } else {
        window.localStorage.removeItem(rememberKey);
        window.localStorage.removeItem(legacyRememberKey);
      }

      await login(parsed.data);
      router.replace("/dashboard");
    } catch (error) {
      const code = getApiErrorCode(error);
      if (code === "EMAIL_NOT_VERIFIED") {
        setFormError(t("errors.emailNotVerified"));
        return;
      }
      if (code === "INVALID_CREDENTIALS") {
        setFieldErrors({ password: true });
        setFormError(t("errors.invalidCredentials"));
        return;
      }
      if (code === "USE_GOOGLE_LOGIN") {
        setFormError(t("errors.useGoogleLogin"));
        return;
      }
      if (code === "NETWORK_ERROR") {
        setFormError(t("errors.networkError"));
        return;
      }
      if (code === "INTERNAL_ERROR" || code === "DATABASE_UNAVAILABLE") {
        setFormError(t("errors.serverUnavailable"));
        return;
      }
      if (code === "VALIDATION_ERROR") {
        setFormError(t("errors.emailInvalid"));
        return;
      }
      setFormError(t("errors.generic"));
    }
  }

  async function onRegisterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!acceptedTerms) {
      setFieldErrors({ terms: t("errors.termsRequired") });
      return;
    }

    const parsed = registerSchema.safeParse({
      name,
      email: registerEmail,
      password,
    });
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const passwordMessage = flat.password?.[0];
      setFieldErrors({
        email: flat.email?.[0],
        password:
          passwordMessage === t("errors.passwordRequired")
            ? true
            : passwordMessage,
      });
      return;
    }

    if (password !== confirmPassword) {
      setFieldErrors({ confirmPassword: t("errors.passwordMismatch") });
      return;
    }

    setFieldErrors({});

    try {
      const payload = {
        email: parsed.data.email,
        password: parsed.data.password,
        ...(parsed.data.name ? { name: parsed.data.name } : {}),
      };
      const result = await register(payload);
      setSubmittedEmail(result.email);
    } catch (error) {
      const code = getApiErrorCode(error);
      if (code === "EMAIL_EXISTS") {
        setFormError(t("errors.emailExists"));
        return;
      }
      if (code === "USE_GOOGLE_LOGIN") {
        setFormError(t("errors.useGoogleLogin"));
        return;
      }
      if (code === "NETWORK_ERROR") {
        setFormError(t("errors.networkError"));
        return;
      }
      if (code === "INTERNAL_ERROR" || code === "DATABASE_UNAVAILABLE") {
        setFormError(t("errors.serverUnavailable"));
        return;
      }
      setFormError(t("errors.generic"));
    }
  }

  async function onForgotSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setForgotNotice(null);
    setFormError(null);

    const parsed = registerSchema
      .pick({ email: true })
      .safeParse({ email: forgotEmail });
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setFieldErrors({ email: flat.email?.[0] });
      return;
    }

    setFieldErrors({});
    setIsSendingForgot(true);

    try {
      const response = await fetch("/api/v1/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...documentLocaleHeaders(),
        },
        body: JSON.stringify({ email: parsed.data.email }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const code = data?.code || data?.error?.code;
        if (code === "USE_GOOGLE_LOGIN") {
          setFormError(t("errors.useGoogleLogin"));
          return;
        }
        if (code === "INTERNAL_ERROR" || code === "DATABASE_UNAVAILABLE") {
          setFormError(t("errors.serverUnavailable"));
          return;
        }
        setFormError(data?.message || t("errors.generic"));
        return;
      }

      setForgotNotice(t("forgotSent"));
      setForgotEmail("");
    } catch {
      setFormError(t("errors.networkError"));
    } finally {
      setIsSendingForgot(false);
    }
  }

  if (authStatus === "authenticated") {
    return (
      <WorkshopAccountLoading
        withShell={false}
        googleAuthEnabled={googleAuthEnabled}
      />
    );
  }

  if (authStatus === "unknown") {
    return (
      <WorkshopAccountLoading
        withShell={false}
        googleAuthEnabled={googleAuthEnabled}
      />
    );
  }

  return (
    <div
      className={cn(
        "auth-split",
        mode === "kayit" && "is-register",
        mode === "sifre" && "is-reset",
      )}
    >
      <div className="auth-split-card auth-card">
        <AuthCardNav
          mode={mode}
          loginLabel={t("submitLogin")}
          registerLabel={t("promoRegister")}
          passwordChangeLabel={t("navPasswordChange")}
          onSwitch={switchMode}
        />

        <AuthCardHero
          mode={mode}
          copy={{
            heroWelcomeBack: t("heroWelcomeBack"),
            heroSignInHint: t("heroSignInHint"),
            heroJoinToday: t("heroJoinToday"),
            heroSignUpHint: t("heroSignUpHint"),
            forgotTitle: t("forgotTitle"),
            heroForgotHint: t("heroForgotHint"),
          }}
        />

        <AuthTabs
          mode={mode}
          ariaLabel={t("loginTitle")}
          loginLabel={t("submitLogin")}
          registerLabel={t("promoRegister")}
          onSwitch={switchMode}
        />

        <div className="auth-card-form">
          <div className="auth-card-forms">
            <form
              className="split-form login-form signin"
              onSubmit={onLoginSubmit}
              noValidate
              aria-hidden={mode !== "giris"}
            >
              <div className="split-form-head auth-form-head-sr">
                <h1>{<BoldMessageText text={t("loginTitle")} />}</h1>
              </div>

              <AuthEmailField
                name="identifier"
                label={t("loginIdentifier")}
                value={loginIdentifier}
                onChange={setLoginIdentifier}
                error={fieldErrors.identifier}
                allowUsername
                autoFocus={mode === "giris"}
                startIcon={<User className="size-4" aria-hidden />}
              />

              <AuthFloatingField
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                label={t("password")}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={fieldErrors.password}
                startIcon={<Lock className="size-4" aria-hidden />}
                endIcon={
                  <AuthPasswordToggle
                    show={showPassword}
                    hideLabel={t("hidePassword")}
                    showLabel={t("showPassword")}
                    onToggle={() => setShowPassword((value) => !value)}
                  />
                }
              />

              <div className="split-meta">
                <AuthRememberMe
                  checked={rememberMe}
                  label={t("rememberMe")}
                  onChange={setRememberMe}
                />
                <Button
                  variant="unstyled"
                  type="button"
                  className="auth-forgot-link auth-forgot-link-below-lg"
                  onClick={() => switchMode("sifre")}
                >
                  {<BoldMessageText text={t("forgotPasswordLink")} />}
                </Button>
              </div>

              {formError && mode === "giris" ? (
                <AuthFormMessage>{formError}</AuthFormMessage>
              ) : null}

              <AuthSubmitButton
                className="auth-submit-dark"
                pressed={loginPressed}
                disabled={isLoading}
                onPressAnimationEnd={() => setLoginPressed(false)}
              >
                {isLoggingIn ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <LogIn className="size-4" aria-hidden />
                )}
                {<BoldMessageText text={t("submitLogin")} />}
              </AuthSubmitButton>

              {googleAuthEnabled ? (
                <>
                  <AuthOAuthDivider label={t("googleOrContinue")} />
                  <AuthGoogleButton label={t("continueWithGoogle")} />
                </>
              ) : null}
            </form>

            {submittedEmail ? (
              <div
                className="split-form signup register-form"
                role="status"
                aria-hidden={mode !== "kayit"}
              >
                <div className="split-form-head">
                  <h1>{<BoldMessageText text={t("checkEmailTitle")} />}</h1>
                  <p>{<BoldMessageText text={t("checkEmailBody", { email: submittedEmail })} />}</p>
                </div>
                <AuthSubmitButton
                  type="button"
                  className="auth-submit-dark"
                  onClick={() => switchMode("giris")}
                >
                  <LogIn className="size-4" aria-hidden />
                  {<BoldMessageText text={t("goLogin")} />}
                </AuthSubmitButton>
              </div>
            ) : (
              <form
                className="split-form signup register-form"
                onSubmit={onRegisterSubmit}
                noValidate
                aria-hidden={mode !== "kayit"}
              >
                <div className="split-form-head auth-form-head-sr">
                  <h1>{<BoldMessageText text={t("registerTitle")} />}</h1>
                </div>

                <AuthFloatingField
                  name="name"
                  type="text"
                  autoComplete="name"
                  label={t("nameOptional")}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  startIcon={<User className="size-4" aria-hidden />}
                />

                <AuthEmailField
                  name="email"
                  label={t("email")}
                  value={registerEmail}
                  onChange={setRegisterEmail}
                  error={fieldErrors.email}
                  startIcon={<Mail className="size-4" aria-hidden />}
                />

                <AuthFloatingField
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  label={t("password")}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={fieldErrors.password}
                  startIcon={<Lock className="size-4" aria-hidden />}
                  endIcon={
                    <AuthPasswordToggle
                      show={showPassword}
                      hideLabel={t("hidePassword")}
                      showLabel={t("showPassword")}
                      onToggle={() => setShowPassword((value) => !value)}
                    />
                  }
                />

                <AuthFloatingField
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  label={t("confirmPassword")}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  error={fieldErrors.confirmPassword}
                  startIcon={<Lock className="size-4" aria-hidden />}
                  endIcon={
                    <AuthPasswordToggle
                      show={showConfirmPassword}
                      hideLabel={t("hidePassword")}
                      showLabel={t("showPassword")}
                      onToggle={() => setShowConfirmPassword((value) => !value)}
                    />
                  }
                />

                <div className="agreements">
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) =>
                        setAcceptedTerms(event.target.checked)
                      }
                    />
                    <span>{<BoldMessageText text={t("agreeTerms")} />}</span>
                  </label>
                  {fieldErrors.terms ? (
                    <AuthFormMessage>{fieldErrors.terms}</AuthFormMessage>
                  ) : null}
                </div>

                {formError && mode === "kayit" ? (
                  <AuthFormMessage>{formError}</AuthFormMessage>
                ) : null}

                <AuthSubmitButton
                  className="auth-submit-dark"
                  disabled={isLoading}
                >
                  {isRegistering ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <UserPlus className="size-4" aria-hidden />
                  )}
                  {<BoldMessageText text={t("submitRegister")} />}
                </AuthSubmitButton>

                {googleAuthEnabled ? (
                  <>
                    <AuthOAuthDivider label={t("googleOrContinue")} />
                    <AuthGoogleButton label={t("continueWithGoogle")} />
                  </>
                ) : null}
              </form>
            )}

            <form
              className="split-form reset-form reset"
              onSubmit={onForgotSubmit}
              noValidate
              aria-hidden={mode !== "sifre"}
            >
              <div className="split-form-head auth-form-head-sr">
                <h1>{<BoldMessageText text={t("forgotTitle")} />}</h1>
              </div>

              <AuthEmailField
                name="resetEmail"
                label={t("email")}
                value={forgotEmail}
                onChange={setForgotEmail}
                error={fieldErrors.email}
                autoFocus={mode === "sifre"}
                startIcon={<Mail className="size-4" aria-hidden />}
              />

              {formError && mode === "sifre" ? (
                <AuthFormMessage>{formError}</AuthFormMessage>
              ) : null}

              {forgotNotice ? (
                <AuthFormMessage tone="info">{forgotNotice}</AuthFormMessage>
              ) : null}

              <AuthSubmitButton
                className="auth-submit-dark"
                disabled={isLoading}
              >
                {isSendingForgot ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <Link2 className="size-4" aria-hidden />
                )}
                {<BoldMessageText text={t("submitForgot")} />}
              </AuthSubmitButton>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
