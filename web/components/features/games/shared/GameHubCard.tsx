"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Lock, Play } from "lucide-react";
import type { GameCatalogItem } from "@/data/games/catalog";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { useCanAccessGame } from "@/hooks/useGameAccess";
import { getRequiredCompletedLevelForGame } from "@/lib/gameAccess";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameHubCardProps = {
  game: GameCatalogItem;
};

export function GameHubCard({ game }: GameHubCardProps) {
  const t = useTranslations("Games");
  const tDashboard = useTranslations("Dashboard");
  const canPlay = useCanAccessGame(game.id);
  const requiredLevel = getRequiredCompletedLevelForGame(game.id);
  const [lockDialogOpen, setLockDialogOpen] = useState(false);
  const Icon = game.Icon;
  const title = t(`items.${game.translationKey}.title`);
  const description = t(`items.${game.translationKey}.description`);

  return (
    <>
      <Card
        className={cn(
          "relative h-full gap-2 overflow-hidden p-5 sm:p-6",
          !canPlay && "opacity-90 saturate-[0.92]",
        )}
      >
        {!canPlay ? (
          <div
            className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] bg-background/25 dark:bg-background/35"
            aria-hidden
          />
        ) : null}
        <CardHeader className="relative z-[2] p-0">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3">
            <div className="flex min-w-0 flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="m-0 text-lg leading-tight">
                  {title}
                </CardTitle>
                {!canPlay ? (
                  <Badge
                    variant="outline"
                    className="gap-1 border-amber-500/40 text-amber-700 dark:text-amber-300"
                  >
                    <Lock className="size-3" aria-hidden />
                    {<BoldMessageText text={tDashboard("locked")} />}
                  </Badge>
                ) : null}
              </div>
              <CardDescription className="m-0 text-sm leading-snug">
                <BoldMessageText text={description} />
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
        <CardFooter className="relative z-[2] mt-auto p-0 pt-1">
          {canPlay ? (
            <ButtonLink
              href={`/games/${game.id}`}
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Play className="size-4" aria-hidden />
              {<BoldMessageText text={t("play")} />}
            </ButtonLink>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => setLockDialogOpen(true)}
            >
              <Lock className="size-4" aria-hidden />
              {<BoldMessageText text={t("play")} />}
            </Button>
          )}
        </CardFooter>
      </Card>

      {!canPlay && requiredLevel ? (
        <LevelLockedDialog
          open={lockDialogOpen}
          onOpenChange={setLockDialogOpen}
          title={t("gameLockedTitle", { title })}
          description={
            <span className="text-sm leading-relaxed text-brand-600 dark:text-brand-400">
              <BoldMessageText text={t("gameLockedBody", { requiredLevel })} />
            </span>
          }
          ctaLabel={tDashboard("vocabularyLevelLockedCta")}
        />
      ) : null}
    </>
  );
}
