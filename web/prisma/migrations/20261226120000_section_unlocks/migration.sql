CREATE TABLE `SectionUnlock` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` VARCHAR(191) NOT NULL,
    `sectionKey` VARCHAR(160) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `SectionUnlock_userId_sectionKey_key`(`userId`, `sectionKey`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SectionUnlock` ADD CONSTRAINT `SectionUnlock_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('reading/', SUBSTRING_INDEX(SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 18), '~', 1), ':', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'reading:practice:_%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('listening/', SUBSTRING_INDEX(SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 20), '~', 1), ':', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'listening:practice:_%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('writing/', SUBSTRING_INDEX(SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 18), '~', 1), ':', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'writing:practice:_%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('speaking/', SUBSTRING_INDEX(SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 19), '~', 1), ':', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'speaking:practice:_%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('grammar/', SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 20), '~', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'grammar:topic-exam:_%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('grammar/combined:', SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 32), ':', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'grammar:exercise-type:combined:_%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('grammar/', SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 23), ':', 1))
FROM `PointsEvent`
WHERE `sourceKey` LIKE 'grammar:exercise-type:_%'
  AND `sourceKey` NOT LIKE 'grammar:exercise-type:combined:%';

INSERT IGNORE INTO `SectionUnlock` (`userId`, `sectionKey`)
SELECT DISTINCT `userId`, CONCAT('vocabulary/', SUBSTRING_INDEX(SUBSTRING(`sourceKey`, 21), ':', 2))
FROM `PointsEvent`
WHERE `sourceKey` REGEXP '^vocab:exercise-type:[^:]+:g[0-9]+:';
