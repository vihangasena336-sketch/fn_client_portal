-- AlterTable
ALTER TABLE `properties` ADD COLUMN `bqt_venue_limit` INTEGER NULL;

-- CreateTable
CREATE TABLE `bqt_banquet_block_reasons` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_banquet_block_reasons_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_banquet_block_reasons_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_floor` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(15) NOT NULL,

    UNIQUE INDEX `bqt_floor_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_floor_property_code_long_name_key`(`property_code`, `long_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_item_type` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(25) NOT NULL,

    UNIQUE INDEX `bqt_item_type_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_item_type_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_pos_menu_groups` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `bqt_pos_menu_groups_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_pos_menu_groups_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_reservation_status` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `type` VARCHAR(11) NOT NULL,
    `colour` VARCHAR(7) NULL,

    UNIQUE INDEX `bqt_reservation_status_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_reservation_status_property_code_long_name_key`(`property_code`, `long_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_banquet_menu_groups` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(25) NOT NULL,
    `display_sequence` INTEGER NOT NULL,

    UNIQUE INDEX `bqt_banquet_menu_groups_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_banquet_menu_groups_property_code_long_name_key`(`property_code`, `long_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_category` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `category_name` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_category_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_category_property_code_category_name_key`(`property_code`, `category_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_sub_category` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `category` VARCHAR(30) NOT NULL,
    `sub_category_name` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_sub_category_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_sub_category_property_code_sub_category_name_key`(`property_code`, `sub_category_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_equipment_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `category` VARCHAR(30) NOT NULL,
    `sub_category_name` VARCHAR(30) NOT NULL,
    `equipment_name` VARCHAR(30) NOT NULL,
    `inhouse_quantity` INTEGER NOT NULL,
    `inhouse_rate` DECIMAL(65, 30) NOT NULL,
    `tax_details` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_equipment_master_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_equipment_master_property_code_equipment_name_key`(`property_code`, `equipment_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_associated_room` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `associated_room_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(15) NOT NULL,
    `location` VARCHAR(30) NOT NULL,
    `floor` VARCHAR(30) NOT NULL,
    `green_room` VARCHAR(3) NOT NULL,
    `storage_room` VARCHAR(3) NOT NULL,
    `pre_function_area` VARCHAR(3) NOT NULL,
    `units` VARCHAR(3) NOT NULL,
    `length` DECIMAL(65, 30) NOT NULL,
    `breadth` DECIMAL(65, 30) NOT NULL,
    `height` DECIMAL(65, 30) NOT NULL,
    `area` TEXT NOT NULL,

    UNIQUE INDEX `bqt_associated_room_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_associated_room_property_code_associated_room_name_key`(`property_code`, `associated_room_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_function_room_features` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_function_room_features_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_function_room_features_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_function_room_setup_style` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(15) NOT NULL,
    `setup` VARCHAR(10) NOT NULL,
    `minimum_pax` INTEGER NOT NULL,
    `maximum_pax` INTEGER NOT NULL,

    UNIQUE INDEX `bqt_function_room_setup_style_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_function_room_setup_style_property_code_long_name_key`(`property_code`, `long_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_cancellation_policy` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `days_from` INTEGER NOT NULL,
    `days_to` INTEGER NOT NULL,
    `type` VARCHAR(10) NOT NULL,
    `amount_value_amount` DECIMAL(65, 30) NOT NULL,

    UNIQUE INDEX `bqt_cancellation_policy_property_code_code_days_from_key`(`property_code`, `code`, `days_from`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_function_room_1` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `long_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(15) NOT NULL,
    `location` VARCHAR(30) NOT NULL,
    `floor` VARCHAR(30) NOT NULL,
    `security_type` VARCHAR(7) NOT NULL,
    `units` VARCHAR(3) NOT NULL,
    `length` DECIMAL(65, 30) NOT NULL,
    `breadth` DECIMAL(65, 30) NOT NULL,
    `height` DECIMAL(65, 30) NOT NULL,
    `area` TEXT NOT NULL,
    `doors` VARCHAR(2) NOT NULL,

    UNIQUE INDEX `bqt_function_room_1_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_function_room_1_property_code_long_name_key`(`property_code`, `long_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_function_room_2` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `function_room` VARCHAR(30) NOT NULL,
    `associated_room` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_function_room_2_property_code_function_room_associated_r_key`(`property_code`, `function_room`, `associated_room`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_function_room_3` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `function_room` VARCHAR(30) NOT NULL,
    `features` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `bqt_function_room_3_property_code_function_room_features_key`(`property_code`, `function_room`, `features`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_function_room_4` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `function_room` VARCHAR(30) NOT NULL,
    `seating_style` VARCHAR(30) NOT NULL,
    `capacity` INTEGER NOT NULL,

    UNIQUE INDEX `bqt_function_room_4_property_code_function_room_seating_styl_key`(`property_code`, `function_room`, `seating_style`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_event_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `type` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `bqt_event_types_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_event_types_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_banquet_menu_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `item_code` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `menu_group` VARCHAR(30) NOT NULL,
    `kitchen_code` VARCHAR(3) NOT NULL,
    `cost` DECIMAL(65, 30) NOT NULL,
    `menu_type` VARCHAR(10) NOT NULL,
    `default_bill` INTEGER NOT NULL,
    `print_order` INTEGER NOT NULL,
    `discount_flag` VARCHAR(3) NOT NULL,
    `nc_flag` VARCHAR(3) NOT NULL,
    `description` VARCHAR(10) NULL,
    `uom` VARCHAR(30) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `rate` DECIMAL(65, 30) NOT NULL,

    UNIQUE INDEX `bqt_banquet_menu_master_property_code_item_code_name_descrip_key`(`property_code`, `item_code`, `name`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_item_classification` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `item_code` INTEGER NOT NULL,
    `banquet_menu_group` VARCHAR(30) NOT NULL,
    `item_type` VARCHAR(25) NOT NULL,
    `food_classification` VARCHAR(7) NOT NULL,
    `catering_type` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `bqt_item_classification_property_code_item_code_key`(`property_code`, `item_code`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bqt_service_managers` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `designation` VARCHAR(30) NOT NULL,
    `department` VARCHAR(30) NOT NULL,
    `email_id` VARCHAR(200) NOT NULL,
    `alternate_email` VARCHAR(200) NULL,
    `mobile_number` VARCHAR(30) NOT NULL,
    `alternate_contact` VARCHAR(30) NULL,

    UNIQUE INDEX `bqt_service_managers_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `bqt_service_managers_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `bqt_banquet_block_reasons` ADD CONSTRAINT `bqt_banquet_block_reasons_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_floor` ADD CONSTRAINT `bqt_floor_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_item_type` ADD CONSTRAINT `bqt_item_type_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_pos_menu_groups` ADD CONSTRAINT `bqt_pos_menu_groups_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_reservation_status` ADD CONSTRAINT `bqt_reservation_status_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_banquet_menu_groups` ADD CONSTRAINT `bqt_banquet_menu_groups_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_category` ADD CONSTRAINT `bqt_category_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_sub_category` ADD CONSTRAINT `bqt_sub_category_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_equipment_master` ADD CONSTRAINT `bqt_equipment_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_associated_room` ADD CONSTRAINT `bqt_associated_room_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_function_room_features` ADD CONSTRAINT `bqt_function_room_features_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_function_room_setup_style` ADD CONSTRAINT `bqt_function_room_setup_style_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_cancellation_policy` ADD CONSTRAINT `bqt_cancellation_policy_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_function_room_1` ADD CONSTRAINT `bqt_function_room_1_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_function_room_2` ADD CONSTRAINT `bqt_function_room_2_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_function_room_3` ADD CONSTRAINT `bqt_function_room_3_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_function_room_4` ADD CONSTRAINT `bqt_function_room_4_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_event_types` ADD CONSTRAINT `bqt_event_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_banquet_menu_master` ADD CONSTRAINT `bqt_banquet_menu_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_item_classification` ADD CONSTRAINT `bqt_item_classification_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_service_managers` ADD CONSTRAINT `bqt_service_managers_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

