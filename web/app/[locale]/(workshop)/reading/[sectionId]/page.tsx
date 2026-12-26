export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ReadingLevelGate } from "@/components/features/reading/ReadingLevelGate";
import { ReadingLevelLocked } from "@/components/features/reading/ReadingLevelLocked";
import { SkillNextNav } from "@/components/features/skills/SkillNextNav";
import { SkillSectionGate } from "@/components/features/skills/SkillSectionGate";
import { ReadingPageHeader } from "@/components/features/reading/ReadingPageHeader";
import { ReadingSectionView } from "@/components/features/reading/ReadingSectionView";
import {
  getReadingSectionById,
  getReadingSectionIndexInLevel,
  getNextReadingSection,
  readingSections,
} from "@/lib/readingContent";
import { getFullReadingSectionById } from "@/lib/readingFullContent";
import { getRequiredReadingLevelToUnlock } from "@/lib/readingAccess";
import { parseReadingSectionTab } from "@/lib/readingSectionTab";
import { workshopDetailPageClassNameWide } from "@/lib/workshopPageLayout";

type PageProps = {
  params: Promise<{ locale: string; sectionId: string }>;
  searchParams: Promise<{ tab?: string | string[] }>;
};

export function generateStaticParams() {
  return readingSections.map((section) => ({ sectionId: section.id }));
}

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { locale, sectionId } = await params;
  const resolvedSearch = await searchParams;
  const tab = parseReadingSectionTab(resolvedSearch.tab);
  const t = await getTranslations({ locale, namespace: "Reading" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const section = getReadingSectionById(sectionId);

  if (!section) {
    return { title: tMeta("pageTitle", { title: tSkills("reading.en") }) };
  }

  if (tab === "practice") {
    return { title: t("documentTitlePractice", { title: section.title }) };
  }

  return { title: t("documentTitle", { title: section.title }) };
}

export default async function ReadingSectionPage({
  params,
  searchParams,
}: PageProps) {
  const { locale, sectionId } = await params;
  const resolvedSearch = await searchParams;
  setRequestLocale(locale);

  const section = getFullReadingSectionById(sectionId);
  if (!section) {
    notFound();
  }

  const tab = parseReadingSectionTab(resolvedSearch.tab);
  const index = getReadingSectionIndexInLevel(sectionId);
  const nextSection = getNextReadingSection(sectionId);
  const requiredLevel = getRequiredReadingLevelToUnlock(section.level);

  return (
    <div className={workshopDetailPageClassNameWide}>
      <ReadingPageHeader
        title={section.title}
        titleEn={section.titleEn}
        level={section.level}
        index={index}
      />
      <ReadingLevelGate
        level={section.level}
        locked={
          requiredLevel ? (
            <ReadingLevelLocked
              level={section.level}
              requiredLevel={requiredLevel}
            />
          ) : null
        }
      >
        <SkillSectionGate
          key={section.id}
          skill="reading"
          sectionId={section.id}
          level={section.level}
        >
          <ReadingSectionView section={section} />
        </SkillSectionGate>
      </ReadingLevelGate>
      {nextSection ? (
        <SkillNextNav
          skill="reading"
          sectionId={nextSection.id}
          title={nextSection.title}
        />
      ) : null}
    </div>
  );
}
