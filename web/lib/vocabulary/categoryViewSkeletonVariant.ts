export type VocabularyCategoryViewSkeletonVariant =
  "groups" | "words" | "exercises";

export function getVocabularyCategoryViewSkeletonVariant(
  tab: string | null | undefined,
  group: string | null | undefined,
): VocabularyCategoryViewSkeletonVariant {
  if (!group) {
    return "groups";
  }
  return tab === "exercises" ? "exercises" : "words";
}
