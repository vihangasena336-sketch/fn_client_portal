-- CreateTable
CREATE TABLE `hk_house_keeping_staff` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `hk_house_keeping_staff_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hk_house_keeping_staff_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hk_laundry_service_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `name` VARCHAR(15) NOT NULL,

    UNIQUE INDEX `hk_laundry_service_types_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hk_laundry_service_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hk_laundry_rate_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `name` VARCHAR(15) NOT NULL,
    `service_duration` VARCHAR(100) NOT NULL,

    UNIQUE INDEX `hk_laundry_rate_types_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hk_laundry_rate_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hk_laundry_item_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `name` VARCHAR(40) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `hk_laundry_item_master_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hk_laundry_item_master_property_code_short_name_key`(`property_code`, `short_name`),
    UNIQUE INDEX `hk_laundry_item_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hk_laundry_rate_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `service_type` INTEGER NOT NULL,
    `category` VARCHAR(30) NOT NULL,
    `rate_type` VARCHAR(15) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `rate` DECIMAL(18, 6) NOT NULL,
    `tax_applicable` VARCHAR(3) NOT NULL,

    UNIQUE INDEX `hk_laundry_rate_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`, `service_type`, `category`, `rate_type`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `hk_house_keeping_staff` ADD CONSTRAINT `hk_house_keeping_staff_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_service_types` ADD CONSTRAINT `hk_laundry_service_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_rate_types` ADD CONSTRAINT `hk_laundry_rate_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_item_master` ADD CONSTRAINT `hk_laundry_item_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_rate_master` ADD CONSTRAINT `hk_laundry_rate_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_rate_master` ADD CONSTRAINT `hk_laundry_rate_master_property_code_code_fkey` FOREIGN KEY (`property_code`, `code`) REFERENCES `hk_laundry_item_master`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_rate_master` ADD CONSTRAINT `hk_laundry_rate_master_property_code_service_type_fkey` FOREIGN KEY (`property_code`, `service_type`) REFERENCES `hk_laundry_service_types`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hk_laundry_rate_master` ADD CONSTRAINT `hk_laundry_rate_master_property_code_rate_type_fkey` FOREIGN KEY (`property_code`, `rate_type`) REFERENCES `hk_laundry_rate_types`(`property_code`, `name`) ON DELETE RESTRICT ON UPDATE CASCADE;
