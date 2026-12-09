SET @notify_quiz_sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE `User` ADD COLUMN `notifyQuizReady` BOOLEAN NOT NULL DEFAULT true',
        'SELECT 1'
    )
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'user'
      AND LOWER(COLUMN_NAME) = 'notifyquizready'
);
PREPARE notify_quiz_stmt FROM @notify_quiz_sql;
EXECUTE notify_quiz_stmt;
DEALLOCATE PREPARE notify_quiz_stmt;
