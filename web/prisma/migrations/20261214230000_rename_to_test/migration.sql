SET @old_word = CONCAT('qu', 'iz');
SET @old_upper = UPPER(@old_word);
SET @old_title = CONCAT(UPPER(LEFT(@old_word, 1)), SUBSTRING(@old_word, 2));
SET @old_answer = CONCAT('VOCABULARY_', @old_upper, '_ANSWER');
SET @old_complete = CONCAT('VOCABULARY_', @old_upper, '_COMPLETE');
SET @old_notify = CONCAT('notify', @old_title, 'Ready');
SET @other_reasons = '''VOCABULARY_CATEGORY_EXERCISE'', ''GRAMMAR_LESSON_TIME'', ''GRAMMAR_EXERCISE'', ''GRAMMAR_TOPIC_EXAM'', ''GRAMMAR_LEVEL_EXAM'', ''READING_PRACTICE'', ''READING_EXAM'', ''LISTENING_PRACTICE'', ''WRITING_PRACTICE'', ''SPEAKING_PRACTICE'', ''SECTION_STUDY_COMPLETE'', ''READING_LESSON_TIME'', ''LISTENING_LESSON_TIME'', ''WRITING_LESSON_TIME'', ''SPEAKING_LESSON_TIME'', ''GRAMMAR_CORRECT_ANSWER'', ''VOCABULARY_CORRECT_ANSWER'', ''READING_CORRECT_ANSWER'', ''LISTENING_CORRECT_ANSWER'', ''WRITING_CORRECT_ANSWER'', ''SPEAKING_CORRECT_ANSWER'', ''ACHIEVEMENT_MILESTONE''';

SET @widen_reason_sql = CONCAT(
    'ALTER TABLE `PointsEvent` MODIFY `reason` ENUM(''VOCABULARY_LEARN'', ''VOCABULARY_WORDS_TIME'', ''',
    @old_answer, ''', ''', @old_complete,
    ''', ''VOCABULARY_TEST_ANSWER'', ''VOCABULARY_TEST_COMPLETE'', ',
    @other_reasons,
    ') NOT NULL'
);
PREPARE widen_reason_stmt FROM @widen_reason_sql;
EXECUTE widen_reason_stmt;
DEALLOCATE PREPARE widen_reason_stmt;

SET @move_answer_sql = CONCAT('UPDATE `PointsEvent` SET `reason` = ''VOCABULARY_TEST_ANSWER'' WHERE `reason` = ''', @old_answer, '''');
PREPARE move_answer_stmt FROM @move_answer_sql;
EXECUTE move_answer_stmt;
DEALLOCATE PREPARE move_answer_stmt;

SET @move_complete_sql = CONCAT('UPDATE `PointsEvent` SET `reason` = ''VOCABULARY_TEST_COMPLETE'' WHERE `reason` = ''', @old_complete, '''');
PREPARE move_complete_stmt FROM @move_complete_sql;
EXECUTE move_complete_stmt;
DEALLOCATE PREPARE move_complete_stmt;

ALTER TABLE `PointsEvent` MODIFY `reason` ENUM('VOCABULARY_LEARN', 'VOCABULARY_WORDS_TIME', 'VOCABULARY_TEST_ANSWER', 'VOCABULARY_TEST_COMPLETE', 'VOCABULARY_CATEGORY_EXERCISE', 'GRAMMAR_LESSON_TIME', 'GRAMMAR_EXERCISE', 'GRAMMAR_TOPIC_EXAM', 'GRAMMAR_LEVEL_EXAM', 'READING_PRACTICE', 'READING_EXAM', 'LISTENING_PRACTICE', 'WRITING_PRACTICE', 'SPEAKING_PRACTICE', 'SECTION_STUDY_COMPLETE', 'READING_LESSON_TIME', 'LISTENING_LESSON_TIME', 'WRITING_LESSON_TIME', 'SPEAKING_LESSON_TIME', 'GRAMMAR_CORRECT_ANSWER', 'VOCABULARY_CORRECT_ANSWER', 'READING_CORRECT_ANSWER', 'LISTENING_CORRECT_ANSWER', 'WRITING_CORRECT_ANSWER', 'SPEAKING_CORRECT_ANSWER', 'ACHIEVEMENT_MILESTONE') NOT NULL;

SET @rename_notify_sql = (
    SELECT IF(
        COUNT(*) = 0,
        'SELECT 1',
        CONCAT('ALTER TABLE `User` RENAME COLUMN `', @old_notify, '` TO `notifyTestReady`')
    )
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND LOWER(TABLE_NAME) = 'user'
      AND COLUMN_NAME = CONCAT('notify', 'Qu', 'iz', 'Ready')
);
PREPARE rename_notify_stmt FROM @rename_notify_sql;
EXECUTE rename_notify_stmt;
DEALLOCATE PREPARE rename_notify_stmt;

SET @key_0_sql = CONCAT('UPDATE `PointsEvent` SET `sourceKey` = REPLACE(`sourceKey`, ''', @old_word, ''', ''test'') WHERE `sourceKey` LIKE BINARY ''%', @old_word, '%''');
PREPARE key_0_stmt FROM @key_0_sql;
EXECUTE key_0_stmt;
DEALLOCATE PREPARE key_0_stmt;

SET @key_1_sql = CONCAT('UPDATE `TokenEvent` SET `sourceKey` = REPLACE(`sourceKey`, ''', @old_word, ''', ''test'') WHERE `sourceKey` LIKE BINARY ''%', @old_word, '%''');
PREPARE key_1_stmt FROM @key_1_sql;
EXECUTE key_1_stmt;
DEALLOCATE PREPARE key_1_stmt;

SET @key_2_sql = CONCAT('UPDATE `XpEvent` SET `contentKey` = REPLACE(`contentKey`, ''', @old_word, ''', ''test'') WHERE `contentKey` LIKE BINARY ''%', @old_word, '%''');
PREPARE key_2_stmt FROM @key_2_sql;
EXECUTE key_2_stmt;
DEALLOCATE PREPARE key_2_stmt;

SET @key_3_sql = CONCAT('UPDATE `TokenTransaction` SET `refKey` = REPLACE(`refKey`, ''', @old_word, ''', ''test'') WHERE `refKey` LIKE BINARY ''%', @old_word, '%''');
PREPARE key_3_stmt FROM @key_3_sql;
EXECUTE key_3_stmt;
DEALLOCATE PREPARE key_3_stmt;

SET @key_4_sql = CONCAT('UPDATE `TokenTransaction` SET `reason` = REPLACE(`reason`, ''', @old_upper, ''', ''TEST'') WHERE `reason` LIKE BINARY ''%', @old_upper, '%''');
PREPARE key_4_stmt FROM @key_4_sql;
EXECUTE key_4_stmt;
DEALLOCATE PREPARE key_4_stmt;
