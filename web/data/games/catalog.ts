import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Blocks,
  Languages,
  ListChecks,
  ScanSearch,
  Search,
  Timer,
  WholeWord,
  Wrench,
} from "lucide-react";

export const gameCatalogItems = [
  {
    id: "sentence-build",
    translationKey: "sentenceBuild",
    Icon: Blocks,
  },
  {
    id: "sentence-repair",
    translationKey: "sentenceRepair",
    Icon: Wrench,
  },
  {
    id: "tense-finder",
    translationKey: "tenseFinder",
    Icon: Search,
  },
  {
    id: "tense-changer",
    translationKey: "tenseChanger",
    Icon: ArrowLeftRight,
  },
  {
    id: "meaning-choice",
    translationKey: "meaningChoice",
    Icon: ListChecks,
  },
  {
    id: "translation-traps",
    translationKey: "translationTraps",
    Icon: Languages,
  },
  {
    id: "error-hunt",
    translationKey: "errorHunt",
    Icon: ScanSearch,
  },
  {
    id: "hangman",
    translationKey: "hangman",
    Icon: WholeWord,
  },
  {
    id: "sixty-second-sprint",
    translationKey: "sixtySecondSprint",
    Icon: Timer,
  },
] as const satisfies readonly {
  id: string;
  translationKey: string;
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
