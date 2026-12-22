-- CreateTable
CREATE TABLE `fo_meal_plans` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `plan_code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `breakfast` VARCHAR(30) NOT NULL,
    `lunch` VARCHAR(30) NOT NULL,
    `dinner` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_meal_plans_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `plan_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_plan_rate_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `plan_code` VARCHAR(3) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `single_rate` DECIMAL(18, 2) NOT NULL,
    `double_rate` DECIMAL(18, 2) NOT NULL,
    `triple_rate` DECIMAL(18, 2) NULL,
    `quadruple_rate` DECIMAL(18, 2) NULL,
    `extra_adult` DECIMAL(18, 2) NULL,
    `extra_child` DECIMAL(18, 2) NULL,

    UNIQUE INDEX `fo_plan_rate_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `plan_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_room_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `room_type_code` VARCHAR(3) NOT NULL,
    `display_sequence` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `total_rooms` INTEGER NOT NULL,
    `over_booking_pct` DECIMAL(5, 2) NULL,
    `maximum_pax` INTEGER NOT NULL,
    `advance_pct` DECIMAL(5, 2) NULL,
    `cancellation_pct` DECIMAL(5, 2) NULL,
    `retention_charge_pct` DECIMAL(5, 2) NULL,
    `group_count` INTEGER NULL,

    UNIQUE INDEX `fo_room_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `room_type_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_room_rate_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `rate_code` INTEGER NOT NULL,
    `rate_type` VARCHAR(30) NOT NULL,
    `description` VARCHAR(30) NULL,
    `applicable_from` DATE NOT NULL,
    `applicable_to` DATE NOT NULL,
    `currency_code` VARCHAR(3) NOT NULL,
    `room_type` VARCHAR(3) NOT NULL,
    `meal_plan` VARCHAR(3) NOT NULL,
    `single_rate` DECIMAL(18, 2) NOT NULL,
    `dbl_rate` DECIMAL(18, 2) NOT NULL,
    `triple_rate` DECIMAL(18, 2) NULL,
    `quad_rate` DECIMAL(18, 2) NULL,
    `extra_adult` DECIMAL(18, 2) NULL,
    `extra_child` DECIMAL(18, 2) NULL,
    `sr_no` INTEGER NOT NULL,

    UNIQUE INDEX `fo_room_rate_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `sr_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_room_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `room_no` VARCHAR(6) NOT NULL,
    `room_type` VARCHAR(3) NOT NULL,
    `block` VARCHAR(3) NULL,
    `floor` VARCHAR(30) NOT NULL,
    `max_pax` INTEGER NOT NULL,

    UNIQUE INDEX `fo_room_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `room_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_connecting_opposite_rooms` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `relationship_type` VARCHAR(30) NOT NULL,
    `from_room` VARCHAR(6) NOT NULL,
    `to_room` VARCHAR(6) NOT NULL,
    `sr_no` INTEGER NOT NULL,

    UNIQUE INDEX `fo_connecting_opposite_rooms_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `sr_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_room_features` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `fo_room_features_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `description`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_room_wise_features` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `room_no` VARCHAR(6) NOT NULL,
    `feature01` BIT(1) NULL,
    `feature02` BIT(1) NULL,
    `feature03` BIT(1) NULL,
    `feature04` BIT(1) NULL,
    `feature05` BIT(1) NULL,
    `feature06` BIT(1) NULL,
    `feature07` BIT(1) NULL,
    `feature08` BIT(1) NULL,
    `feature09` BIT(1) NULL,
    `feature10` BIT(1) NULL,

    UNIQUE INDEX `fo_room_wise_features_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `room_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_company_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `type` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_company_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_business_sources` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `fo_business_sources_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_market_segments` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `fo_market_segments_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_guest_status` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_guest_status_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_reservation_mode` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `mode_code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `module` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_reservation_mode_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `mode_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_flight_master` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `flight_number` VARCHAR(20) NOT NULL,
    `status` VARCHAR(30) NOT NULL,
    `time` VARCHAR(8) NOT NULL,
    `route_from_to` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_flight_master_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `flight_number`, `status`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_revenue_codes` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `tax_details` VARCHAR(30) NOT NULL,
    `sac_number` INTEGER NOT NULL,

    UNIQUE INDEX `fo_revenue_codes_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_billing_instructions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(60) NOT NULL,

    UNIQUE INDEX `fo_billing_instructions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_outlet_settlements` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `module_outlet` VARCHAR(30) NOT NULL,
    `cash` VARCHAR(30) NOT NULL,
    `upi` VARCHAR(30) NOT NULL,
    `credit_card` VARCHAR(30) NOT NULL,
    `company` VARCHAR(30) NOT NULL,
    `staff` VARCHAR(30) NOT NULL,
    `room_guest` VARCHAR(30) NOT NULL,
    `foreign_exchange` VARCHAR(30) NOT NULL,
    `cheque` VARCHAR(30) NOT NULL,
    `bill_on_hold` VARCHAR(30) NOT NULL,
    `void` VARCHAR(30) NOT NULL,
    `coupons` VARCHAR(30) NOT NULL,
    `complimentary` VARCHAR(30) NOT NULL,
    `sr_no` INTEGER NOT NULL,

    UNIQUE INDEX `fo_outlet_settlements_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `sr_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_pay_modes` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_pay_modes_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_paid_out_reasons` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_paid_out_reasons_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_block_reasons` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_block_reasons_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_vehicle_definition` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `sl_no` INTEGER NOT NULL,
    `make_of_the_vehicle` VARCHAR(20) NOT NULL,
    `model_of_the_vehicle` VARCHAR(20) NOT NULL,

    UNIQUE INDEX `fo_vehicle_definition_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `sl_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_guest_trace` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `trace_name` VARCHAR(50) NOT NULL,
    `department_name` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_guest_trace_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_guest_preferences` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `preference` VARCHAR(30) NOT NULL,
    `sl_no` INTEGER NOT NULL,
    `description` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_guest_preferences_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `preference`, `sl_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_company_profile` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `title` VARCHAR(10) NULL,
    `name` VARCHAR(60) NOT NULL,
    `company_type` VARCHAR(30) NOT NULL,
    `gst_number` VARCHAR(30) NULL,
    `address` VARCHAR(200) NULL,
    `city` VARCHAR(50) NULL,
    `state` VARCHAR(50) NULL,
    `country` VARCHAR(50) NULL,
    `zip` VARCHAR(30) NULL,
    `phone_no` VARCHAR(30) NULL,
    `mobile_no` VARCHAR(30) NULL,
    `fax_no` VARCHAR(30) NULL,
    `email` VARCHAR(200) NULL,
    `web` VARCHAR(30) NULL,
    `contact_title` VARCHAR(10) NULL,
    `contact_name` VARCHAR(30) NULL,
    `contact_designation` VARCHAR(30) NULL,
    `contact_email_id` VARCHAR(200) NULL,
    `contact_mobile_no` VARCHAR(30) NULL,
    `credit_allowed` VARCHAR(30) NOT NULL,
    `credit_days` INTEGER NULL,
    `credit_limit` DECIMAL(18, 2) NULL,
    `currency` VARCHAR(60) NULL,

    UNIQUE INDEX `fo_company_profile_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `name`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_reservations1` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `reservation_number` INTEGER NOT NULL,
    `reference_no` VARCHAR(30) NULL,
    `room_type` VARCHAR(3) NOT NULL,
    `reservation_date` DATE NULL,
    `arrival_date` DATE NOT NULL,
    `arrival_time` VARCHAR(8) NULL,
    `departure_date` DATE NOT NULL,
    `departure_time` VARCHAR(8) NULL,
    `reservation_status` VARCHAR(30) NOT NULL,
    `single_rooms_booked` INTEGER NULL,
    `double_rooms_booked` INTEGER NULL,
    `triple_rooms_booked` INTEGER NULL,
    `quadruple_rooms_booked` INTEGER NULL,
    `main_pax` INTEGER NOT NULL,
    `extra_pax` INTEGER NULL,
    `contact_name` VARCHAR(40) NULL,
    `contact_no` VARCHAR(30) NULL,
    `contact_email_id` VARCHAR(200) NULL,
    `tax_inclusive_exclusive` VARCHAR(30) NOT NULL,
    `rate_type` VARCHAR(30) NOT NULL,
    `discount_pct` DECIMAL(18, 2) NULL,
    `currency_code` VARCHAR(3) NOT NULL,
    `room_rate` DECIMAL(18, 2) NOT NULL,
    `plan_rate` DECIMAL(18, 2) NULL,
    `extra_bed_rate` DECIMAL(18, 2) NULL,
    `advance_amount` DECIMAL(18, 2) NULL,

    UNIQUE INDEX `fo_reservations1_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `reservation_number`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_reservations2` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `reservation_number` INTEGER NOT NULL,
    `guest_title` VARCHAR(10) NULL,
    `last_name` VARCHAR(25) NOT NULL,
    `middle_name` VARCHAR(25) NULL,
    `first_name` VARCHAR(25) NULL,
    `company_name` VARCHAR(60) NULL,
    `nationality` VARCHAR(30) NULL,
    `plan_code` VARCHAR(3) NOT NULL,
    `billing_instructions` VARCHAR(60) NOT NULL,
    `pay_mode` VARCHAR(3) NOT NULL,
    `market_segment_name` VARCHAR(30) NOT NULL,
    `business_source_name` VARCHAR(30) NOT NULL,
    `reservation_mode` VARCHAR(30) NOT NULL,
    `guest_classification` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fo_reservations2_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `reservation_number`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_guest_history1` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `title` VARCHAR(10) NOT NULL,
    `last_name` VARCHAR(25) NOT NULL,
    `middle_name` VARCHAR(25) NULL,
    `first_name` VARCHAR(25) NOT NULL,
    `address` VARCHAR(200) NULL,
    `city` VARCHAR(30) NULL,
    `state` VARCHAR(30) NULL,
    `country` VARCHAR(30) NULL,
    `zipcode` VARCHAR(30) NULL,
    `telephone` VARCHAR(30) NULL,
    `mobile_no` VARCHAR(30) NULL,
    `designation` VARCHAR(30) NULL,
    `nationality` VARCHAR(30) NOT NULL,
    `guest_classification` VARCHAR(30) NOT NULL,
    `gender` VARCHAR(30) NOT NULL,
    `special_instructions` VARCHAR(200) NULL,
    `room_nights` DECIMAL(18, 2) NULL,
    `gst_number` VARCHAR(15) NULL,
    `company_code` VARCHAR(7) NULL,
    `company_name` VARCHAR(45) NULL,
    `company_address` VARCHAR(200) NULL,
    `company_city` VARCHAR(30) NULL,
    `company_state` VARCHAR(30) NULL,
    `company_country` VARCHAR(30) NULL,
    `company_zipcode` VARCHAR(30) NULL,
    `company_telephone` VARCHAR(30) NULL,
    `company_mobile` VARCHAR(30) NULL,
    `company_fax` VARCHAR(30) NULL,
    `company_email` VARCHAR(200) NULL,
    `date_of_anniversary` DATE NULL,
    `smoking` VARCHAR(30) NULL,
    `date_of_birth` DATE NULL,
    `guest_occupation` VARCHAR(30) NULL,
    `spouse_name` VARCHAR(40) NULL,
    `spouse_dob` DATE NULL,
    `spouse_occupation` VARCHAR(30) NULL,

    UNIQUE INDEX `fo_guest_history1_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_guest_history2` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` INTEGER NOT NULL,
    `arrival_date` DATE NOT NULL,
    `departure_date` DATE NOT NULL,
    `room_no` VARCHAR(6) NOT NULL,
    `net_amount` DECIMAL(18, 2) NOT NULL,
    `last_rate` DECIMAL(18, 2) NOT NULL,
    `sr_no` INTEGER NOT NULL,

    UNIQUE INDEX `fo_guest_history2_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`, `sr_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fin_main_heads` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `main_head_code` INTEGER NOT NULL,
    `category` VARCHAR(30) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `fin_main_heads_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `main_head_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fin_sub_heads` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `sub_head_code` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(30) NOT NULL,
    `main_head` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fin_sub_heads_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `sub_head_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fin_chart_of_accounts` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `account_code` VARCHAR(8) NOT NULL,
    `sub_head_name` VARCHAR(30) NOT NULL,
    `ledger_name` VARCHAR(60) NOT NULL,
    `short_name` VARCHAR(20) NOT NULL,
    `currency` VARCHAR(3) NOT NULL,
    `account_type` VARCHAR(30) NOT NULL,
    `gl_type` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fin_chart_of_accounts_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `account_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fin_sub_ledger` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `account_code` VARCHAR(7) NOT NULL,
    `sub_ledger_name` VARCHAR(60) NOT NULL,
    `short_name` VARCHAR(20) NOT NULL,
    `main_ledger_name` VARCHAR(60) NOT NULL,

    UNIQUE INDEX `fin_sub_ledger_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `account_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fin_transaction_types` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `transaction_code` INTEGER NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `book_type` VARCHAR(30) NOT NULL,
    `print_voucher` VARCHAR(30) NOT NULL,
    `particulars_for_each_entry` VARCHAR(30) NOT NULL,
    `particulars_mandatory` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `fin_transaction_types_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `transaction_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fo_room_wise_feature_values` (
    `property_code` VARCHAR(30) NOT NULL,
    `room_no` VARCHAR(6) NOT NULL,
    `feature_name` VARCHAR(80) NOT NULL,
    `value` VARCHAR(2000) NOT NULL,

    PRIMARY KEY (`property_code`, `room_no`, `feature_name`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `fo_meal_plans` ADD CONSTRAINT `fo_meal_plans_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_plan_rate_master` ADD CONSTRAINT `fo_plan_rate_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_plan_rate_master` ADD CONSTRAINT `fo_plan_rate_master_property_code_plan_code_fkey` FOREIGN KEY (`property_code`, `plan_code`) REFERENCES `fo_meal_plans`(`property_code`, `plan_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_types` ADD CONSTRAINT `fo_room_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_rate_master` ADD CONSTRAINT `fo_room_rate_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_rate_master` ADD CONSTRAINT `fo_room_rate_master_property_code_room_type_fkey` FOREIGN KEY (`property_code`, `room_type`) REFERENCES `fo_room_types`(`property_code`, `room_type_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_rate_master` ADD CONSTRAINT `fo_room_rate_master_property_code_meal_plan_fkey` FOREIGN KEY (`property_code`, `meal_plan`) REFERENCES `fo_meal_plans`(`property_code`, `plan_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_master` ADD CONSTRAINT `fo_room_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_master` ADD CONSTRAINT `fo_room_master_property_code_room_type_fkey` FOREIGN KEY (`property_code`, `room_type`) REFERENCES `fo_room_types`(`property_code`, `room_type_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_connecting_opposite_rooms` ADD CONSTRAINT `fo_connecting_opposite_rooms_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_connecting_opposite_rooms` ADD CONSTRAINT `fo_connecting_opposite_rooms_property_code_from_room_fkey` FOREIGN KEY (`property_code`, `from_room`) REFERENCES `fo_room_master`(`property_code`, `room_no`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_connecting_opposite_rooms` ADD CONSTRAINT `fo_connecting_opposite_rooms_property_code_to_room_fkey` FOREIGN KEY (`property_code`, `to_room`) REFERENCES `fo_room_master`(`property_code`, `room_no`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_features` ADD CONSTRAINT `fo_room_features_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_wise_features` ADD CONSTRAINT `fo_room_wise_features_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_wise_features` ADD CONSTRAINT `fo_room_wise_features_property_code_room_no_fkey` FOREIGN KEY (`property_code`, `room_no`) REFERENCES `fo_room_master`(`property_code`, `room_no`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_company_types` ADD CONSTRAINT `fo_company_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_business_sources` ADD CONSTRAINT `fo_business_sources_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_market_segments` ADD CONSTRAINT `fo_market_segments_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_guest_status` ADD CONSTRAINT `fo_guest_status_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservation_mode` ADD CONSTRAINT `fo_reservation_mode_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_flight_master` ADD CONSTRAINT `fo_flight_master_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_revenue_codes` ADD CONSTRAINT `fo_revenue_codes_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_billing_instructions` ADD CONSTRAINT `fo_billing_instructions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_outlet_settlements` ADD CONSTRAINT `fo_outlet_settlements_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_pay_modes` ADD CONSTRAINT `fo_pay_modes_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_paid_out_reasons` ADD CONSTRAINT `fo_paid_out_reasons_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_block_reasons` ADD CONSTRAINT `fo_block_reasons_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_vehicle_definition` ADD CONSTRAINT `fo_vehicle_definition_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_guest_trace` ADD CONSTRAINT `fo_guest_trace_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_guest_preferences` ADD CONSTRAINT `fo_guest_preferences_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_company_profile` ADD CONSTRAINT `fo_company_profile_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations1` ADD CONSTRAINT `fo_reservations1_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations1` ADD CONSTRAINT `fo_reservations1_property_code_room_type_fkey` FOREIGN KEY (`property_code`, `room_type`) REFERENCES `fo_room_types`(`property_code`, `room_type_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_plan_code_fkey` FOREIGN KEY (`property_code`, `plan_code`) REFERENCES `fo_meal_plans`(`property_code`, `plan_code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_pay_mode_fkey` FOREIGN KEY (`property_code`, `pay_mode`) REFERENCES `fo_pay_modes`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_reservation_number_fkey` FOREIGN KEY (`property_code`, `reservation_number`) REFERENCES `fo_reservations1`(`property_code`, `reservation_number`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_guest_history1` ADD CONSTRAINT `fo_guest_history1_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_guest_history2` ADD CONSTRAINT `fo_guest_history2_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_guest_history2` ADD CONSTRAINT `fo_guest_history2_property_code_code_fkey` FOREIGN KEY (`property_code`, `code`) REFERENCES `fo_guest_history1`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fin_main_heads` ADD CONSTRAINT `fin_main_heads_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fin_sub_heads` ADD CONSTRAINT `fin_sub_heads_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fin_chart_of_accounts` ADD CONSTRAINT `fin_chart_of_accounts_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fin_sub_ledger` ADD CONSTRAINT `fin_sub_ledger_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fin_transaction_types` ADD CONSTRAINT `fin_transaction_types_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_room_wise_feature_values` ADD CONSTRAINT `fo_room_wise_feature_values_property_code_room_no_fkey` FOREIGN KEY (`property_code`, `room_no`) REFERENCES `fo_room_wise_features`(`property_code`, `room_no`) ON DELETE CASCADE ON UPDATE CASCADE;
