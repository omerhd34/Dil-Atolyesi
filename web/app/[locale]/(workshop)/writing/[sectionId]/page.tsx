export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { SkillNextNav } from "@/components/features/skills/SkillNextNav";
import { SkillSectionGate } from "@/components/features/skills/SkillSectionGate";
import { WritingLevelGate } from "@/components/features/writing/WritingLevelGate";
import { WritingLevelLocked } from "@/components/features/writing/WritingLevelLocked";
import { WritingPageHeader } from "@/components/features/writing/WritingPageHeader";
import { WritingSectionView } from "@/components/features/writing/WritingSectionView";
import {
  getWritingSectionById,
  getWritingSectionIndexInLevel,
  getNextWritingSection,
  writingSections,
} from "@/lib/writingContent";
import { getFullWritingSectionById } from "@/lib/writingFullContent";
import { getRequiredWritingLevelToUnlock } from "@/lib/writingAccess";
import { parseWritingSectionTab } from "@/lib/writingSectionTab";
import { workshopDetailPageClassNameWide } from "@/lib/workshopPageLayout";

type PageProps = {
  params: Promise<{ locale: string; sectionId: string }>;
  searchParams: Promise<{ tab?: string | string[] }>;
};

export function generateStaticParams() {
  return writingSections.map((section) => ({ sectionId: section.id }));
}

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { locale, sectionId } = await params;
  const resolvedSearch = await searchParams;
  const tab = parseWritingSectionTab(resolvedSearch.tab);
  const t = await getTranslations({ locale, namespace: "Writing" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const section = getWritingSectionById(sectionId);

  if (!section) {
    return { title: tMeta("pageTitle", { title: tSkills("writing.en") }) };
  }

  if (tab === "practice") {
    return { title: t("documentTitlePractice", { title: section.title }) };
  }

  return { title: t("documentTitle", { title: section.title }) };
}

export default async function WritingSectionPage({
  params,
  searchParams,
}: PageProps) {
  const { locale, sectionId } = await params;
  const resolvedSearch = await searchParams;
  setRequestLocale(locale);

  const section = getFullWritingSectionById(sectionId);
  if (!section) {
    notFound();
  }

  const tab = parseWritingSectionTab(resolvedSearch.tab);
  void tab;

  const index = getWritingSectionIndexInLevel(sectionId);
  const nextSection = getNextWritingSection(sectionId);
  const requiredLevel = getRequiredWritingLevelToUnlock(section.level);

  return (
    <div className={workshopDetailPageClassNameWide}>
      <WritingPageHeader
        title={section.title}
        titleEn={section.titleEn}
        level={section.level}
        index={index}
      />
      <WritingLevelGate
        level={section.level}
        locked={
          requiredLevel ? (
            <WritingLevelLocked
              level={section.level}
              requiredLevel={requiredLevel}
            />
          ) : null
        }
      >
        <SkillSectionGate
          key={section.id}
          skill="writing"
          sectionId={section.id}
          level={section.level}
        >
          <WritingSectionView section={section} />
        </SkillSectionGate>
      </WritingLevelGate>
      {nextSection ? (
        <SkillNextNav
          skill="writing"
          sectionId={nextSection.id}
          title={nextSection.title}
        />
      ) : null}
    </div>
  );
}
