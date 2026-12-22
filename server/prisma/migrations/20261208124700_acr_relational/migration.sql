-- CreateTable
CREATE TABLE `acr_company_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `type` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `acr_company_types_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `acr_company_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acr_aging_details` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `from_days` INTEGER NOT NULL,
    `to_days` INTEGER NOT NULL,
    `aging_description` VARCHAR(15) NOT NULL,

    UNIQUE INDEX `acr_aging_details_property_code_to_days_key`(`property_code`, `to_days`),
    UNIQUE INDEX `acr_aging_details_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `from_days`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acr_collection_executives` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `executive_name` VARCHAR(30) NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `acr_collection_executives_property_code_executive_name_key`(`property_code`, `executive_name`),
    UNIQUE INDEX `acr_collection_executives_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acr_company_profiles` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `title` VARCHAR(10) NULL,
    `name` VARCHAR(60) NOT NULL,
    `classification` VARCHAR(30) NOT NULL,
    `gst_number` VARCHAR(30) NULL,
    `address` VARCHAR(200) NOT NULL,
    `city` VARCHAR(50) NOT NULL,
    `state` VARCHAR(50) NOT NULL,
    `country` VARCHAR(50) NOT NULL,
    `zip` VARCHAR(30) NULL,
    `phone` VARCHAR(30) NULL,
    `mobile` VARCHAR(30) NULL,
    `fax` VARCHAR(30) NULL,
    `email` VARCHAR(200) NULL,
    `web` VARCHAR(30) NULL,
    `contact_title` VARCHAR(10) NULL,
    `contact_name` VARCHAR(30) NULL,
    `contact_designation` VARCHAR(30) NULL,
    `contact_email_id` VARCHAR(200) NULL,
    `contact_mobile` VARCHAR(30) NULL,
    `credit_allowed` VARCHAR(3) NOT NULL,
    `credit_days` INTEGER NULL,
    `currency` VARCHAR(3) NOT NULL,
    `credit_limit` DECIMAL(18, 2) NOT NULL,

    UNIQUE INDEX `acr_company_profiles_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `name`, `address`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acr_opening_balances` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `type` VARCHAR(30) NOT NULL,
    `company_code` VARCHAR(7) NOT NULL,
    `outlet` VARCHAR(30) NULL,
    `bill_receipt_number` INTEGER NULL,
    `bill_receipt_date` DATE NULL,
    `description` VARCHAR(50) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `transaction_amount` DECIMAL(15, 3) NOT NULL,

    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `acr_company_types` ADD CONSTRAINT `acr_company_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `acr_aging_details` ADD CONSTRAINT `acr_aging_details_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `acr_collection_executives` ADD CONSTRAINT `acr_collection_executives_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `acr_company_profiles` ADD CONSTRAINT `acr_company_profiles_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `acr_opening_balances` ADD CONSTRAINT `acr_opening_balances_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;
