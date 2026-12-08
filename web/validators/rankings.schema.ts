import { z } from "zod";
import { RANKING_PERIOD_IDS } from "@/lib/rankings/constants";

export const rankingsQuerySchema = z.object({
  period: z.enum(RANKING_PERIOD_IDS).default("week"),
});

export type RankingsQueryInput = z.infer<typeof rankingsQuerySchema>;
