-- CreateTable
CREATE TABLE `hr_bank_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `address_1` VARCHAR(30) NOT NULL,
    `address_2` VARCHAR(30) NULL,
    `city` VARCHAR(30) NOT NULL,
    `state` VARCHAR(30) NOT NULL,
    `zip_code` VARCHAR(30) NOT NULL,
    `country` VARCHAR(30) NOT NULL,
    `telephone_1` VARCHAR(15) NOT NULL,
    `telephone_2` VARCHAR(15) NULL,
    `fax` VARCHAR(30) NULL,
    `email` VARCHAR(200) NULL,

    UNIQUE INDEX `hr_bank_definitions_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hr_bank_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_branch_code_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `bank_code` VARCHAR(3) NOT NULL,
    `branch_code` VARCHAR(3) NOT NULL,
    `branch_name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `address_1` VARCHAR(30) NOT NULL,
    `address_2` VARCHAR(30) NULL,
    `city` VARCHAR(30) NOT NULL,
    `state` VARCHAR(30) NOT NULL,
    `zip_code` VARCHAR(30) NOT NULL,
    `country` VARCHAR(30) NOT NULL,
    `telephone_1` VARCHAR(15) NOT NULL,
    `telephone_2` VARCHAR(15) NULL,
    `fax` VARCHAR(30) NULL,
    `email` VARCHAR(200) NULL,

    UNIQUE INDEX `hr_branch_code_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `bank_code`, `branch_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_language_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `hr_language_definitions_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `hr_language_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_grade_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `hr_grade_definitions_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `hr_grade_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_ed_code_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `ed_type` VARCHAR(30) NOT NULL,
    `print_sequence` INTEGER NOT NULL,
    `employer` VARCHAR(20) NULL,

    UNIQUE INDEX `hr_ed_code_definitions_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hr_ed_code_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_attendance_code_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `description` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,

    UNIQUE INDEX `hr_attendance_code_definitions_property_code_description_key`(`property_code`, `description`),
    UNIQUE INDEX `hr_attendance_code_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_property_attendance_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `code` VARCHAR(3) NOT NULL,
    `leave_code` VARCHAR(30) NOT NULL,
    `consider_paid_days` VARCHAR(30) NOT NULL,
    `hourly_flag` VARCHAR(30) NOT NULL,
    `is_it_workday` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `hr_property_attendance_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_category_code_definitions` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `category_code` VARCHAR(10) NOT NULL,
    `calculation_method` VARCHAR(30) NOT NULL,
    `name` VARCHAR(30) NOT NULL,
    `short_name` VARCHAR(10) NOT NULL,
    `take_home` DECIMAL(5, 2) NOT NULL,
    `work_hours` DECIMAL(5, 2) NOT NULL,
    `round_off_type` VARCHAR(30) NOT NULL,
    `round_off_amount` DECIMAL(5, 2) NOT NULL,

    UNIQUE INDEX `hr_category_code_definitions_property_code_name_key`(`property_code`, `name`),
    UNIQUE INDEX `hr_category_code_definitions_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `category_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_employee_master1` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `employee_id` INTEGER NOT NULL,
    `title` VARCHAR(10) NOT NULL,
    `last_name` VARCHAR(30) NOT NULL,
    `middle_name` VARCHAR(30) NULL,
    `first_name` VARCHAR(30) NOT NULL,
    `date_of_birth` DATE NOT NULL,
    `birth_place` VARCHAR(30) NULL,
    `father_name` VARCHAR(40) NULL,
    `gender` VARCHAR(30) NOT NULL,
    `marital_status` VARCHAR(30) NOT NULL,
    `height_in_cm` INTEGER NULL,
    `weight_in_kg` DECIMAL(8, 2) NULL,
    `nationality` VARCHAR(30) NOT NULL,
    `religion` VARCHAR(30) NULL,
    `caste` VARCHAR(40) NULL,
    `sub_caste` VARCHAR(30) NULL,
    `residential_address_1` VARCHAR(30) NOT NULL,
    `residential_address_2` VARCHAR(30) NULL,
    `residential_city` VARCHAR(30) NOT NULL,
    `residential_state` VARCHAR(30) NOT NULL,
    `residential_country` VARCHAR(30) NOT NULL,
    `residential_pin_code` VARCHAR(15) NOT NULL,
    `residential_telephone` VARCHAR(15) NULL,
    `residential_email_id` VARCHAR(100) NULL,
    `residential_mobile` VARCHAR(30) NOT NULL,
    `permanent_address_1` VARCHAR(30) NULL,
    `permanent_address_2` VARCHAR(30) NULL,
    `permanent_city` VARCHAR(30) NULL,
    `permanent_state` VARCHAR(30) NULL,
    `permanent_country` VARCHAR(30) NULL,
    `permanent_pin_code` VARCHAR(15) NULL,
    `permanent_telephone` VARCHAR(15) NULL,
    `permanent_email_id` VARCHAR(100) NULL,
    `additional_info` VARCHAR(100) NULL,

    UNIQUE INDEX `hr_employee_master1_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `employee_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_employee_master2` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `employee_id` INTEGER NOT NULL,
    `date_of_joining` DATE NOT NULL,
    `on_contract` VARCHAR(30) NOT NULL,
    `date_of_probation` DATE NULL,
    `date_of_confirmation` DATE NULL,
    `pay_mode` VARCHAR(30) NOT NULL,
    `bank_name` VARCHAR(30) NULL,
    `branch_name` VARCHAR(30) NULL,
    `account` VARCHAR(40) NULL,
    `blood_group` VARCHAR(30) NULL,

    UNIQUE INDEX `hr_employee_master2_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `employee_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_employee_master3` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `employee_id` INTEGER NOT NULL,
    `designation` VARCHAR(30) NOT NULL,
    `grade` VARCHAR(30) NOT NULL,
    `department` VARCHAR(30) NOT NULL,
    `cost_center` VARCHAR(30) NOT NULL,
    `category` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `hr_employee_master3_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `employee_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hr_employee_master4` (
    `property_code` VARCHAR(30) NOT NULL,
    `row_index` INTEGER NOT NULL,
    `employee_code` INTEGER NOT NULL,
    `ed_code` VARCHAR(3) NOT NULL,
    `fixed_amount` DECIMAL(18, 2) NOT NULL,

    UNIQUE INDEX `hr_employee_master4_property_code_row_index_key`(`property_code`, `row_index`),
    PRIMARY KEY (`property_code`, `employee_code`, `ed_code`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `hr_bank_definitions` ADD CONSTRAINT `hr_bank_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_branch_code_definitions` ADD CONSTRAINT `hr_branch_code_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_branch_code_definitions` ADD CONSTRAINT `hr_branch_code_definitions_property_code_bank_code_fkey` FOREIGN KEY (`property_code`, `bank_code`) REFERENCES `hr_bank_definitions`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_language_definitions` ADD CONSTRAINT `hr_language_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_grade_definitions` ADD CONSTRAINT `hr_grade_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_ed_code_definitions` ADD CONSTRAINT `hr_ed_code_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_attendance_code_definitions` ADD CONSTRAINT `hr_attendance_code_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_property_attendance_definitions` ADD CONSTRAINT `hr_property_attendance_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_property_attendance_definitions` ADD CONSTRAINT `hr_property_attendance_definitions_property_code_code_fkey` FOREIGN KEY (`property_code`, `code`) REFERENCES `hr_attendance_code_definitions`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_category_code_definitions` ADD CONSTRAINT `hr_category_code_definitions_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master1` ADD CONSTRAINT `hr_employee_master1_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master2` ADD CONSTRAINT `hr_employee_master2_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master2` ADD CONSTRAINT `hr_employee_master2_property_code_employee_id_fkey` FOREIGN KEY (`property_code`, `employee_id`) REFERENCES `hr_employee_master1`(`property_code`, `employee_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master2` ADD CONSTRAINT `hr_employee_master2_property_code_bank_name_fkey` FOREIGN KEY (`property_code`, `bank_name`) REFERENCES `hr_bank_definitions`(`property_code`, `name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master3` ADD CONSTRAINT `hr_employee_master3_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master3` ADD CONSTRAINT `hr_employee_master3_property_code_employee_id_fkey` FOREIGN KEY (`property_code`, `employee_id`) REFERENCES `hr_employee_master1`(`property_code`, `employee_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master3` ADD CONSTRAINT `hr_employee_master3_property_code_grade_fkey` FOREIGN KEY (`property_code`, `grade`) REFERENCES `hr_grade_definitions`(`property_code`, `description`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master3` ADD CONSTRAINT `hr_employee_master3_property_code_category_fkey` FOREIGN KEY (`property_code`, `category`) REFERENCES `hr_category_code_definitions`(`property_code`, `name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master4` ADD CONSTRAINT `hr_employee_master4_property_code_fkey` FOREIGN KEY (`property_code`) REFERENCES `properties`(`property_code`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master4` ADD CONSTRAINT `hr_employee_master4_property_code_employee_code_fkey` FOREIGN KEY (`property_code`, `employee_code`) REFERENCES `hr_employee_master1`(`property_code`, `employee_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `hr_employee_master4` ADD CONSTRAINT `hr_employee_master4_property_code_ed_code_fkey` FOREIGN KEY (`property_code`, `ed_code`) REFERENCES `hr_ed_code_definitions`(`property_code`, `code`) ON DELETE RESTRICT ON UPDATE CASCADE;
