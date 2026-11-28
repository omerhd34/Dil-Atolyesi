import { WORKSHOP_GRAMMER_TENSES_PATH } from "@/lib/workshopSectionRoutes";

export type TenseGroupId = "present" | "past" | "future";

export type TenseAspectId =
  | "simple"
  | "continuous"
  | "perfect"
  | "perfectContinuous";

export type EnglishTenseDefinition = {
  slug: string;
  topicId: string;
  group: TenseGroupId;
  aspect: TenseAspectId;
  titleKey: string;
  subtitleKey: string;
};

export const ENGLISH_TENSES: EnglishTenseDefinition[] = [
  {
    slug: "presentsimple",
    topicId: "16",
    group: "present",
    aspect: "simple",
    titleKey: "presentSimpleTitle",
    subtitleKey: "presentSimpleSubtitle",
  },
  {
    slug: "presentcontinuous",
    topicId: "27",
    group: "present",
    aspect: "continuous",
    titleKey: "presentContinuousTitle",
    subtitleKey: "presentContinuousSubtitle",
  },
  {
    slug: "presentperfect",
    topicId: "62",
    group: "present",
    aspect: "perfect",
    titleKey: "presentPerfectTitle",
    subtitleKey: "presentPerfectSubtitle",
  },
  {
    slug: "presentperfectcontinuous",
    topicId: "65",
    group: "present",
    aspect: "perfectContinuous",
    titleKey: "presentPerfectContinuousTitle",
    subtitleKey: "presentPerfectContinuousSubtitle",
  },
  {
    slug: "pastsimple",
    topicId: "30",
    group: "past",
    aspect: "simple",
    titleKey: "pastSimpleTitle",
    subtitleKey: "pastSimpleSubtitle",
  },
  {
    slug: "pastcontinuous",
    topicId: "67",
    group: "past",
    aspect: "continuous",
    titleKey: "pastContinuousTitle",
    subtitleKey: "pastContinuousSubtitle",
  },
  {
    slug: "pastperfect",
    topicId: "69",
    group: "past",
    aspect: "perfect",
    titleKey: "pastPerfectTitle",
    subtitleKey: "pastPerfectSubtitle",
  },
  {
    slug: "pastperfectcontinuous",
    topicId: "102",
    group: "past",
    aspect: "perfectContinuous",
    titleKey: "pastPerfectContinuousTitle",
    subtitleKey: "pastPerfectContinuousSubtitle",
  },
  {
    slug: "futuresimple",
    topicId: "34",
    group: "future",
    aspect: "simple",
    titleKey: "futureSimpleTitle",
    subtitleKey: "futureSimpleSubtitle",
  },
  {
    slug: "futurecontinuous",
    topicId: "71",
    group: "future",
    aspect: "continuous",
    titleKey: "futureContinuousTitle",
    subtitleKey: "futureContinuousSubtitle",
  },
  {
    slug: "futureperfect",
    topicId: "103",
    group: "future",
    aspect: "perfect",
    titleKey: "futurePerfectTitle",
    subtitleKey: "futurePerfectSubtitle",
  },
  {
    slug: "futureperfectcontinuous",
    topicId: "104",
    group: "future",
    aspect: "perfectContinuous",
    titleKey: "futurePerfectContinuousTitle",
    subtitleKey: "futurePerfectContinuousSubtitle",
  },
];

export const TENSE_GROUP_ORDER: TenseGroupId[] = ["present", "past", "future"];

const TENSE_SLUG_ALIASES: Record<string, string> = {
  "present-simple": "presentsimple",
  "present-continuous": "presentcontinuous",
  "present-perfect": "presentperfect",
  "present-perfect-continuous": "presentperfectcontinuous",
  "past-simple": "pastsimple",
  "past-continuous": "pastcontinuous",
  "past-perfect": "pastperfect",
  "past-perfect-continuous": "pastperfectcontinuous",
  "future-simple": "futuresimple",
  "future-continuous": "futurecontinuous",
  "future-perfect": "futureperfect",
  "future-perfect-continuous": "futureperfectcontinuous",
};

export function resolveTenseSlug(param: string): string | undefined {
  const normalized = param.trim().toLowerCase();
  if (ENGLISH_TENSES.some((tense) => tense.slug === normalized)) {
    return normalized;
  }
  return TENSE_SLUG_ALIASES[normalized];
}

export function getTenseBySlug(
  slug: string,
): EnglishTenseDefinition | undefined {
  const resolved = resolveTenseSlug(slug);
  if (!resolved) {
    return undefined;
  }
  return ENGLISH_TENSES.find((tense) => tense.slug === resolved);
}

export function grammarTensePagePath(slug: string): string {
  return `${WORKSHOP_GRAMMER_TENSES_PATH}/${slug}`;
}

export function tensesByGroup(group: TenseGroupId): EnglishTenseDefinition[] {
  return ENGLISH_TENSES.filter((tense) => tense.group === group);
}
