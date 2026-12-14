export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { VocabularyTestView } from "@/components/features/vocabulary/VocabularyTestView";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { VOCABULARY_PRACTICE_KNOWN_THRESHOLD } from "@/lib/vocabularyLimits";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Vocabulary" });

  return {
    title: t("testDocumentTitle"),
  };
}

export default async function VocabularyTestPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Vocabulary");

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-0 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-brand-950 sm:text-3xl dark:text-brand-100">
          {<BoldMessageText text={t("testTitle")} />}
        </h1>
        <p className="text-sm text-brand-600 dark:text-brand-400">
          {
            <BoldMessageText
              text={t("testSubtitle", {
                threshold: VOCABULARY_PRACTICE_KNOWN_THRESHOLD,
              })}
            />
          }
        </p>
      </div>
      <VocabularyTestView />
    </div>
  );
}
