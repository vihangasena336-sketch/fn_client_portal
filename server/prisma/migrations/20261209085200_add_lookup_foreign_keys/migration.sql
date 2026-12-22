-- CreateIndex
CREATE UNIQUE INDEX `fo_business_src_prop_name_key` ON `fo_business_sources`(`property_code`, `name`);

-- CreateIndex
CREATE UNIQUE INDEX `fo_market_segment_prop_name_key` ON `fo_market_segments`(`property_code`, `name`);

-- CreateIndex
CREATE UNIQUE INDEX `fo_reservation_mode_prop_name_key` ON `fo_reservation_mode`(`property_code`, `name`);

-- CreateIndex
CREATE UNIQUE INDEX `fo_billing_instructions_prop_desc_key` ON `fo_billing_instructions`(`property_code`, `description`);

-- CreateIndex
CREATE UNIQUE INDEX `bqt_subcat_parent_name_key` ON `bqt_sub_category`(`property_code`, `category`, `sub_category_name`);

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_billing_instructions_fkey` FOREIGN KEY (`property_code`, `billing_instructions`) REFERENCES `fo_billing_instructions`(`property_code`, `description`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_market_segment_name_fkey` FOREIGN KEY (`property_code`, `market_segment_name`) REFERENCES `fo_market_segments`(`property_code`, `name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_business_source_name_fkey` FOREIGN KEY (`property_code`, `business_source_name`) REFERENCES `fo_business_sources`(`property_code`, `name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fo_reservations2` ADD CONSTRAINT `fo_reservations2_property_code_reservation_mode_fkey` FOREIGN KEY (`property_code`, `reservation_mode`) REFERENCES `fo_reservation_mode`(`property_code`, `name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_sub_category` ADD CONSTRAINT `bqt_subcategory_category_fkey` FOREIGN KEY (`property_code`, `category`) REFERENCES `bqt_category`(`property_code`, `category_name`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bqt_equipment_master` ADD CONSTRAINT `bqt_equipment_subcategory_fkey` FOREIGN KEY (`property_code`, `category`, `sub_category_name`) REFERENCES `bqt_sub_category`(`property_code`, `category`, `sub_category_name`) ON DELETE RESTRICT ON UPDATE CASCADE;
