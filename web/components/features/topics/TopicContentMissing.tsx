import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export async function TopicContentMissing() {
  const t = await getTranslations("Topic");

  return (
    <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
      <h2 className="section-title">
        {<BoldMessageText text={t("contentMissingTitle")} />}
      </h2>
      <p className="page-subtitle mt-0">
        {<BoldMessageText text={t("contentMissingBody")} />}
      </p>
      <ButtonLink href="/grammar" variant="outline">
        {<BoldMessageText text={t("backToTopics")} />}
      </ButtonLink>
    </div>
  );
}
