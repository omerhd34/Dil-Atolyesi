"use client";

import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import type { GameCatalogItem } from "@/data/games/catalog";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils";

type GameHubCardProps = {
  game: GameCatalogItem;
};

export function GameHubCard({ game }: GameHubCardProps) {
  const t = useTranslations("Games");
  const Icon = game.Icon;
  const title = t(`items.${game.translationKey}.title`);
  const description = t(`items.${game.translationKey}.description`);

  return (
    <Card className="h-full gap-2 p-5 sm:p-6">
      <CardHeader className="p-0">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <CardTitle className="m-0 text-lg leading-tight">{title}</CardTitle>
            <CardDescription className="m-0 text-sm leading-snug">
              {description}
            </CardDescription>
          </div>
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl",
              "bg-brand-500/10 text-brand-600/80 dark:bg-brand-400/12 dark:text-brand-400/80",
            )}
            aria-hidden
          >
            <Icon className="size-5" strokeWidth={1.75} />
          </span>
        </div>
      </CardHeader>
      <CardFooter className="mt-auto p-0 pt-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled
          className="w-full"
        >
          <Play className="size-4" aria-hidden />
          {t("playSoon")}
        </Button>
      </CardFooter>
    </Card>
  );
}
