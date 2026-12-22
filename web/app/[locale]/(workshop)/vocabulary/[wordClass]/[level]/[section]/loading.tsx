import { VocabularyCategoryPageSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import { workshopVocabularyDetailPageClassName } from "@/lib/workshopPageLayout";

export default function VocabularyCategoryLoading() {
  return (
    <VocabularyCategoryPageSkeleton
      className={workshopVocabularyDetailPageClassName}
    />
  );
}
