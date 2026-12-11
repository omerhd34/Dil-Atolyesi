import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { VerifyEmailClient } from "@/components/features/auth/VerifyEmailClient";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export default async function VerifyEmailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { locale } = await params;
  const { token } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("Auth");

  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-12 sm:px-6">
      <Card>
        <div className="mb-6 space-y-2">
          <h1 className="font-display text-2xl font-semibold text-brand-950 dark:text-brand-100">
            {<BoldMessageText text={t("verifyTitle")} />}
          </h1>
          <p className="text-sm text-brand-600 dark:text-brand-400">
            {<BoldMessageText text={t("verifySubtitle")} />}
          </p>
        </div>
        <VerifyEmailClient token={token ?? null} />
      </Card>
    </div>
  );
}
