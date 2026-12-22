-- Add and populate a non-null scope key so usernames are unique for both
-- property-scoped users and global IDS administrators.
ALTER TABLE `app_users` ADD COLUMN `username_scope` VARCHAR(32) NULL;

UPDATE `app_users`
SET `username_scope` = CASE
    WHEN `property_code` IS NULL THEN 'G'
    ELSE CONCAT('P:', `property_code`)
END;

ALTER TABLE `app_users` MODIFY `username_scope` VARCHAR(32) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `app_users_username_scope_username_key`
    ON `app_users`(`username_scope`, `username`);

-- CreateIndex
CREATE UNIQUE INDEX `app_users_id_property_code_key`
    ON `app_users`(`id`, `property_code`);

-- AddColumn
ALTER TABLE `api_sessions` ADD COLUMN `property_user_id` CHAR(36) NULL;

-- Backfill matching property-user sessions. Global administrator sessions
-- intentionally keep this field NULL.
UPDATE `api_sessions` AS s
INNER JOIN `app_users` AS u ON u.`id` = s.`user_id`
SET s.`property_user_id` = s.`user_id`
WHERE u.`role` = 'property_user'
  AND u.`property_code` = s.`property_code`;

-- CreateIndex
CREATE INDEX `api_sessions_property_user_id_property_code_idx`
    ON `api_sessions`(`property_user_id`, `property_code`);

-- AddForeignKey
ALTER TABLE `api_sessions`
    ADD CONSTRAINT `api_sessions_property_user_property_fkey`
    FOREIGN KEY (`property_user_id`, `property_code`)
    REFERENCES `app_users`(`id`, `property_code`)
    ON DELETE CASCADE ON UPDATE CASCADE;
