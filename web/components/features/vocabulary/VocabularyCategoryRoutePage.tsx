import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VocabularyAdjacentNav } from "@/components/features/vocabulary/VocabularyAdjacentNav";
import { VocabularyCategoryHeader } from "@/components/features/vocabulary/VocabularyCategoryHeader";
import { VocabularyCategoryView } from "@/components/features/vocabulary/VocabularyCategoryView";
import { VocabularyCategoryViewSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import type { VocabularyCategoryTab } from "@/components/features/vocabulary/VocabularyCategoryTabs";
import { vocabularyCategories, type VocabularyCategory } from "@/data/vocabulary";
import { getVocabularyCategoryViewSkeletonVariant } from "@/lib/vocabulary/categoryViewSkeletonVariant";
import { groupVocabularyWords } from "@/lib/vocabulary/wordGroups";
import { getVocabularyCategoryDisplayIndex } from "@/lib/vocabularyAccess";
import {
  findVocabularyCategoryBySlug,
  parseVocabularyGroupParam,
  parseVocabularyLevelParam,
  parseVocabularyWordClassParam,
  vocabularySectionSlug,
} from "@/lib/vocabularyPaths";
import { workshopVocabularyDetailPageClassName } from "@/lib/workshopPageLayout";

export type VocabularyCategoryRouteParams = {
  locale: string;
  wordClass: string;
  level: string;
  section: string;
  group?: string;
};

type ResolvedVocabularyCategoryRoute = {
  category: VocabularyCategory;
  groupNumber: number | null;
};

export function resolveVocabularyCategoryRoute(
  params: VocabularyCategoryRouteParams,
): ResolvedVocabularyCategoryRoute | null {
  const wordClass = parseVocabularyWordClassParam(params.wordClass);
  const level = parseVocabularyLevelParam(params.level);
  if (!wordClass || !level) {
    return null;
  }
  const category = findVocabularyCategoryBySlug(
    wordClass,
    level,
    params.section,
  );
  if (!category) {
    return null;
  }
  if (params.group === undefined) {
    return { category, groupNumber: null };
  }
  const groupNumber = parseVocabularyGroupParam(params.group);
  const groupCount = groupVocabularyWords(
    category.words,
    category.priority,
  ).length;
  if (!groupNumber || groupNumber > groupCount) {
    return null;
  }
  return { category, groupNumber };
}

function routeSegmentsFor(category: VocabularyCategory) {
  if (!category.level || !category.wordClass) {
    return null;
  }
  return {
    wordClass: category.wordClass,
    level: category.level,
    section: vocabularySectionSlug(category),
  };
}

export function vocabularySectionStaticParams() {
  return vocabularyCategories.flatMap((category) => {
    const segments = routeSegmentsFor(category);
    return segments ? [segments] : [];
  });
}

export function vocabularyGroupStaticParams() {
  return vocabularyCategories.flatMap((category) => {
    const segments = routeSegmentsFor(category);
    if (!segments) {
      return [];
    }
    return groupVocabularyWords(category.words, category.priority).map(
      (group) => ({ ...segments, group: String(group.number) }),
    );
  });
}

export async function vocabularyCategoryRouteMetadata(
  params: VocabularyCategoryRouteParams,
  tab: VocabularyCategoryTab,
) {
  const t = await getTranslations({
    locale: params.locale,
    namespace: "Vocabulary",
  });
  const tMeta = await getTranslations({
    locale: params.locale,
    namespace: "Meta",
  });
  const resolved = resolveVocabularyCategoryRoute(params);
  if (!resolved) {
    return { title: tMeta("pageTitle", { title: t("title") }) };
  }
  const { title } = resolved.category;
  return {
    title:
      tab === "exercises"
        ? t("exercisesDocumentTitle", { title })
        : t("documentTitle", { title }),
  };
}

export async function VocabularyCategoryRoutePage({
  params,
  tab,
}: {
  params: VocabularyCategoryRouteParams;
  tab: VocabularyCategoryTab;
}) {
  setRequestLocale(params.locale);
  const resolved = resolveVocabularyCategoryRoute(params);
  if (!resolved) {
    notFound();
  }
  const { category, groupNumber } = resolved;
  const t = await getTranslations("Vocabulary");
  const index = getVocabularyCategoryDisplayIndex(category.id);
  const showBackToGroups =
    groupNumber !== null &&
    groupVocabularyWords(category.words, category.priority).length > 1;

  return (
    <div className={workshopVocabularyDetailPageClassName}>
      <VocabularyCategoryHeader
        title={category.title}
        titleEn={category.titleEn}
        index={index}
        wordCount={category.words.length}
        level={category.level}
        categoryId={category.id}
        showBackToGroups={showBackToGroups}
      />
      <Suspense
        fallback={
          <VocabularyCategoryViewSkeleton
            label={t("statusLoading")}
            variant={getVocabularyCategoryViewSkeletonVariant(
              tab,
              groupNumber === null ? null : String(groupNumber),
            )}
          />
        }
      >
        <VocabularyCategoryView
          categoryId={category.id}
          words={category.words}
          wordClass={category.wordClass}
          priority={category.priority}
          groupNumber={groupNumber}
          tab={tab}
          footer={<VocabularyAdjacentNav categoryId={category.id} />}
        />
      </Suspense>
    </div>
  );
}
