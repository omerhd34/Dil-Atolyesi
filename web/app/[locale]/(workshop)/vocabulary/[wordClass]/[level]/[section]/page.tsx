export const instant = false;

import {
  VocabularyCategoryRoutePage,
  vocabularyCategoryRouteMetadata,
  vocabularySectionStaticParams,
  type VocabularyCategoryRouteParams,
} from "@/components/features/vocabulary/VocabularyCategoryRoutePage";

type PageProps = {
  params: Promise<Omit<VocabularyCategoryRouteParams, "group">>;
};

export function generateStaticParams() {
  return vocabularySectionStaticParams();
}

export async function generateMetadata({ params }: PageProps) {
  return vocabularyCategoryRouteMetadata(await params, "words");
}

export default async function VocabularySectionPage({ params }: PageProps) {
  return <VocabularyCategoryRoutePage params={await params} tab="words" />;
}
