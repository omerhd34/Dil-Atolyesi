export const instant = false;

import {
  VocabularyCategoryRoutePage,
  vocabularyCategoryRouteMetadata,
  vocabularyGroupStaticParams,
  type VocabularyCategoryRouteParams,
} from "@/components/features/vocabulary/VocabularyCategoryRoutePage";

type PageProps = {
  params: Promise<Required<VocabularyCategoryRouteParams>>;
};

export function generateStaticParams() {
  return vocabularyGroupStaticParams();
}

export async function generateMetadata({ params }: PageProps) {
  return vocabularyCategoryRouteMetadata(await params, "words");
}

export default async function VocabularyGroupPage({ params }: PageProps) {
  return <VocabularyCategoryRoutePage params={await params} tab="words" />;
}
