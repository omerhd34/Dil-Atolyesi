"use client";

import { Button } from "@/components/ui/Button";

import { useTranslations } from "next-intl";
import {
  CircleHelp,
  Headphones,
  TextCursorInput,
  ToggleRight,
} from "lucide-react";
import type { VocabularyTestType } from "@/lib/vocabulary/generateTestQuestions";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyTestTypePickerProps = {
  counts: Record<VocabularyTestType, number>;
  onSelect: (type: VocabularyTestType) => void;
};

const TYPE_ITEMS: {
  type: VocabularyTestType;
  titleKey:
    | "testTypeMultipleChoice"
    | "testTypeFillBlank"
    | "testTypeTrueFalse"
    | "testTypeListening";
  descKey:
    | "testTypeMultipleChoiceDesc"
    | "testTypeFillBlankDesc"
    | "testTypeTrueFalseDesc"
    | "testTypeListeningDesc";
  Icon: typeof CircleHelp;
}[] = [
  {
    type: "multiple_choice",
    titleKey: "testTypeMultipleChoice",
    descKey: "testTypeMultipleChoiceDesc",
    Icon: CircleHelp,
  },
  {
    type: "fill_blank",
    titleKey: "testTypeFillBlank",
    descKey: "testTypeFillBlankDesc",
    Icon: TextCursorInput,
  },
  {
    type: "true_false",
    titleKey: "testTypeTrueFalse",
    descKey: "testTypeTrueFalseDesc",
    Icon: ToggleRight,
  },
  {
    type: "listening",
    titleKey: "testTypeListening",
    descKey: "testTypeListeningDesc",
    Icon: Headphones,
  },
];

export function VocabularyTestTypePicker({
  counts,
  onSelect,
}: VocabularyTestTypePickerProps) {
  const t = useTranslations("Vocabulary");

  return (
    <div className="w-full space-y-4">
      <div className="space-y-1">
        <h2 className="section-title">
          {<BoldMessageText text={t("testChooseTypeTitle")} />}
        </h2>
        <p className="page-subtitle mt-0">
          {<BoldMessageText text={t("testChooseTypeSubtitle")} />}
        </p>
      </div>

      <ul
        className="grid gap-3 sm:grid-cols-3"
        role="list"
        aria-label={t("testTypesAria")}
      >
        {TYPE_ITEMS.map(({ type, titleKey, descKey, Icon }) => {
          const count = counts[type];
          const disabled = count <= 0;

          return (
            <li key={type}>
              <Button
                variant="unstyled"
                type="button"
                disabled={disabled}
                onClick={() => onSelect(type)}
                className={cn(
                  "flex h-full w-full flex-col items-stretch justify-start gap-3 rounded-xl border p-4 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                  disabled
                    ? "cursor-not-allowed border-border/60 bg-brand-100/50 opacity-60 dark:bg-brand-900/30"
                    : "cursor-pointer border-border bg-background/50 hover:border-sky-500/70 hover:bg-sky-500/5 dark:bg-brand-950/40",
                )}
              >
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="space-y-1">
                  <span className="block font-display text-base font-semibold text-brand-950 dark:text-brand-100">
                    {<BoldMessageText text={t(titleKey)} />}
                  </span>
                  <span className="block text-sm text-brand-600 dark:text-brand-400">
                    {<BoldMessageText text={t(descKey)} />}
                  </span>
                  <span className="block text-xs text-brand-500">
                    {disabled
                      ? t("testTypeComplete")
                      : t("testQuestionCount", { count })}
                  </span>
                </span>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
