CREATE TABLE `ReminderEmailDelivery` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `kind` VARCHAR(32) NOT NULL,
    `dateKey` VARCHAR(10) NOT NULL,
    `slot` VARCHAR(16) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `ReminderEmailDelivery_userId_idx`(`userId`),
    UNIQUE INDEX `ReminderEmailDelivery_userId_kind_dateKey_slot_key`(`userId`, `kind`, `dateKey`, `slot`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `User` ADD COLUMN `notifyQuizReady` BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE `User` DROP COLUMN `learnMissedEmailLastSentAt`;

ALTER TABLE `ReminderEmailDelivery` ADD CONSTRAINT `ReminderEmailDelivery_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;