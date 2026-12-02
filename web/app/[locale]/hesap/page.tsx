import { cookies } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WorkshopAccountAuth } from "@/components/features/auth/WorkshopAccountAuth";
import { WorkshopAccountShell } from "@/components/features/auth/WorkshopAccountShell";
import { redirect } from "@/i18n/navigation";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { isGoogleAuthConfigured } from "@/lib/server/auth/googleEnv";
import { REFRESH_COOKIE_NAME } from "@/lib/server/auth/cookies";
import { parseSessionHintFromCookies } from "@/lib/sessionHint";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t("enterWorkshop") }),
  };
}

export default async function AuthAccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const cookieStore = await cookies();
  const sessionHint = parseSessionHintFromCookies(
    (name) => cookieStore.get(name)?.value,
  );
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;
  if (sessionHint && refreshToken) {
    redirect({ href: WORKSHOP_PATH, locale });
  }

  const googleAuthEnabled = isGoogleAuthConfigured();

  return (
    <WorkshopAccountShell>
      <WorkshopAccountAuth googleAuthEnabled={googleAuthEnabled} />
    </WorkshopAccountShell>
  );
}
