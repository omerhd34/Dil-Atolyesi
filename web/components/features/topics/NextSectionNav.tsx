import { ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/ButtonLink";

type NextSectionNavProps = {
  next: { href: string; title: string } | null;
};

export async function NextSectionNav({ next }: NextSectionNavProps) {
  if (!next) {
    return null;
  }

  const t = await getTranslations("Topic");

  return (
    <nav
      aria-label={t("topicAdjacentNavAria")}
      className="flex justify-end border-t border-border pt-6"
    >
      <ButtonLink
        href={next.href}
        variant="outline"
        className="gap-2"
        aria-label={`${t("nextTopic")}: ${next.title}`}
      >
        {t("nextTopic")}
        <ChevronRight className="size-4" aria-hidden />
      </ButtonLink>
    </nav>
  );
}
