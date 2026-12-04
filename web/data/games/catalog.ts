import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Blocks,
  Headphones,
  BookOpen,
  Image,
  Keyboard,
  Link2,
  Waypoints,
  Scale,
  ListChecks,
  ScanSearch,
  BadgeCheck,
  Search,
  ShieldCheck,
  TextSearch,
  WholeWord,
  Wrench,
} from "lucide-react";

export const gameSkillCategoryOrder = [
  "grammar",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
] as const;

export type GameSkillCategory = (typeof gameSkillCategoryOrder)[number];

export const gameCatalogItems = [
  {
    id: "sentence-build",
    translationKey: "sentenceBuild",
    skillCategory: "grammar",
    Icon: Blocks,
  },
  {
    id: "sentence-repair",
    translationKey: "sentenceRepair",
    skillCategory: "grammar",
    Icon: Wrench,
  },
  {
    id: "tense-finder",
    translationKey: "tenseFinder",
    skillCategory: "grammar",
    Icon: Search,
  },
  {
    id: "tense-changer",
    translationKey: "tenseChanger",
    skillCategory: "grammar",
    Icon: ArrowLeftRight,
  },
  {
    id: "error-hunt",
    translationKey: "errorHunt",
    skillCategory: "grammar",
    Icon: ScanSearch,
  },
  {
    id: "meaning-choice",
    translationKey: "meaningChoice",
    skillCategory: "grammar",
    Icon: ListChecks,
  },
  {
    id: "hangman",
    translationKey: "hangman",
    skillCategory: "vocabulary",
    Icon: WholeWord,
  },
  {
    id: "word-match",
    translationKey: "wordMatch",
    skillCategory: "vocabulary",
    Icon: Link2,
  },
  {
    id: "definition-find",
    translationKey: "definitionFind",
    skillCategory: "vocabulary",
    Icon: TextSearch,
  },
  {
    id: "picture-word",
    translationKey: "pictureWord",
    skillCategory: "vocabulary",
    Icon: Image,
  },
  {
    id: "word-web",
    translationKey: "wordWeb",
    skillCategory: "vocabulary",
    Icon: Waypoints,
  },
  {
    id: "synonym-antonym",
    translationKey: "synonymAntonym",
    skillCategory: "vocabulary",
    Icon: Scale,
  },
  {
    id: "reading-headline",
    translationKey: "readingHeadline",
    skillCategory: "reading",
    Icon: BookOpen,
  },
  {
    id: "reading-detail",
    translationKey: "readingDetail",
    skillCategory: "reading",
    Icon: TextSearch,
  },
  {
    id: "reading-verify",
    translationKey: "readingVerify",
    skillCategory: "reading",
    Icon: BadgeCheck,
  },
  {
    id: "listening-catch",
    translationKey: "listeningCatch",
    skillCategory: "listening",
    Icon: Headphones,
  },
  {
    id: "listening-scribe",
    translationKey: "listeningScribe",
    skillCategory: "listening",
    Icon: Keyboard,
  },
  {
    id: "listening-verify",
    translationKey: "listeningVerify",
    skillCategory: "listening",
    Icon: ShieldCheck,
  },
] as const satisfies readonly {
  id: string;
  translationKey: string;
  skillCategory: GameSkillCategory;
  Icon: LucideIcon;
}[];

export type GameCatalogItem = (typeof gameCatalogItems)[number];
export type GameCatalogTranslationKey = GameCatalogItem["translationKey"];
export type GameId = GameCatalogItem["id"];

export function getGameCatalogItem(
  gameId: string,
): GameCatalogItem | undefined {
  return gameCatalogItems.find((item) => item.id === gameId);
}

export function getGameCatalogBySkillCategory(
  category: GameSkillCategory,
): GameCatalogItem[] {
  return gameCatalogItems.filter((item) => item.skillCategory === category);
}

export function getGameCatalogSkillGroups(): {
  category: GameSkillCategory;
  games: GameCatalogItem[];
}[] {
  return gameSkillCategoryOrder
    .map((category) => ({
      category,
      games: getGameCatalogBySkillCategory(category),
    }))
    .filter((group) => group.games.length > 0);
}
