import type { EnglishTenseDefinition } from "@/data/grammar/englishTenses";

export type TenseTimelineDescriptionKey =
  | "presentsimpleDescription"
  | "presentcontinuousDescription"
  | "presentperfectDescription"
  | "presentperfectcontinuousDescription"
  | "pastsimpleDescription"
  | "pastcontinuousDescription"
  | "pastperfectDescription"
  | "pastperfectcontinuousDescription"
  | "futuresimpleDescription"
  | "futurecontinuousDescription"
  | "futureperfectDescription"
  | "futureperfectcontinuousDescription";

export type TenseTimelineGeometry = {
  anchorPercent: number;
  spanStartPercent: number;
  spanEndPercent: number;
  descriptionKey: TenseTimelineDescriptionKey;
};

export const TENSE_TIMELINE_BY_SLUG: Record<
  EnglishTenseDefinition["slug"],
  TenseTimelineGeometry
> = {
  presentsimple: {
    anchorPercent: 50,
    spanStartPercent: 12,
    spanEndPercent: 88,
    descriptionKey: "presentsimpleDescription",
  },
  presentcontinuous: {
    anchorPercent: 50,
    spanStartPercent: 36,
    spanEndPercent: 64,
    descriptionKey: "presentcontinuousDescription",
  },
  presentperfect: {
    anchorPercent: 48,
    spanStartPercent: 14,
    spanEndPercent: 54,
    descriptionKey: "presentperfectDescription",
  },
  presentperfectcontinuous: {
    anchorPercent: 46,
    spanStartPercent: 10,
    spanEndPercent: 52,
    descriptionKey: "presentperfectcontinuousDescription",
  },
  pastsimple: {
    anchorPercent: 28,
    spanStartPercent: 18,
    spanEndPercent: 38,
    descriptionKey: "pastsimpleDescription",
  },
  pastcontinuous: {
    anchorPercent: 34,
    spanStartPercent: 22,
    spanEndPercent: 48,
    descriptionKey: "pastcontinuousDescription",
  },
  pastperfect: {
    anchorPercent: 22,
    spanStartPercent: 8,
    spanEndPercent: 36,
    descriptionKey: "pastperfectDescription",
  },
  pastperfectcontinuous: {
    anchorPercent: 26,
    spanStartPercent: 6,
    spanEndPercent: 42,
    descriptionKey: "pastperfectcontinuousDescription",
  },
  futuresimple: {
    anchorPercent: 72,
    spanStartPercent: 58,
    spanEndPercent: 86,
    descriptionKey: "futuresimpleDescription",
  },
  futurecontinuous: {
    anchorPercent: 68,
    spanStartPercent: 52,
    spanEndPercent: 82,
    descriptionKey: "futurecontinuousDescription",
  },
  futureperfect: {
    anchorPercent: 84,
    spanStartPercent: 68,
    spanEndPercent: 94,
    descriptionKey: "futureperfectDescription",
  },
  futureperfectcontinuous: {
    anchorPercent: 78,
    spanStartPercent: 62,
    spanEndPercent: 90,
    descriptionKey: "futureperfectcontinuousDescription",
  },
};
