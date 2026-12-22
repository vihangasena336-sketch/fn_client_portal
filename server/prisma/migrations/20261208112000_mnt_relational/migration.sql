-- CreateTable
CREATE TABLE `mnt_locations` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(6) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `mnt_locations_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_locations_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_equipment_categories` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `mnt_equipment_categories_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_equipment_categories_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_cost_categories` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `mnt_cost_categories_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_cost_categories_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_shifts` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `start_time` VARCHAR(8) NOT NULL,
    `end_time` VARCHAR(8) NOT NULL,
    `order_number` INTEGER NOT NULL,

    UNIQUE INDEX `mnt_shifts_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_shifts_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_service_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `mnt_service_types_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_service_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_service_rhythms` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `days` INTEGER NOT NULL,

    UNIQUE INDEX `mnt_service_rhythms_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_service_rhythms_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_skills` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `mnt_skills_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_skills_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_employees` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `employee_number` INTEGER NOT NULL,
    `employee_name` VARCHAR(30) NOT NULL,
    `designation` VARCHAR(30) NOT NULL,
    `skill` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `mnt_employees_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `employee_number`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_complaint_priorities` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `priority_order` INTEGER NOT NULL,
    `color` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `mnt_complaint_priorities_property_code_long_name_key`(`property_code`, `long_name`),
    UNIQUE INDEX `mnt_complaint_priorities_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_complaint_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `sl_no` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `mnt_complaint_types_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `mnt_complaint_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `sl_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mnt_equipment_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(8) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `category` VARCHAR(30) NOT NULL,
    `location` VARCHAR(30) NOT NULL,
    `room_no` VARCHAR(6) NOT NULL,
    `manufacturer` VARCHAR(30) NOT NULL,
    `make_model_no` VARCHAR(30) NOT NULL,
    `serial_no` VARCHAR(30) NOT NULL,
    `installation_date` DATE NOT NULL,
    `vendor_name` VARCHAR(30) NOT NULL,
    `address` VARCHAR(200) NOT NULL,
    `city` VARCHAR(30) NOT NULL,
    `country` VARCHAR(30) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `value` DECIMAL(18, 2) NOT NULL,
    `remarks` VARCHAR(60) NOT NULL,

    UNIQUE INDEX `mnt_equipment_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `mnt_locations` ADD CONSTRAINT `mnt_locations_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_equipment_categories` ADD CONSTRAINT `mnt_equipment_categories_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_cost_categories` ADD CONSTRAINT `mnt_cost_categories_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_shifts` ADD CONSTRAINT `mnt_shifts_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_service_types` ADD CONSTRAINT `mnt_service_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_service_rhythms` ADD CONSTRAINT `mnt_service_rhythms_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_skills` ADD CONSTRAINT `mnt_skills_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_employees` ADD CONSTRAINT `mnt_employees_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_employees` ADD CONSTRAINT `mnt_employees_property_code_skill_fkey` FOREIGN KEY (`property_code`, `skill`) REFERENCES `mnt_skills`(`property_code`, `long_name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_complaint_priorities` ADD CONSTRAINT `mnt_complaint_priorities_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_complaint_types` ADD CONSTRAINT `mnt_complaint_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_equipment_master` ADD CONSTRAINT `mnt_equipment_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_equipment_master` ADD CONSTRAINT `mnt_equipment_master_property_code_category_fkey` FOREIGN KEY (`property_code`, `category`) REFERENCES `mnt_equipment_categories`(`property_code`, `long_name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mnt_equipment_master` ADD CONSTRAINT `mnt_equipment_master_property_code_location_fkey` FOREIGN KEY (`property_code`, `location`) REFERENCES `mnt_locations`(`property_code`, `long_name`) ON DELETE RESTRICT ON UPDATE CASCADE;
