import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getNextVocabularyCategory } from "@/lib/vocabularyAccess";

type VocabularyAdjacentNavProps = {
  categoryId: string;
};

export async function VocabularyAdjacentNav({
  categoryId,
}: VocabularyAdjacentNavProps) {
  const t = await getTranslations("Vocabulary");
  const tTopic = await getTranslations("Topic");
  const next = getNextVocabularyCategory(categoryId);

  return (
    <nav
      aria-label={tTopic("topicAdjacentNavAria")}
      className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6"
    >
      <ButtonLink
        href={`/vocabulary/${categoryId}`}
        variant="outline"
        size="sm"
        className="gap-1.5"
      >
        <ArrowDownLeft className="size-4" aria-hidden />
        {t("backToWords")}
      </ButtonLink>
      {next ? (
        <ButtonLink
          href={`/vocabulary/${next.id}`}
          variant="outline"
          size="sm"
          className="gap-1.5"
          aria-label={`${t("nextCategory")}: ${next.title}`}
        >
          {t("nextCategory")}
          <ArrowDownRight className="size-4" aria-hidden />
        </ButtonLink>
      ) : null}
    </nav>
  );
}
