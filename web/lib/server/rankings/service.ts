import "server-only";
import {
  MIN_PLAYERS_FOR_LEADERBOARD_RANK,
  RANKING_LIST_LIMIT,
  type RankingPeriodId,
} from "@/lib/rankings/constants";
import { playerLevelFromTotalXp } from "@/lib/rankings/playerLevel";
import { resolveUserDisplayName } from "@/lib/resolveUserDisplayName";
import { buildPublicAvatarUrl } from "@/lib/server/auth/publicUser";
import { getPrisma } from "@/lib/server/prisma";
import { periodPointsSince } from "@/lib/server/rankings/periodSince";
import { getStartOfDayForPoints } from "@/lib/server/points/periods";

import type {
  RankingListEntry,
  RankingsMeSummary,
  RankingsPayload,
} from "@/lib/rankings/types";

export type { RankingListEntry, RankingsMeSummary, RankingsPayload };

const userPublicSelect = {
  id: true,
  email: true,
  name: true,
  username: true,
  avatarMimeType: true,
  updatedAt: true,
} as const;

type RankingUserRow = {
  id: string;
  email: string;
  name: string | null;
  username: string | null;
  avatarMimeType: string | null;
  updatedAt: Date;
};

function avatarUrlForUser(user: RankingUserRow): string | null {
  return buildPublicAvatarUrl(user.id, user.updatedAt, user.avatarMimeType);
}

async function loadTotalPointsByUser(
  userIds: string[],
): Promise<Map<string, number>> {
  if (userIds.length === 0) return new Map();
  const prisma = await getPrisma();
  const grouped = await prisma.pointsEvent.groupBy({
    by: ["userId"],
    where: { userId: { in: userIds } },
    _sum: { amount: true },
  });
  return new Map(grouped.map((row) => [row.userId, row._sum.amount ?? 0]));
}

async function loadScores(
  since?: Date,
  until?: Date,
): Promise<Map<string, number>> {
  const prisma = await getPrisma();
  const grouped = await prisma.pointsEvent.groupBy({
    by: ["userId"],
    where: { createdAt: { gte: since, lt: until } },
    _sum: { amount: true },
  });
  const scores = new Map<string, number>();
  for (const row of grouped) {
    const amount = row._sum.amount ?? 0;
    if (amount > 0) {
      scores.set(row.userId, amount);
    }
  }
  return scores;
}

async function viewerPointsForPeriod(
  userId: string,
  period: RankingPeriodId,
): Promise<number> {
  const prisma = await getPrisma();
  const since = periodPointsSince(period);
  const result = await prisma.pointsEvent.aggregate({
    where: {
      userId,
      ...(since ? { createdAt: { gte: since } } : {}),
    },
    _sum: { amount: true },
  });
  return result._sum.amount ?? 0;
}

function sortScores(scores: Map<string, number>): Array<[string, number]> {
  return [...scores.entries()]
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export async function getTopRankedUserIds(
  since: Date,
  until: Date,
  limit: number,
): Promise<string[]> {
  return sortScores(await loadScores(since, until))
    .slice(0, limit)
    .map(([userId]) => userId);
}

function resolveMeRank(
  sorted: Array<[string, number]>,
  index: number,
  viewerPeriodScore: number,
  ranksVisible: boolean,
): number | null {
  if (!ranksVisible || sorted.length === 0) {
    return null;
  }
  if (index >= 0) {
    return index + 1;
  }
  if (viewerPeriodScore <= 0) {
    return null;
  }
  return sorted.filter(([, value]) => value > viewerPeriodScore).length + 1;
}

function buildMeSummary(
  sorted: Array<[string, number]>,
  viewerId: string,
  displayName: string,
  avatarUrl: string | null,
  level: number,
  totalXp: number,
  viewerPeriodScore: number,
  ranksVisible: boolean,
): RankingsMeSummary {
  const index = sorted.findIndex(([id]) => id === viewerId);
  const score = index >= 0 ? sorted[index][1] : viewerPeriodScore;
  const rank = resolveMeRank(sorted, index, viewerPeriodScore, ranksVisible);

  if (index <= 0) {
    return {
      rank,
      score,
      displayName,
      avatarUrl,
      level,
      totalXp,
      gapToPass:
        index < 0 && sorted.length > 0
          ? Math.max(1, sorted[sorted.length - 1][1] - score + 1)
          : null,
      aheadDisplayName: null,
    };
  }

  const aheadScore = sorted[index - 1][1];
  const gap = Math.max(1, aheadScore - score + 1);
  return {
    rank,
    score,
    displayName,
    avatarUrl,
    level,
    totalXp,
    gapToPass: gap,
    aheadDisplayName: null,
  };
}

export async function getRankingsForUser(
  viewerId: string,
  period: RankingPeriodId,
): Promise<RankingsPayload> {
  const prisma = await getPrisma();

  const scores = await loadScores(periodPointsSince(period));

  const sorted = sortScores(scores);
  const totalPlayers = sorted.length;
  const ranksVisible = totalPlayers >= MIN_PLAYERS_FOR_LEADERBOARD_RANK;
  const topPairs = sorted.slice(0, RANKING_LIST_LIMIT);
  const topUserIds = topPairs.map(([id]) => id);

  const users = await prisma.user.findMany({
    where: { id: { in: topUserIds } },
    select: userPublicSelect,
  });
  const userById = new Map(users.map((user) => [user.id, user]));
  const pointsByUser = await loadTotalPointsByUser(topUserIds);

  const entries: RankingListEntry[] = topPairs.map(([userId, score], index) => {
    const user = userById.get(userId);
    const totalXp = pointsByUser.get(userId) ?? 0;
    return {
      rank: ranksVisible ? index + 1 : null,
      userId,
      displayName: user ? resolveUserDisplayName(user) : userId.slice(0, 8),
      avatarUrl: user ? avatarUrlForUser(user) : null,
      level: playerLevelFromTotalXp(totalXp),
      totalXp,
      score,
    };
  });

  const viewer = await prisma.user.findUnique({
    where: { id: viewerId },
    select: userPublicSelect,
  });
  const viewerTotalPoints = await viewerPointsForPeriod(viewerId, "all");
  const viewerPeriodScore = await viewerPointsForPeriod(viewerId, period);

  let me: RankingsMeSummary | null = null;
  if (viewer) {
    const displayName = resolveUserDisplayName(viewer);
    const level = playerLevelFromTotalXp(viewerTotalPoints);
    let meSummary = buildMeSummary(
      sorted,
      viewerId,
      displayName,
      avatarUrlForUser(viewer),
      level,
      viewerTotalPoints,
      viewerPeriodScore,
      ranksVisible,
    );

    const viewerIndex = sorted.findIndex(([id]) => id === viewerId);
    let aheadId: string | null = null;
    if (viewerIndex > 0) {
      aheadId = sorted[viewerIndex - 1][0];
    } else if (viewerIndex < 0 && sorted.length > 0) {
      aheadId = sorted[sorted.length - 1][0];
    }

    if (aheadId) {
      const aheadUser = await prisma.user.findUnique({
        where: { id: aheadId },
        select: userPublicSelect,
      });
      if (aheadUser) {
        meSummary = {
          ...meSummary,
          aheadDisplayName: resolveUserDisplayName(aheadUser),
        };
      }
    }

    me = meSummary;
  }

  return {
    period,
    totalPlayers,
    entries,
    me,
  };
}
