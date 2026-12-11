"use client";

import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const SKILL_SECTION_IDS = {
  listening: "listening",
  writing: "writing",
  speaking: "speaking",
  reading: "reading",
} as const;

export type SkillSectionId = keyof typeof SKILL_SECTION_IDS;

type SkillSectionProps = {
  skill: SkillSectionId;
};

export function SkillSection({ skill }: SkillSectionProps) {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const headingId = `${skill}-heading`;

  return (
    <section
      id={SKILL_SECTION_IDS[skill]}
      aria-labelledby={headingId}
      className="space-y-2"
    >
      <div>
        <h1 id={headingId} className="page-title">
          {<BoldMessageText text={tSkills(`${skill}.tr`)} />}
        </h1>
        <p className="page-subtitle mt-0">
          {<BoldMessageText text={t("skillSectionSubtitle")} />}
        </p>
      </div>
    </section>
  );
}
