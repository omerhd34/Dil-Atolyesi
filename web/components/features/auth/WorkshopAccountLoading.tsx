"use client";

import { useTranslations } from "next-intl";
import { AuthTabs } from "@/components/features/auth/AuthTabs";
import { WorkshopAccountShell } from "@/components/features/auth/WorkshopAccountShell";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { Skeleton } from "@/components/ui/skeleton";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type WorkshopAccountLoadingProps = {
  withShell?: boolean;
  googleAuthEnabled?: boolean;
};

function AuthFieldSkeleton() {
  return (
    <div className="field" aria-hidden>
      <Skeleton className="h-[54px] w-full max-w-none rounded-full" />
    </div>
  );
}

export function WorkshopAccountLoading({
  withShell = true,
  googleAuthEnabled = false,
}: WorkshopAccountLoadingProps) {
  const t = useTranslations("Auth");

  const skeleton = (
    <LoadingStatus
      label={t("accountLoading")}
      className="auth-split auth-account-loading"
    >
      <div className="auth-split-card auth-card" aria-hidden>
        <ul className="auth-card-nav auth-account-loading-nav">
          {Array.from({ length: 3 }, (_, index) => (
            <li key={index} className="auth-card-nav-item">
              <Skeleton className="size-9 rounded-xl" />
            </li>
          ))}
        </ul>

        <div className="auth-card-hero auth-account-loading-hero">
          <Skeleton className="size-full min-h-[var(--auth-card-min-h)] rounded-none" />
        </div>

        <div className="pointer-events-none select-none">
          <AuthTabs
            mode="giris"
            ariaLabel={t("loginTitle")}
            loginLabel={t("submitLogin")}
            registerLabel={t("promoRegister")}
            onSwitch={() => {}}
          />
        </div>

        <div className="auth-card-form">
          <div className="auth-card-forms">
            <div className="split-form login-form signin pointer-events-none select-none">
              <div className="split-form-head auth-form-head-sr">
                <h1>{<BoldMessageText text={t("loginTitle")} />}</h1>
              </div>

              <AuthFieldSkeleton />
              <AuthFieldSkeleton />

              <div className="split-meta">
                <Skeleton className="h-5 w-[7.5rem] max-w-[45%] rounded-md" />
                <Skeleton className="h-5 w-[8.5rem] max-w-[45%] rounded-md" />
              </div>

              <Skeleton className="auth-submit auth-submit-dark h-12 w-full max-w-none rounded-[10px]" />

              {googleAuthEnabled ? (
                <>
                  <Skeleton className="mt-2 h-4 w-full max-w-none rounded-md" />
                  <Skeleton className="h-11 w-full max-w-none rounded-xl" />
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </LoadingStatus>
  );

  if (!withShell) {
    return skeleton;
  }

  return <WorkshopAccountShell>{skeleton}</WorkshopAccountShell>;
}
