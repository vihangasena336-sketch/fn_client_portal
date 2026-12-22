-- AlterTable
ALTER TABLE `properties` ADD COLUMN `pos_outlet_limit` INTEGER NULL;

-- CreateTable
CREATE TABLE `pos_setup_outlets` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `outlet_code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `outlet_type` VARCHAR(30) NOT NULL,
    `link_to_fo` VARCHAR(3) NOT NULL,
    `link_to_finance` VARCHAR(3) NOT NULL,
    `round_off_type` VARCHAR(30) NOT NULL,
    `round_off_amount` INTEGER NOT NULL,
    `department` VARCHAR(100) NOT NULL,
    `cost_center` VARCHAR(100) NOT NULL,
    `tax_inclusive` VARCHAR(3) NOT NULL,
    `multi_currency` VARCHAR(3) NOT NULL,
    `fb_outlet` VARCHAR(3) NOT NULL,

    UNIQUE INDEX `pos_setup_outlets_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `pos_setup_outlets_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `outlet_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_outlet_sessions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(2) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_outlet_sessions_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_outlet_sessions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_outlet_order_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_outlet_order_types_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_outlet_order_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_link_outlet_sessions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `outlet` VARCHAR(3) NOT NULL,
    `session` VARCHAR(2) NOT NULL,
    `order` INTEGER NOT NULL,
    `starting_time` VARCHAR(8) NOT NULL,
    `ending_time` VARCHAR(8) NOT NULL,

    UNIQUE INDEX `pos_link_outlet_sessions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `outlet`, `session`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_link_outlet_order_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `outlet_code` VARCHAR(3) NOT NULL,
    `kot_type` INTEGER NOT NULL,
    `kot_type_mode` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `pos_link_outlet_order_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `outlet_code`, `kot_type`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_nc_departments` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_nc_departments_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_nc_departments_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_menu_groups` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_menu_groups_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_menu_groups_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_servers` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_servers_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_servers_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_touch_screen_groups` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_touch_screen_groups_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_touch_screen_groups_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_table_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `outlet` VARCHAR(3) NOT NULL,
    `table` VARCHAR(5) NOT NULL,
    `maximum_covers` INTEGER NOT NULL,
    `location_view` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `pos_table_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `outlet`, `table`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_kitchens` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `pos_kitchens_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_kitchens_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_open_item_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `menu_type` VARCHAR(30) NOT NULL,
    `nc_cost` DECIMAL(5, 2) NOT NULL,
    `discount_allowed` VARCHAR(3) NOT NULL,
    `default_bill` INTEGER NOT NULL,

    UNIQUE INDEX `pos_open_item_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `menu_type`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_menu_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `outlet_code` VARCHAR(3) NOT NULL,
    `item_code` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `menu_group` VARCHAR(30) NOT NULL,
    `kitchen_code` VARCHAR(3) NOT NULL,
    `touch_screen_group` VARCHAR(30) NOT NULL,
    `cost` DECIMAL(5, 2) NOT NULL,
    `menu_type` VARCHAR(30) NOT NULL,
    `default_bill` INTEGER NOT NULL,
    `print_order` INTEGER NOT NULL,
    `discount_flag` VARCHAR(3) NOT NULL,
    `nc_flag` VARCHAR(3) NOT NULL,
    `description` VARCHAR(10) NULL,
    `uom` VARCHAR(30) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `rate` DECIMAL(18, 2) NOT NULL,

    INDEX `pos_menu_master_property_code_outlet_code_item_code_descript_idx`(`property_code`, `outlet_code`, `item_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_group_modifiers` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `pos_group_modifiers_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `pos_group_modifiers_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_modifier_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `modifier_code` INTEGER NOT NULL,
    `modifier_name` VARCHAR(20) NOT NULL,
    `charge` DECIMAL(18, 2) NOT NULL,
    `group` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `pos_modifier_master_property_code_modifier_name_key`(`property_code`, `modifier_name`),
    UNIQUE INDEX `pos_modifier_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `modifier_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pos_link_items_groups` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `outlet_code` VARCHAR(3) NOT NULL,
    `item_code` INTEGER NOT NULL,
    `group` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `pos_link_items_groups_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `outlet_code`, `item_code`, `group`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `pos_setup_outlets` ADD CONSTRAINT `pos_setup_outlets_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_outlet_sessions` ADD CONSTRAINT `pos_outlet_sessions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_outlet_order_types` ADD CONSTRAINT `pos_outlet_order_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_outlet_sessions` ADD CONSTRAINT `pos_link_outlet_sessions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_outlet_sessions` ADD CONSTRAINT `pos_link_outlet_sessions_property_code_outlet_fkey` FOREIGN KEY (`property_code`, `outlet`) REFERENCES `pos_setup_outlets`(`property_code`, `outlet_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_outlet_sessions` ADD CONSTRAINT `pos_link_outlet_sessions_property_code_session_fkey` FOREIGN KEY (`property_code`, `session`) REFERENCES `pos_outlet_sessions`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_outlet_order_types` ADD CONSTRAINT `pos_link_outlet_order_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_outlet_order_types` ADD CONSTRAINT `pos_link_outlet_order_types_property_code_outlet_code_fkey` FOREIGN KEY (`property_code`, `outlet_code`) REFERENCES `pos_setup_outlets`(`property_code`, `outlet_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_outlet_order_types` ADD CONSTRAINT `pos_link_outlet_order_types_property_code_kot_type_fkey` FOREIGN KEY (`property_code`, `kot_type`) REFERENCES `pos_outlet_order_types`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_nc_departments` ADD CONSTRAINT `pos_nc_departments_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_menu_groups` ADD CONSTRAINT `pos_menu_groups_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_servers` ADD CONSTRAINT `pos_servers_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_touch_screen_groups` ADD CONSTRAINT `pos_touch_screen_groups_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_table_master` ADD CONSTRAINT `pos_table_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_table_master` ADD CONSTRAINT `pos_table_master_property_code_outlet_fkey` FOREIGN KEY (`property_code`, `outlet`) REFERENCES `pos_setup_outlets`(`property_code`, `outlet_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_kitchens` ADD CONSTRAINT `pos_kitchens_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_open_item_definitions` ADD CONSTRAINT `pos_open_item_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_menu_master` ADD CONSTRAINT `pos_menu_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_menu_master` ADD CONSTRAINT `pos_menu_master_property_code_outlet_code_fkey` FOREIGN KEY (`property_code`, `outlet_code`) REFERENCES `pos_setup_outlets`(`property_code`, `outlet_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_menu_master` ADD CONSTRAINT `pos_menu_master_property_code_menu_group_fkey` FOREIGN KEY (`property_code`, `menu_group`) REFERENCES `pos_menu_groups`(`property_code`, `description`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_menu_master` ADD CONSTRAINT `pos_menu_master_property_code_kitchen_code_fkey` FOREIGN KEY (`property_code`, `kitchen_code`) REFERENCES `pos_kitchens`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_menu_master` ADD CONSTRAINT `pos_menu_master_property_code_touch_screen_group_fkey` FOREIGN KEY (`property_code`, `touch_screen_group`) REFERENCES `pos_touch_screen_groups`(`property_code`, `description`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_group_modifiers` ADD CONSTRAINT `pos_group_modifiers_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_modifier_master` ADD CONSTRAINT `pos_modifier_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_modifier_master` ADD CONSTRAINT `pos_modifier_master_property_code_group_fkey` FOREIGN KEY (`property_code`, `group`) REFERENCES `pos_group_modifiers`(`property_code`, `description`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_items_groups` ADD CONSTRAINT `pos_link_items_groups_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_items_groups` ADD CONSTRAINT `pos_link_items_groups_property_code_outlet_code_fkey` FOREIGN KEY (`property_code`, `outlet_code`) REFERENCES `pos_setup_outlets`(`property_code`, `outlet_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pos_link_items_groups` ADD CONSTRAINT `pos_link_items_groups_property_code_group_fkey` FOREIGN KEY (`property_code`, `group`) REFERENCES `pos_group_modifiers`(`property_code`, `description`) ON DELETE RESTRICT ON UPDATE CASCADE;
