-- CreateTable
CREATE TABLE `properties` (
    `property_code` VARCHAR(30) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `edition` VARCHAR(30) NULL,
    `activation_expires_at` DATE NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`property_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `property_modules` (
    `property_code` VARCHAR(30) NOT NULL,
    `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL,
    `enabled` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`property_code`, `module_key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `module_screens` (
    `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL,
    `screen_key` VARCHAR(80) NOT NULL,
    `display_name` VARCHAR(100) NOT NULL,
    `visible` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`module_key`, `screen_key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `module_rows` (
    `id` CHAR(36) NOT NULL,
    `property_code` VARCHAR(30) NOT NULL,
    `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL,
    `screen_key` VARCHAR(80) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `data` JSON NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `module_rows_property_code_module_key_screen_key_row_index_key`(`property_code`, `module_key`, `screen_key`, `row_index`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `api_sessions` (
    `id` CHAR(36) NOT NULL,
    `token_hash` CHAR(64) NOT NULL,
    `property_code` VARCHAR(30) NOT NULL,
    `expires_at` DATETIME(3) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `api_sessions_token_hash_key`(`token_hash`),
    INDEX `api_sessions_expires_at_idx`(`expires_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `property_screen_states` (
    `property_code` VARCHAR(30) NOT NULL,
    `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL,
    `screen_key` VARCHAR(80) NOT NULL,
    `not_applicable` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`property_code`, `module_key`, `screen_key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `property_modules` ADD CONSTRAINT `property_modules_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `api_sessions` ADD CONSTRAINT `api_sessions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `module_rows` ADD CONSTRAINT `module_rows_property_code_module_key_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules`(`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `module_rows` ADD CONSTRAINT `module_rows_module_key_screen_key_fkey` FOREIGN KEY (`module_key`, `screen_key`) REFERENCES `module_screens`(`module_key`, `screen_key`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `property_screen_states` ADD CONSTRAINT `property_screen_states_property_code_module_key_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules`(`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `property_screen_states` ADD CONSTRAINT `property_screen_states_module_key_screen_key_fkey` FOREIGN KEY (`module_key`, `screen_key`) REFERENCES `module_screens`(`module_key`, `screen_key`) ON DELETE RESTRICT ON UPDATE CASCADE;
