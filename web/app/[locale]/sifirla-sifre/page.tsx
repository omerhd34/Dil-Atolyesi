import { Suspense } from "react";
import { ResetPasswordClient } from "@/components/features/auth/ResetPasswordClient";
import { getTranslations } from "next-intl/server";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string }>;
};

async function ResetPasswordForm({ searchParams }: ResetPasswordPageProps) {
  const { token } = await searchParams;
  return <ResetPasswordClient token={token ?? null} />;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const t = await getTranslations("Auth.resetPassword");

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-xl flex-col justify-center px-4 py-12">
      <div className="space-y-6 rounded-2xl border border-black/10 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/80 sm:p-8">
        <div className="space-y-1.5">
          <h1 className="text-xl font-semibold tracking-tight">
            {<BoldMessageText text={t("title")} />}
          </h1>
          <p className="page-subtitle mt-0">
            {<BoldMessageText text={t("subtitle")} />}
          </p>
        </div>

        <Suspense fallback={<div className="min-h-48" aria-busy="true" />}>
          <ResetPasswordForm searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
