-- CreateTable
CREATE TABLE `mm_stores_creation` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `store_code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `store_type` VARCHAR(17) NOT NULL,
    `rate_calculation` VARCHAR(16) NOT NULL,
    `main_store` VARCHAR(30) NULL,

    UNIQUE INDEX `mm_stores_creation_property_code_store_code_key`(`property_code`, `store_code`),
    UNIQUE INDEX `mm_stores_creation_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mm_item_groups` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `group_code` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `group_type` VARCHAR(13) NOT NULL,

    UNIQUE INDEX `mm_item_groups_property_code_group_code_key`(`property_code`, `group_code`),
    UNIQUE INDEX `mm_item_groups_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mm_item_locations` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `location_code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `mm_item_locations_property_code_location_code_key`(`property_code`, `location_code`),
    UNIQUE INDEX `mm_item_locations_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mm_inventory_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `item_code` INTEGER NOT NULL,
    `store_name` VARCHAR(30) NOT NULL,
    `name` VARCHAR(50) NOT NULL,
    `item_group` VARCHAR(30) NOT NULL,
    `item_type` VARCHAR(13) NOT NULL,
    `conversion_factor` DECIMAL(65, 30) NOT NULL,
    `conv_factor_uom` VARCHAR(3) NOT NULL,
    `issue_uom` VARCHAR(3) NOT NULL,

    UNIQUE INDEX `mm_inventory_master_property_code_item_code_key`(`property_code`, `item_code`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mm_terms_of_payment` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `long_name` VARCHAR(60) NOT NULL,
    `sequence` INTEGER NOT NULL,

    UNIQUE INDEX `mm_terms_of_payment_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `mm_terms_of_payment_property_code_long_name_key`(`property_code`, `long_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mm_vendor_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `supplier_code` VARCHAR(7) NOT NULL,
    `title` VARCHAR(10) NULL,
    `name` VARCHAR(60) NOT NULL,
    `address` VARCHAR(100) NOT NULL,
    `city` VARCHAR(30) NOT NULL,
    `state` VARCHAR(30) NOT NULL,
    `country` VARCHAR(30) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,

    UNIQUE INDEX `mm_vendor_master_property_code_supplier_code_key`(`property_code`, `supplier_code`),
    UNIQUE INDEX `mm_vendor_master_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `mm_stores_creation` ADD CONSTRAINT `mm_stores_creation_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mm_item_groups` ADD CONSTRAINT `mm_item_groups_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mm_item_locations` ADD CONSTRAINT `mm_item_locations_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mm_inventory_master` ADD CONSTRAINT `mm_inventory_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mm_terms_of_payment` ADD CONSTRAINT `mm_terms_of_payment_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mm_vendor_master` ADD CONSTRAINT `mm_vendor_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

