CREATE TABLE `app_users` (
    `id` CHAR(36) NOT NULL,
    `property_code` VARCHAR(30) NULL,
    `username` VARCHAR(40) NOT NULL,
    `password_hash` VARCHAR(200) NOT NULL,
    `role` ENUM('ids_admin', 'property_user') NOT NULL DEFAULT 'property_user',
    `first_name` VARCHAR(40) NULL,
    `last_name` VARCHAR(40) NULL,
    `designation` VARCHAR(40) NULL,
    `blocked` BOOLEAN NOT NULL DEFAULT false,
    `restricted_at` DATE NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    UNIQUE INDEX `app_users_property_code_username_key` (`property_code`, `username`),
    INDEX `app_users_username_role_idx` (`username`, `role`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `app_user_modules` (
    `user_id` CHAR(36) NOT NULL,
    `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL,
    PRIMARY KEY (`user_id`, `module_key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `api_sessions`
    ADD COLUMN `user_id` CHAR(36) NULL,
    ADD INDEX `api_sessions_user_id_idx` (`user_id`);

ALTER TABLE `properties`
    ADD COLUMN `fo_room_limit` INTEGER NULL;

ALTER TABLE `property_modules`
    ADD COLUMN `version` INTEGER NOT NULL DEFAULT 1;

ALTER TABLE `app_users`
    ADD CONSTRAINT `app_users_property_code_fkey`
    FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`)
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `app_user_modules`
    ADD CONSTRAINT `app_user_modules_user_id_fkey`
    FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `api_sessions`
    ADD CONSTRAINT `api_sessions_user_id_fkey`
    FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;
