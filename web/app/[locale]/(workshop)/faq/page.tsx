export const instant = false;

import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { FaqItem } from "@/components/features/faq/FaqItem";
import { FAQ_ICONS } from "@/components/features/faq/faqIcons";
import { FAQ_KEYS } from "@/components/features/faq/faqKeys";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages.sss" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return { title: tMeta("pageTitle", { title: t("title") }) };
}

function FaqContent() {
  const t = useTranslations("Pages.sss");
  const tFaq = useTranslations("Faq");

  return (
    <section aria-labelledby="faq-heading" className="space-y-6">
      <div className="min-w-0">
        <h1
          id="faq-heading"
          className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:text-[1.65rem]"
        >
          <span>{<BoldMessageText text={t("title")} />}</span>
          <EnglishTitleMark>
            {<BoldMessageText text={t("titleEn")} />}
          </EnglishTitleMark>
        </h1>
        <p className="page-subtitle mt-1.5">
          <BoldMessageText text={t("description")} />
        </p>
      </div>

      <ul className="grid list-none gap-4 lg:grid-cols-2 lg:items-start">
        {FAQ_KEYS.map((key) => (
          <li key={key} id={`faq-${key}`} className="scroll-mt-24">
            <FaqItem
              icon={FAQ_ICONS[key]}
              question={tFaq(`items.${key}.question`)}
              answer={tFaq(`items.${key}.answer`)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function FaqPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <FaqContent />
    </WorkshopSectionShell>
  );
}
