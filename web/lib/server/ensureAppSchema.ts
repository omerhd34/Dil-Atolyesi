import "server-only";
import mariadb from "mariadb";
import {
  resolveDatabaseConnection,
  resolveDatabaseHost,
  shouldUseDatabaseSsl,
} from "@/lib/server/databaseConnection";

let pending: Promise<void> | null = null;

const tableStatements = [
  `CREATE TABLE IF NOT EXISTS \`PasswordResetToken\` (
    \`id\` VARCHAR(191) NOT NULL,
    \`tokenHash\` VARCHAR(191) NOT NULL,
    \`userId\` VARCHAR(191) NOT NULL,
    \`expiresAt\` DATETIME(3) NOT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`PasswordResetToken_tokenHash_key\`(\`tokenHash\`),
    INDEX \`PasswordResetToken_userId_idx\`(\`userId\`),
    PRIMARY KEY (\`id\`)
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS \`TokenEvent\` (
    \`id\` VARCHAR(191) NOT NULL,
    \`userId\` VARCHAR(191) NOT NULL,
    \`amount\` INTEGER NOT NULL,
    \`sourceKey\` VARCHAR(191) NOT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`TokenEvent_userId_sourceKey_key\`(\`userId\`, \`sourceKey\`),
    PRIMARY KEY (\`id\`)
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS \`GamificationProfile\` (
    \`userId\` VARCHAR(191) NOT NULL,
    \`xp\` INTEGER NOT NULL DEFAULT 0,
    \`energy\` INTEGER NOT NULL DEFAULT 0,
    \`tokens\` INTEGER NOT NULL DEFAULT 0,
    \`activeSeconds\` INTEGER NOT NULL DEFAULT 0,
    \`pendingCollects\` INTEGER NOT NULL DEFAULT 0,
    \`collectsToday\` INTEGER NOT NULL DEFAULT 0,
    \`dayKey\` VARCHAR(191) NOT NULL DEFAULT '',
    \`dailyTasks\` VARCHAR(191) NOT NULL DEFAULT '',
    \`activityTypes\` VARCHAR(191) NOT NULL DEFAULT '',
    \`lastBeatAt\` DATETIME(3) NULL,
    \`updatedAt\` DATETIME(3) NOT NULL,
    PRIMARY KEY (\`userId\`)
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS \`XpEvent\` (
    \`id\` INTEGER NOT NULL AUTO_INCREMENT,
    \`userId\` VARCHAR(191) NOT NULL,
    \`contentKey\` VARCHAR(191) NOT NULL,
    \`xp\` INTEGER NOT NULL,
    \`doubled\` BOOLEAN NOT NULL DEFAULT false,
    \`dayKey\` VARCHAR(10) NOT NULL,
    \`weekKey\` VARCHAR(10) NOT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`XpEvent_userId_contentKey_key\`(\`userId\`, \`contentKey\`),
    INDEX \`XpEvent_weekKey_xp_idx\`(\`weekKey\`, \`xp\`),
    PRIMARY KEY (\`id\`)
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS \`TokenTransaction\` (
    \`id\` INTEGER NOT NULL AUTO_INCREMENT,
    \`userId\` VARCHAR(191) NOT NULL,
    \`amount\` INTEGER NOT NULL,
    \`reason\` VARCHAR(64) NOT NULL,
    \`refKey\` VARCHAR(191) NOT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`TokenTransaction_userId_refKey_key\`(\`userId\`, \`refKey\`),
    PRIMARY KEY (\`id\`)
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
];

const foreignKeys = [
  [
    "PasswordResetToken",
    "PasswordResetToken_userId_fkey",
  ],
  ["TokenEvent", "TokenEvent_userId_fkey"],
  ["GamificationProfile", "GamificationProfile_userId_fkey"],
  ["XpEvent", "XpEvent_userId_fkey"],
  ["TokenTransaction", "TokenTransaction_userId_fkey"],
] as const;

const userColumns: Array<[string, string]> = [
  ["notifyLearnMissedDay", "BOOLEAN NOT NULL DEFAULT true"],
  ["notifyEmail", "BOOLEAN NOT NULL DEFAULT true"],
  ["energy", "INTEGER NOT NULL DEFAULT 50"],
  [
    "energyUpdatedAt",
    "DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)",
  ],
  ["energyVersion", "INTEGER NOT NULL DEFAULT 0"],
  ["energyDayKey", "VARCHAR(10) NULL"],
  ["energyDayAnswers", "INTEGER NOT NULL DEFAULT 0"],
];

export function ensureAppSchema(): Promise<void> {
  pending ??= applySchema().catch((error: unknown) => {
    pending = null;
    throw error;
  });
  return pending;
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isAlreadyPresent(message: string): boolean {
  const text = message.toLowerCase();
  return (
    text.includes("duplicate column") ||
    text.includes("duplicate key name") ||
    text.includes("duplicate foreign key") ||
    text.includes("check that column/key exists") ||
    text.includes("errno: 121") ||
    text.includes("1060") ||
    text.includes("1061") ||
    text.includes("1826")
  );
}

async function applySchema(): Promise<void> {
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
    for (const statement of tableStatements) {
      await db.query(statement);
    }

    for (const [table, constraint] of foreignKeys) {
      try {
        await db.query(
          `ALTER TABLE \`${table}\` ADD CONSTRAINT \`${constraint}\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`,
        );
      } catch (error) {
        if (!isAlreadyPresent(errorText(error))) {
          throw error;
        }
      }
    }

    const columns = await db.query<Array<Record<string, unknown>>>(
      `SELECT COLUMN_NAME AS name
       FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'user'`,
    );
    const present = new Set(
      columns.map((column) =>
        String(column.name ?? column.NAME ?? "").toLowerCase(),
      ),
    );

    for (const [column, definition] of userColumns) {
      if (present.has(column.toLowerCase())) {
        continue;
      }
      try {
        await db.query(
          `ALTER TABLE \`User\` ADD COLUMN \`${column}\` ${definition}`,
        );
      } catch (error) {
        if (!isAlreadyPresent(errorText(error))) {
          throw error;
        }
      }
    }
  } catch (error) {
    console.error("Schema ensure failed:", errorText(error));
    throw error;
  } finally {
    await db.end();
  }
}
