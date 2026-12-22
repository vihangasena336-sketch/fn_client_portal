-- CreateTable
CREATE TABLE `gs_property_details` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `address_line1` VARCHAR(40) NOT NULL,
    `address_line2` VARCHAR(40) NULL,
    `address_line3` VARCHAR(40) NULL,
    `city` VARCHAR(30) NOT NULL,
    `state` VARCHAR(30) NOT NULL,
    `country` VARCHAR(30) NOT NULL,
    `zip_code` VARCHAR(30) NULL,
    `telephone_no` VARCHAR(40) NULL,
    `email_id` VARCHAR(100) NULL,
    `web_address` VARCHAR(40) NULL,
    `gst_number` VARCHAR(30) NULL,
    `pan_number` VARCHAR(30) NULL,
    `tin_number` VARCHAR(30) NULL,
    `cin_number` VARCHAR(30) NULL,

    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_auto_email` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `email_id` VARCHAR(100) NOT NULL,
    `password` VARCHAR(100) NOT NULL,
    `smtp_address` VARCHAR(100) NOT NULL,
    `port_number` INTEGER NOT NULL,
    `ssl_true_false` VARCHAR(30) NOT NULL,

    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_departments` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `code` INTEGER NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `gs_departments_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_departments_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_cost_centers` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `code` INTEGER NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `gs_cost_centers_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_cost_centers_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_designations` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `type` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_designations_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_designations_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_uom` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `code` VARCHAR(3) NOT NULL,

    UNIQUE INDEX `gs_uom_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_uom_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_reason_codes` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `module` VARCHAR(30) NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_reason_codes_property_code_module_code_key`(`property_code`, `module`, `code`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_currencies` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `currency_code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `type` VARCHAR(30) NOT NULL,
    `local_foreign` VARCHAR(30) NOT NULL,
    `standard_rate` DECIMAL(18, 2) NOT NULL,
    `million_lakh` VARCHAR(30) NOT NULL,
    `text_before_decimal` VARCHAR(20) NOT NULL,
    `text_after_decimal` VARCHAR(20) NOT NULL,
    `decimal_length` INTEGER NOT NULL,

    UNIQUE INDEX `gs_currencies_property_code_currency_code_key`(`property_code`, `currency_code`),
    UNIQUE INDEX `gs_currencies_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_exchange_rates` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `currency_code` VARCHAR(3) NOT NULL,
    `exchange_rate` DECIMAL(18, 2) NOT NULL,

    UNIQUE INDEX `gs_exchange_rates_property_code_currency_code_key`(`property_code`, `currency_code`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_tax_codes` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `tax_code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `fom` VARCHAR(30) NOT NULL,
    `pos` VARCHAR(30) NOT NULL,
    `bqt` VARCHAR(30) NOT NULL,
    `pur` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_tax_codes_property_code_tax_code_key`(`property_code`, `tax_code`),
    UNIQUE INDEX `gs_tax_codes_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_tax_structures` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `revenue_name` VARCHAR(30) NOT NULL,
    `sac_code` VARCHAR(15) NULL,

    UNIQUE INDEX `gs_tax_structures_property_code_revenue_name_key`(`property_code`, `revenue_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_credit_cards` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `credit_card_type` VARCHAR(10) NOT NULL,
    `floor_limit` DECIMAL(18, 2) NOT NULL,
    `cc_pct` DECIMAL(18, 2) NOT NULL,

    UNIQUE INDEX `gs_credit_cards_property_code_credit_card_type_key`(`property_code`, `credit_card_type`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_religions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_religions_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_religions_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_occupations` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_occupations_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_occupations_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_upi_mode` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `gs_upi_mode_property_code_code_key`(`property_code`, `code`),
    UNIQUE INDEX `gs_upi_mode_property_code_description_key`(`property_code`, `description`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_user_creation_1` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `designation` VARCHAR(30) NOT NULL,
    `fom` VARCHAR(30) NOT NULL,
    `hsk` VARCHAR(30) NOT NULL,
    `pos` VARCHAR(30) NOT NULL,
    `acr` VARCHAR(30) NOT NULL,
    `tel` VARCHAR(30) NOT NULL,
    `sm` VARCHAR(30) NOT NULL,
    `bnq` VARCHAR(30) NOT NULL,
    `mem` VARCHAR(30) NOT NULL,
    `fas` VARCHAR(30) NOT NULL,
    `inv` VARCHAR(30) NOT NULL,
    `cst` VARCHAR(30) NOT NULL,
    `pay` VARCHAR(30) NOT NULL,
    `eng` VARCHAR(30) NOT NULL,
    `gen` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_user_creation_1_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `gs_user_creation_1_property_code_short_name_key`(`property_code`, `short_name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_user_creation_2` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `operation_access` VARCHAR(30) NOT NULL,
    `reports_access` VARCHAR(30) NOT NULL,
    `lookup_access` VARCHAR(30) NOT NULL,
    `setup_access` VARCHAR(30) NOT NULL,
    `creation_of_new_users_give_access_to_users` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `gs_user_creation_2_property_code_name_key`(`property_code`, `name`),
    PRIMARY KEY (`property_code`, `row_index`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gs_tax_structure_rates` (
    `property_code` VARCHAR(30) NOT NULL,
    `revenue_name` VARCHAR(30) NOT NULL,
    `tax_code` VARCHAR(3) NOT NULL,
    `rate` DECIMAL(5, 2) NOT NULL,

    PRIMARY KEY (`property_code`, `revenue_name`, `tax_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `gs_property_details` ADD CONSTRAINT `gs_property_details_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_auto_email` ADD CONSTRAINT `gs_auto_email_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_departments` ADD CONSTRAINT `gs_departments_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_cost_centers` ADD CONSTRAINT `gs_cost_centers_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_designations` ADD CONSTRAINT `gs_designations_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_uom` ADD CONSTRAINT `gs_uom_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_reason_codes` ADD CONSTRAINT `gs_reason_codes_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_currencies` ADD CONSTRAINT `gs_currencies_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_exchange_rates` ADD CONSTRAINT `gs_exchange_rates_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_exchange_rates` ADD CONSTRAINT `gs_exchange_rates_property_code_currency_code_fkey` FOREIGN KEY (`property_code`, `currency_code`) REFERENCES `gs_currencies`(`property_code`, `currency_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_tax_codes` ADD CONSTRAINT `gs_tax_codes_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_tax_structures` ADD CONSTRAINT `gs_tax_structures_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_credit_cards` ADD CONSTRAINT `gs_credit_cards_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_religions` ADD CONSTRAINT `gs_religions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_occupations` ADD CONSTRAINT `gs_occupations_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_upi_mode` ADD CONSTRAINT `gs_upi_mode_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_user_creation_1` ADD CONSTRAINT `gs_user_creation_1_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_user_creation_1` ADD CONSTRAINT `gs_user_creation_1_property_code_designation_fkey` FOREIGN KEY (`property_code`, `designation`) REFERENCES `gs_designations`(`property_code`, `description`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_user_creation_2` ADD CONSTRAINT `gs_user_creation_2_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_user_creation_2` ADD CONSTRAINT `gs_user_creation_2_property_code_name_fkey` FOREIGN KEY (`property_code`, `name`) REFERENCES `gs_user_creation_1`(`property_code`, `name`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_tax_structure_rates` ADD CONSTRAINT `gs_tax_structure_rates_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_tax_structure_rates` ADD CONSTRAINT `gs_tax_structure_rates_property_code_revenue_name_fkey` FOREIGN KEY (`property_code`, `revenue_name`) REFERENCES `gs_tax_structures`(`property_code`, `revenue_name`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gs_tax_structure_rates` ADD CONSTRAINT `gs_tax_structure_rates_property_code_tax_code_fkey` FOREIGN KEY (`property_code`, `tax_code`) REFERENCES `gs_tax_codes`(`property_code`, `tax_code`) ON DELETE CASCADE ON UPDATE CASCADE;
