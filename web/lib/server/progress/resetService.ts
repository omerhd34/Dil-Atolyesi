import mariadb from "mariadb";
import { NRG, istanbulParts } from "@/lib/gamification/rules";
import {
  resolveDatabaseConnection,
  resolveDatabaseHost,
  shouldUseDatabaseSsl,
} from "@/lib/server/databaseConnection";
import { deletePointsForUser } from "@/lib/server/points/service";
import { getPrisma } from "@/lib/server/prisma";
import type { ProgressResetScope } from "@/validators/progress.schema";

const USER_COLUMNS: Array<[string, string]> = [
  ["vocabularyLearnSelectedCount", "INTEGER NOT NULL DEFAULT 0"],
  ["vocabularyLearnLockedUntil", "DATETIME(3) NULL"],
  ["vocabularyLearnLastSelectedAt", "DATETIME(3) NULL"],
  ["vocabularyLearnLastUnlockedAt", "DATETIME(3) NULL"],
  ["notifyTestReady", "BOOLEAN NOT NULL DEFAULT true"],
];

const VOCABULARY_WORD_COLUMNS: Array<[string, string]> = [
  ["studyStartedAt", "DATETIME(3) NULL"],
  ["passedMultipleChoice", "BOOLEAN NOT NULL DEFAULT false"],
  ["passedFillBlank", "BOOLEAN NOT NULL DEFAULT false"],
  ["passedTrueFalse", "BOOLEAN NOT NULL DEFAULT false"],
  ["passedListening", "BOOLEAN NOT NULL DEFAULT false"],
  ["practiceCorrectCount", "INTEGER NOT NULL DEFAULT 0"],
];

export type ProgressResetPayload = {
  scope: ProgressResetScope;
  vocabularyDeleted: number;
  topicProgressDeleted: number;
  streakReset: boolean;
  pointsDeleted: number;
};

function isAlreadyPresent(message: string): boolean {
  const text = message.toLowerCase();
  return text.includes("duplicate column") || text.includes("1060");
}

async function addMissingColumns(
  table: "User" | "UserVocabularyWord",
  columns: Array<[string, string]>,
): Promise<void> {
  const connection = resolveDatabaseConnection();
  const useSsl = shouldUseDatabaseSsl(connection);
  const db = await mariadb.createConnection({
    host: resolveDatabaseHost(connection.host),
    port: connection.port,
    user: connection.user,
    password: connection.password,
    database: connection.database,
    connectTimeout: 10_000,
    allowPublicKeyRetrieval: !useSsl,
    ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
  });

  try {
    const rows = await db.query<Array<Record<string, unknown>>>(
      `SELECT COLUMN_NAME AS name
       FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = LOWER(?)`,
      [table],
    );
    const present = new Set(
      rows.map((row) => String(row.name ?? row.NAME ?? "").toLowerCase()),
    );

    for (const [column, definition] of columns) {
      if (present.has(column.toLowerCase())) {
        continue;
      }
      try {
        await db.query(
          `ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`,
        );
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (!isAlreadyPresent(message)) {
          throw error;
        }
      }
    }
  } finally {
    await db.end();
  }
}

async function resetVocabulary(userId: string): Promise<number> {
  await addMissingColumns("UserVocabularyWord", VOCABULARY_WORD_COLUMNS);
  await addMissingColumns("User", USER_COLUMNS);

  const prisma = getPrisma();
  const deleted = await prisma.userVocabularyWord.deleteMany({
    where: { userId },
  });

  await prisma.user.update({
    where: { id: userId },
    data: {
      vocabularyLearnSelectedCount: 0,
      vocabularyLearnLockedUntil: null,
      vocabularyLearnLastSelectedAt: null,
      vocabularyLearnLastUnlockedAt: null,
    },
    select: { id: true },
  });

  return deleted.count;
}

async function resetTopics(userId: string): Promise<{
  topicProgressDeleted: number;
  streakReset: boolean;
}> {
  const prisma = getPrisma();

  const deleted = await prisma.userProgress.deleteMany({
    where: { userId },
  });

  const streak = await prisma.streak.findUnique({
    where: { userId },
    select: { id: true },
  });

  if (streak) {
    await prisma.streak.update({
      where: { userId },
      data: {
        currentStreak: 0,
        longestStreak: 0,
        lastActivityAt: null,
      },
    });
  }

  return {
    topicProgressDeleted: deleted.count,
    streakReset: Boolean(streak),
  };
}

async function resetGamificationEconomy(userId: string): Promise<void> {
  const prisma = getPrisma();
  const { dayKey } = istanbulParts(new Date());

  await prisma.xpEvent.deleteMany({ where: { userId } });
  await prisma.jetonEvent.deleteMany({ where: { userId } });

  await prisma.gamificationProfile.upsert({
    where: { userId },
    create: {
      userId,
      dayKey,
      nrg: NRG.MAX,
      xp: 0,
      jetons: 0,
      pendingCollects: 0,
      activeSeconds: 0,
      collectsToday: 0,
      dailyTasks: "",
    },
    update: {
      dayKey,
      nrg: NRG.MAX,
      xp: 0,
      jetons: 0,
      pendingCollects: 0,
      activeSeconds: 0,
      collectsToday: 0,
      dailyTasks: "",
    },
  });
}

export async function resetUserProgress(
  userId: string,
  scope: ProgressResetScope,
): Promise<ProgressResetPayload> {
  let vocabularyDeleted = 0;
  let topicProgressDeleted = 0;
  let streakReset = false;
  let pointsDeleted = 0;

  if (scope === "vocabulary" || scope === "all") {
    vocabularyDeleted = await resetVocabulary(userId);
  }

  if (scope === "grammar" || scope === "all") {
    const topics = await resetTopics(userId);
    topicProgressDeleted = topics.topicProgressDeleted;
    streakReset = topics.streakReset;
  }

  pointsDeleted = await deletePointsForUser(userId);
  await resetGamificationEconomy(userId);

  return {
    scope,
    vocabularyDeleted,
    topicProgressDeleted,
    streakReset,
    pointsDeleted,
  };
}
