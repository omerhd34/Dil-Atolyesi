-- CreateTable
CREATE TABLE IF NOT EXISTS `PasswordResetToken` (
    `id` VARCHAR(191) NOT NULL,
    `tokenHash` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `PasswordResetToken_tokenHash_key`(`tokenHash`),
    INDEX `PasswordResetToken_userId_idx`(`userId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `PasswordResetToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE IF NOT EXISTS `GamificationProfile` (
    `userId` VARCHAR(191) NOT NULL,
    `xp` INTEGER NOT NULL DEFAULT 0,
    `energy` INTEGER NOT NULL DEFAULT 0,
    `tokens` INTEGER NOT NULL DEFAULT 0,
    `activeSeconds` INTEGER NOT NULL DEFAULT 0,
    `pendingCollects` INTEGER NOT NULL DEFAULT 0,
    `collectsToday` INTEGER NOT NULL DEFAULT 0,
    `dayKey` VARCHAR(191) NOT NULL DEFAULT '',
    `dailyTasks` VARCHAR(191) NOT NULL DEFAULT '',
    `activityTypes` VARCHAR(191) NOT NULL DEFAULT '',
    `lastBeatAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`userId`),
    CONSTRAINT `GamificationProfile_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE IF NOT EXISTS `XpEvent` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` VARCHAR(191) NOT NULL,
    `contentKey` VARCHAR(191) NOT NULL,
    `xp` INTEGER NOT NULL,
    `doubled` BOOLEAN NOT NULL DEFAULT false,
    `dayKey` VARCHAR(10) NOT NULL,
    `weekKey` VARCHAR(10) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `XpEvent_userId_contentKey_key`(`userId`, `contentKey`),
    INDEX `XpEvent_weekKey_xp_idx`(`weekKey`, `xp`),
    PRIMARY KEY (`id`),
    CONSTRAINT `XpEvent_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE IF NOT EXISTS `TokenTransaction` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` VARCHAR(191) NOT NULL,
    `amount` INTEGER NOT NULL,
    `reason` VARCHAR(64) NOT NULL,
    `refKey` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `TokenTransaction_userId_refKey_key`(`userId`, `refKey`),
    PRIMARY KEY (`id`),
    CONSTRAINT `TokenTransaction_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AlterTable
SET @notify_learn_sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE `User` ADD COLUMN `notifyLearnMissedDay` BOOLEAN NOT NULL DEFAULT true',
        'SELECT 1'
    )
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'user'
      AND LOWER(COLUMN_NAME) = 'notifylearnmissedday'
);
PREPARE notify_learn_stmt FROM @notify_learn_sql;
EXECUTE notify_learn_stmt;
DEALLOCATE PREPARE notify_learn_stmt;

SET @notify_email_sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE `User` ADD COLUMN `notifyEmail` BOOLEAN NOT NULL DEFAULT true',
        'SELECT 1'
    )
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'user'
      AND LOWER(COLUMN_NAME) = 'notifyemail'
);
PREPARE notify_email_stmt FROM @notify_email_sql;
EXECUTE notify_email_stmt;
DEALLOCATE PREPARE notify_email_stmt;
