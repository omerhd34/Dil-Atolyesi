import "server-only";
import { getPrisma } from "@/lib/server/prisma";

let pending: Promise<void> | null = null;

const statements = [
  `CREATE TABLE IF NOT EXISTS \`PasswordResetToken\` (
    \`id\` VARCHAR(191) NOT NULL,
    \`tokenHash\` VARCHAR(191) NOT NULL,
    \`userId\` VARCHAR(191) NOT NULL,
    \`expiresAt\` DATETIME(3) NOT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`PasswordResetToken_tokenHash_key\`(\`tokenHash\`),
    INDEX \`PasswordResetToken_userId_idx\`(\`userId\`),
    PRIMARY KEY (\`id\`),
    CONSTRAINT \`PasswordResetToken_userId_fkey\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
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
    PRIMARY KEY (\`userId\`),
    CONSTRAINT \`GamificationProfile_userId_fkey\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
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
    PRIMARY KEY (\`id\`),
    CONSTRAINT \`XpEvent_userId_fkey\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS \`TokenTransaction\` (
    \`id\` INTEGER NOT NULL AUTO_INCREMENT,
    \`userId\` VARCHAR(191) NOT NULL,
    \`amount\` INTEGER NOT NULL,
    \`reason\` VARCHAR(64) NOT NULL,
    \`refKey\` VARCHAR(191) NOT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX \`TokenTransaction_userId_refKey_key\`(\`userId\`, \`refKey\`),
    PRIMARY KEY (\`id\`),
    CONSTRAINT \`TokenTransaction_userId_fkey\` FOREIGN KEY (\`userId\`) REFERENCES \`User\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
  ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
];

export function ensureAppSchema(): Promise<void> {
  pending ??= applySchema().catch((error: unknown) => {
    pending = null;
    throw error;
  });
  return pending;
}

async function applySchema(): Promise<void> {
  const prisma = getPrisma();
  for (const statement of statements) {
    await prisma.$executeRawUnsafe(statement);
  }
  await addUserColumnIfMissing(
    "notifyLearnMissedDay",
    "BOOLEAN NOT NULL DEFAULT true",
  );
  await addUserColumnIfMissing("notifyEmail", "BOOLEAN NOT NULL DEFAULT true");
}

async function addUserColumnIfMissing(
  column: string,
  definition: string,
): Promise<void> {
  const rows = await getPrisma().$queryRaw<Array<{ found: bigint | number }>>`
    SELECT COUNT(*) AS found
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'user'
      AND LOWER(COLUMN_NAME) = LOWER(${column})
  `;
  if (Number(rows[0]?.found ?? 0) > 0) {
    return;
  }
  try {
    await getPrisma().$executeRawUnsafe(
      `ALTER TABLE \`User\` ADD COLUMN \`${column}\` ${definition}`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("Duplicate column") || message.includes("1060")) {
      return;
    }
    throw error;
  }
}
