SET @notify_test_sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE `User` ADD COLUMN `notifyTestReady` BOOLEAN NOT NULL DEFAULT true',
        'SELECT 1'
    )
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'user'
      AND LOWER(COLUMN_NAME) = 'notifytestready'
);
PREPARE notify_test_stmt FROM @notify_test_sql;
EXECUTE notify_test_stmt;
DEALLOCATE PREPARE notify_test_stmt;
