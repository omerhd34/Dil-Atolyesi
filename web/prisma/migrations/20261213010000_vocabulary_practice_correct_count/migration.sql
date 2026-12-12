SET @practice_count_sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE `UserVocabularyWord` ADD COLUMN `practiceCorrectCount` INTEGER NOT NULL DEFAULT 0',
        'SELECT 1'
    )
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'uservocabularyword'
      AND LOWER(COLUMN_NAME) = 'practicecorrectcount'
);
PREPARE practice_count_stmt FROM @practice_count_sql;
EXECUTE practice_count_stmt;
DEALLOCATE PREPARE practice_count_stmt;
