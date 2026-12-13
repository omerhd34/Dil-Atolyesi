export const instant = false;

import { useTranslations } from "next-intl";
import { CircleHelp, ListOrdered } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { FaqItem } from "@/components/features/faq/FaqItem";
import { FaqStepCard } from "@/components/features/faq/FaqStepCard";
import { FAQ_ICONS } from "@/components/features/faq/faqIcons";
import { FAQ_CATEGORIES } from "@/components/features/faq/faqKeys";
import { FAQ_STEPS } from "@/components/features/faq/faqSteps";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { ACTIVE_VOCABULARY_WINDOW } from "@/lib/vocabularyAccess";
import { LEARN_WORD_PERIOD_LIMIT } from "@/lib/vocabularyLimits";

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

  const messageValues = {
    window: ACTIVE_VOCABULARY_WINDOW,
    limit: LEARN_WORD_PERIOD_LIMIT,
  };

  return (
    <section aria-labelledby="faq-heading" className="space-y-8">
      <SectionPageHeading
        id="faq-heading"
        title={t("title")}
        titleEn={t("titleEn")}
        subtitle={t("description")}
        icon={CircleHelp}
        iconClassName="border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-200"
      />

      <Card id="faq-how-to" className="scroll-mt-24">
        <CardHeader className="gap-3 sm:flex-row sm:items-center sm:gap-4">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-primary/15"
            aria-hidden
          >
            <ListOrdered className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-lg">{tFaq("howTo.title")}</CardTitle>
            <CardDescription>
              <BoldMessageText text={tFaq("howTo.subtitle")} />
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <ol className="grid list-none gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {FAQ_STEPS.map((step, index) => (
              <FaqStepCard
                key={step.key}
                index={index + 1}
                icon={step.Icon}
                tone={step.tone}
                href={step.href}
                title={tFaq(`howTo.steps.${step.key}.title`)}
                body={tFaq(`howTo.steps.${step.key}.body`, messageValues)}
                cta={tFaq(`howTo.steps.${step.key}.cta`)}
              />
            ))}
          </ol>
        </CardContent>
      </Card>

      {FAQ_CATEGORIES.map((category) => (
        <section
          key={category.key}
          id={`faq-category-${category.key}`}
          aria-labelledby={`faq-category-${category.key}-heading`}
          className="scroll-mt-24 space-y-4"
        >
          <h2
            id={`faq-category-${category.key}-heading`}
            className="font-display text-lg font-semibold tracking-tight text-brand-950 dark:text-brand-100"
          >
            {tFaq(`categories.${category.key}`)}
          </h2>
          <ul className="grid list-none gap-4 lg:grid-cols-2 lg:items-start">
            {category.items.map((key) => (
              <li key={key} id={`faq-${key}`} className="scroll-mt-24">
                <FaqItem
                  icon={FAQ_ICONS[key]}
                  question={tFaq(`items.${key}.question`)}
                  answer={tFaq(`items.${key}.answer`, messageValues)}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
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
