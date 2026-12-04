export const instant = false;
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VocabularyCategoryHeader } from "@/components/features/vocabulary/VocabularyCategoryHeader";
import { VocabularyCategoryView } from "@/components/features/vocabulary/VocabularyCategoryView";
import { VocabularyCategoryViewSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import {
  getVocabularyCategoryById,
  vocabularyCategories,
} from "@/data/vocabulary";
import { getVocabularyCategoryDisplayIndex } from "@/lib/vocabularyAccess";
import { workshopDetailPageClassName } from "@/lib/workshopPageLayout";

type PageProps = {
  params: Promise<{ locale: string; categoryId: string }>;
};

export function generateStaticParams() {
  return vocabularyCategories.map((category) => ({
    categoryId: category.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, categoryId } = await params;
  const t = await getTranslations({ locale, namespace: "Vocabulary" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const category = getVocabularyCategoryById(categoryId);

  return {
    title: category
      ? t("documentTitle", { title: category.title })
      : tMeta("pageTitle", { title: t("title") }),
  };
}

export default async function VocabularyCategoryPage({ params }: PageProps) {
  const { locale, categoryId } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Vocabulary");

  const category = getVocabularyCategoryById(categoryId);
  if (!category) {
    notFound();
  }

  const index = getVocabularyCategoryDisplayIndex(categoryId);

  return (
    <div className={workshopDetailPageClassName}>
      <VocabularyCategoryHeader
        title={category.title}
        titleEn={category.titleEn}
        index={index}
        wordCount={category.words.length}
      />
      <Suspense
        fallback={<VocabularyCategoryViewSkeleton label={t("statusLoading")} />}
      >
        <VocabularyCategoryView
          categoryId={category.id}
          words={category.words}
        />
      </Suspense>
    </div>
  );
}
