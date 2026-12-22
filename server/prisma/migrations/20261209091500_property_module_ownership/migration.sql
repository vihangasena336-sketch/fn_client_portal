-- Backfill only module/property pairs that currently own rows. New pairs stay disabled.
INSERT INTO `property_modules` (`property_code`, `module_key`, `enabled`, `version`)
SELECT `required`.`property_code`, `required`.`module_key`, FALSE, 1
FROM (
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_meal_plans`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_plan_rate_master`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_room_types`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_room_rate_master`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_room_master`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_connecting_opposite_rooms`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_room_features`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_room_wise_features`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_company_types`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_business_sources`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_market_segments`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_guest_status`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_reservation_mode`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_flight_master`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_revenue_codes`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_billing_instructions`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_outlet_settlements`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_pay_modes`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_paid_out_reasons`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_block_reasons`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_vehicle_definition`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_guest_trace`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_guest_preferences`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_company_profile`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_reservations1`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_reservations2`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_guest_history1`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_guest_history2`
  UNION
  SELECT DISTINCT `property_code`, 'fin' AS `module_key` FROM `fin_main_heads`
  UNION
  SELECT DISTINCT `property_code`, 'fin' AS `module_key` FROM `fin_sub_heads`
  UNION
  SELECT DISTINCT `property_code`, 'fin' AS `module_key` FROM `fin_chart_of_accounts`
  UNION
  SELECT DISTINCT `property_code`, 'fin' AS `module_key` FROM `fin_sub_ledger`
  UNION
  SELECT DISTINCT `property_code`, 'fin' AS `module_key` FROM `fin_transaction_types`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_locations`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_equipment_categories`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_cost_categories`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_shifts`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_service_types`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_service_rhythms`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_skills`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_employees`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_complaint_priorities`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_complaint_types`
  UNION
  SELECT DISTINCT `property_code`, 'mnt' AS `module_key` FROM `mnt_equipment_master`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_bank_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_branch_code_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_language_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_grade_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_ed_code_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_attendance_code_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_property_attendance_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_category_code_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_employee_master1`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_employee_master2`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_employee_master3`
  UNION
  SELECT DISTINCT `property_code`, 'hr' AS `module_key` FROM `hr_employee_master4`
  UNION
  SELECT DISTINCT `property_code`, 'fo' AS `module_key` FROM `fo_room_wise_feature_values`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_setup_outlets`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_outlet_sessions`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_outlet_order_types`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_link_outlet_sessions`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_link_outlet_order_types`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_nc_departments`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_menu_groups`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_servers`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_touch_screen_groups`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_table_master`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_kitchens`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_open_item_definitions`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_menu_master`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_group_modifiers`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_modifier_master`
  UNION
  SELECT DISTINCT `property_code`, 'pos' AS `module_key` FROM `pos_link_items_groups`
  UNION
  SELECT DISTINCT `property_code`, 'acr' AS `module_key` FROM `acr_company_types`
  UNION
  SELECT DISTINCT `property_code`, 'acr' AS `module_key` FROM `acr_aging_details`
  UNION
  SELECT DISTINCT `property_code`, 'acr' AS `module_key` FROM `acr_collection_executives`
  UNION
  SELECT DISTINCT `property_code`, 'acr' AS `module_key` FROM `acr_company_profiles`
  UNION
  SELECT DISTINCT `property_code`, 'acr' AS `module_key` FROM `acr_opening_balances`
  UNION
  SELECT DISTINCT `property_code`, 'hk' AS `module_key` FROM `hk_house_keeping_staff`
  UNION
  SELECT DISTINCT `property_code`, 'hk' AS `module_key` FROM `hk_laundry_service_types`
  UNION
  SELECT DISTINCT `property_code`, 'hk' AS `module_key` FROM `hk_laundry_rate_types`
  UNION
  SELECT DISTINCT `property_code`, 'hk' AS `module_key` FROM `hk_laundry_item_master`
  UNION
  SELECT DISTINCT `property_code`, 'hk' AS `module_key` FROM `hk_laundry_rate_master`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_banquet_block_reasons`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_floor`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_item_type`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_pos_menu_groups`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_reservation_status`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_banquet_menu_groups`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_category`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_sub_category`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_equipment_master`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_associated_room`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_function_room_features`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_function_room_setup_style`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_cancellation_policy`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_function_room_1`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_function_room_2`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_function_room_3`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_function_room_4`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_event_types`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_banquet_menu_master`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_item_classification`
  UNION
  SELECT DISTINCT `property_code`, 'bqt' AS `module_key` FROM `bqt_service_managers`
  UNION
  SELECT DISTINCT `property_code`, 'mm' AS `module_key` FROM `mm_stores_creation`
  UNION
  SELECT DISTINCT `property_code`, 'mm' AS `module_key` FROM `mm_item_groups`
  UNION
  SELECT DISTINCT `property_code`, 'mm' AS `module_key` FROM `mm_item_locations`
  UNION
  SELECT DISTINCT `property_code`, 'mm' AS `module_key` FROM `mm_inventory_master`
  UNION
  SELECT DISTINCT `property_code`, 'mm' AS `module_key` FROM `mm_terms_of_payment`
  UNION
  SELECT DISTINCT `property_code`, 'mm' AS `module_key` FROM `mm_vendor_master`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_property_details`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_auto_email`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_departments`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_cost_centers`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_designations`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_uom`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_reason_codes`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_currencies`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_exchange_rates`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_tax_codes`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_tax_structures`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_credit_cards`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_religions`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_occupations`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_upi_mode`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_user_creation_1`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_user_creation_2`
  UNION
  SELECT DISTINCT `property_code`, 'gs' AS `module_key` FROM `gs_tax_structure_rates`
) AS `required`
LEFT JOIN `property_modules` AS `existing`
  ON `existing`.`property_code` = `required`.`property_code`
  AND `existing`.`module_key` = `required`.`module_key`
WHERE `existing`.`property_code` IS NULL;

ALTER TABLE `fo_meal_plans`
  DROP FOREIGN KEY `fo_meal_plans_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_meal_plans_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_meal_plans_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_plan_rate_master`
  DROP FOREIGN KEY `fo_plan_rate_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_plan_rate_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_plan_rate_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_room_types`
  DROP FOREIGN KEY `fo_room_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_room_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_room_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_room_rate_master`
  DROP FOREIGN KEY `fo_room_rate_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_room_rate_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_room_rate_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_room_master`
  DROP FOREIGN KEY `fo_room_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_room_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_room_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_connecting_opposite_rooms`
  DROP FOREIGN KEY `fo_connecting_opposite_rooms_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_connecting_opposite_rooms_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_connecting_opposite_rooms_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_room_features`
  DROP FOREIGN KEY `fo_room_features_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_room_features_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_room_features_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_room_wise_features`
  DROP FOREIGN KEY `fo_room_wise_features_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_room_wise_features_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_room_wise_features_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_company_types`
  DROP FOREIGN KEY `fo_company_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_company_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_company_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_business_sources`
  DROP FOREIGN KEY `fo_business_sources_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_business_sources_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_business_sources_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_market_segments`
  DROP FOREIGN KEY `fo_market_segments_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_market_segments_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_market_segments_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_guest_status`
  DROP FOREIGN KEY `fo_guest_status_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_guest_status_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_guest_status_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_reservation_mode`
  DROP FOREIGN KEY `fo_reservation_mode_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_reservation_mode_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_reservation_mode_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_flight_master`
  DROP FOREIGN KEY `fo_flight_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_flight_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_flight_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_revenue_codes`
  DROP FOREIGN KEY `fo_revenue_codes_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_revenue_codes_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_revenue_codes_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_billing_instructions`
  DROP FOREIGN KEY `fo_billing_instructions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_billing_instructions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_billing_instructions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_outlet_settlements`
  DROP FOREIGN KEY `fo_outlet_settlements_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_outlet_settlements_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_outlet_settlements_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_pay_modes`
  DROP FOREIGN KEY `fo_pay_modes_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_pay_modes_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_pay_modes_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_paid_out_reasons`
  DROP FOREIGN KEY `fo_paid_out_reasons_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_paid_out_reasons_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_paid_out_reasons_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_block_reasons`
  DROP FOREIGN KEY `fo_block_reasons_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_block_reasons_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_block_reasons_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_vehicle_definition`
  DROP FOREIGN KEY `fo_vehicle_definition_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_vehicle_definition_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_vehicle_definition_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_guest_trace`
  DROP FOREIGN KEY `fo_guest_trace_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_guest_trace_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_guest_trace_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_guest_preferences`
  DROP FOREIGN KEY `fo_guest_preferences_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_guest_preferences_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_guest_preferences_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_company_profile`
  DROP FOREIGN KEY `fo_company_profile_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_company_profile_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_company_profile_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_reservations1`
  DROP FOREIGN KEY `fo_reservations1_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_reservations1_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_reservations1_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_reservations2`
  DROP FOREIGN KEY `fo_reservations2_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_reservations2_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_reservations2_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_guest_history1`
  DROP FOREIGN KEY `fo_guest_history1_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_guest_history1_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_guest_history1_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_guest_history2`
  DROP FOREIGN KEY `fo_guest_history2_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_guest_history2_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_guest_history2_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fin_main_heads`
  DROP FOREIGN KEY `fin_main_heads_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fin',
  ADD INDEX `fin_main_heads_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fin_main_heads_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fin_sub_heads`
  DROP FOREIGN KEY `fin_sub_heads_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fin',
  ADD INDEX `fin_sub_heads_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fin_sub_heads_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fin_chart_of_accounts`
  DROP FOREIGN KEY `fin_chart_of_accounts_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fin',
  ADD INDEX `fin_chart_of_accounts_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fin_chart_of_accounts_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fin_sub_ledger`
  DROP FOREIGN KEY `fin_sub_ledger_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fin',
  ADD INDEX `fin_sub_ledger_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fin_sub_ledger_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fin_transaction_types`
  DROP FOREIGN KEY `fin_transaction_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fin',
  ADD INDEX `fin_transaction_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fin_transaction_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_locations`
  DROP FOREIGN KEY `mnt_locations_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_locations_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_locations_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_equipment_categories`
  DROP FOREIGN KEY `mnt_equipment_categories_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_equipment_categories_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_equipment_categories_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_cost_categories`
  DROP FOREIGN KEY `mnt_cost_categories_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_cost_categories_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_cost_categories_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_shifts`
  DROP FOREIGN KEY `mnt_shifts_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_shifts_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_shifts_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_service_types`
  DROP FOREIGN KEY `mnt_service_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_service_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_service_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_service_rhythms`
  DROP FOREIGN KEY `mnt_service_rhythms_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_service_rhythms_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_service_rhythms_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_skills`
  DROP FOREIGN KEY `mnt_skills_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_skills_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_skills_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_employees`
  DROP FOREIGN KEY `mnt_employees_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_employees_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_employees_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_complaint_priorities`
  DROP FOREIGN KEY `mnt_complaint_priorities_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_complaint_priorities_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_complaint_priorities_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_complaint_types`
  DROP FOREIGN KEY `mnt_complaint_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_complaint_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_complaint_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mnt_equipment_master`
  DROP FOREIGN KEY `mnt_equipment_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mnt',
  ADD INDEX `mnt_equipment_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mnt_equipment_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_bank_definitions`
  DROP FOREIGN KEY `hr_bank_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_bank_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_bank_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_branch_code_definitions`
  DROP FOREIGN KEY `hr_branch_code_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_branch_code_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_branch_code_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_language_definitions`
  DROP FOREIGN KEY `hr_language_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_language_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_language_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_grade_definitions`
  DROP FOREIGN KEY `hr_grade_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_grade_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_grade_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_ed_code_definitions`
  DROP FOREIGN KEY `hr_ed_code_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_ed_code_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_ed_code_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_attendance_code_definitions`
  DROP FOREIGN KEY `hr_attendance_code_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_attendance_code_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_attendance_code_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_property_attendance_definitions`
  DROP FOREIGN KEY `hr_property_attendance_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_property_attendance_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_property_attendance_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_category_code_definitions`
  DROP FOREIGN KEY `hr_category_code_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_category_code_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_category_code_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_employee_master1`
  DROP FOREIGN KEY `hr_employee_master1_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_employee_master1_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_employee_master1_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_employee_master2`
  DROP FOREIGN KEY `hr_employee_master2_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_employee_master2_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_employee_master2_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_employee_master3`
  DROP FOREIGN KEY `hr_employee_master3_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_employee_master3_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_employee_master3_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hr_employee_master4`
  DROP FOREIGN KEY `hr_employee_master4_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hr',
  ADD INDEX `hr_employee_master4_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hr_employee_master4_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `fo_room_wise_feature_values`
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'fo',
  ADD INDEX `fo_room_wise_feature_values_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `fo_room_wise_feature_values_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_setup_outlets`
  DROP FOREIGN KEY `pos_setup_outlets_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_setup_outlets_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_setup_outlets_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_outlet_sessions`
  DROP FOREIGN KEY `pos_outlet_sessions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_outlet_sessions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_outlet_sessions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_outlet_order_types`
  DROP FOREIGN KEY `pos_outlet_order_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_outlet_order_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_outlet_order_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_link_outlet_sessions`
  DROP FOREIGN KEY `pos_link_outlet_sessions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_link_outlet_sessions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_link_outlet_sessions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_link_outlet_order_types`
  DROP FOREIGN KEY `pos_link_outlet_order_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_link_outlet_order_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_link_outlet_order_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_nc_departments`
  DROP FOREIGN KEY `pos_nc_departments_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_nc_departments_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_nc_departments_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_menu_groups`
  DROP FOREIGN KEY `pos_menu_groups_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_menu_groups_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_menu_groups_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_servers`
  DROP FOREIGN KEY `pos_servers_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_servers_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_servers_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_touch_screen_groups`
  DROP FOREIGN KEY `pos_touch_screen_groups_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_touch_screen_groups_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_touch_screen_groups_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_table_master`
  DROP FOREIGN KEY `pos_table_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_table_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_table_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_kitchens`
  DROP FOREIGN KEY `pos_kitchens_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_kitchens_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_kitchens_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_open_item_definitions`
  DROP FOREIGN KEY `pos_open_item_definitions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_open_item_definitions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_open_item_definitions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_menu_master`
  DROP FOREIGN KEY `pos_menu_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_menu_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_menu_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_group_modifiers`
  DROP FOREIGN KEY `pos_group_modifiers_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_group_modifiers_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_group_modifiers_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_modifier_master`
  DROP FOREIGN KEY `pos_modifier_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_modifier_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_modifier_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pos_link_items_groups`
  DROP FOREIGN KEY `pos_link_items_groups_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'pos',
  ADD INDEX `pos_link_items_groups_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `pos_link_items_groups_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `acr_company_types`
  DROP FOREIGN KEY `acr_company_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'acr',
  ADD INDEX `acr_company_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `acr_company_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `acr_aging_details`
  DROP FOREIGN KEY `acr_aging_details_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'acr',
  ADD INDEX `acr_aging_details_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `acr_aging_details_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `acr_collection_executives`
  DROP FOREIGN KEY `acr_collection_executives_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'acr',
  ADD INDEX `acr_collection_executives_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `acr_collection_executives_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `acr_company_profiles`
  DROP FOREIGN KEY `acr_company_profiles_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'acr',
  ADD INDEX `acr_company_profiles_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `acr_company_profiles_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `acr_opening_balances`
  DROP FOREIGN KEY `acr_opening_balances_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'acr',
  ADD INDEX `acr_opening_balances_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `acr_opening_balances_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hk_house_keeping_staff`
  DROP FOREIGN KEY `hk_house_keeping_staff_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hk',
  ADD INDEX `hk_house_keeping_staff_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hk_house_keeping_staff_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hk_laundry_service_types`
  DROP FOREIGN KEY `hk_laundry_service_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hk',
  ADD INDEX `hk_laundry_service_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hk_laundry_service_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hk_laundry_rate_types`
  DROP FOREIGN KEY `hk_laundry_rate_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hk',
  ADD INDEX `hk_laundry_rate_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hk_laundry_rate_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hk_laundry_item_master`
  DROP FOREIGN KEY `hk_laundry_item_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hk',
  ADD INDEX `hk_laundry_item_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hk_laundry_item_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `hk_laundry_rate_master`
  DROP FOREIGN KEY `hk_laundry_rate_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'hk',
  ADD INDEX `hk_laundry_rate_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `hk_laundry_rate_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_banquet_block_reasons`
  DROP FOREIGN KEY `bqt_banquet_block_reasons_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_banquet_block_reasons_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_banquet_block_reasons_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_floor`
  DROP FOREIGN KEY `bqt_floor_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_floor_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_floor_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_item_type`
  DROP FOREIGN KEY `bqt_item_type_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_item_type_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_item_type_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_pos_menu_groups`
  DROP FOREIGN KEY `bqt_pos_menu_groups_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_pos_menu_groups_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_pos_menu_groups_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_reservation_status`
  DROP FOREIGN KEY `bqt_reservation_status_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_reservation_status_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_reservation_status_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_banquet_menu_groups`
  DROP FOREIGN KEY `bqt_banquet_menu_groups_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_banquet_menu_groups_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_banquet_menu_groups_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_category`
  DROP FOREIGN KEY `bqt_category_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_category_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_category_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_sub_category`
  DROP FOREIGN KEY `bqt_sub_category_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_sub_category_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_sub_category_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_equipment_master`
  DROP FOREIGN KEY `bqt_equipment_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_equipment_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_equipment_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_associated_room`
  DROP FOREIGN KEY `bqt_associated_room_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_associated_room_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_associated_room_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_function_room_features`
  DROP FOREIGN KEY `bqt_function_room_features_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_function_room_features_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_function_room_features_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_function_room_setup_style`
  DROP FOREIGN KEY `bqt_function_room_setup_style_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_function_room_setup_style_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_function_room_setup_style_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_cancellation_policy`
  DROP FOREIGN KEY `bqt_cancellation_policy_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_cancellation_policy_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_cancellation_policy_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_function_room_1`
  DROP FOREIGN KEY `bqt_function_room_1_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_function_room_1_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_function_room_1_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_function_room_2`
  DROP FOREIGN KEY `bqt_function_room_2_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_function_room_2_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_function_room_2_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_function_room_3`
  DROP FOREIGN KEY `bqt_function_room_3_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_function_room_3_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_function_room_3_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_function_room_4`
  DROP FOREIGN KEY `bqt_function_room_4_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_function_room_4_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_function_room_4_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_event_types`
  DROP FOREIGN KEY `bqt_event_types_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_event_types_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_event_types_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_banquet_menu_master`
  DROP FOREIGN KEY `bqt_banquet_menu_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_banquet_menu_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_banquet_menu_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_item_classification`
  DROP FOREIGN KEY `bqt_item_classification_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_item_classification_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_item_classification_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `bqt_service_managers`
  DROP FOREIGN KEY `bqt_service_managers_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'bqt',
  ADD INDEX `bqt_service_managers_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `bqt_service_managers_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mm_stores_creation`
  DROP FOREIGN KEY `mm_stores_creation_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mm',
  ADD INDEX `mm_stores_creation_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mm_stores_creation_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mm_item_groups`
  DROP FOREIGN KEY `mm_item_groups_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mm',
  ADD INDEX `mm_item_groups_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mm_item_groups_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mm_item_locations`
  DROP FOREIGN KEY `mm_item_locations_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mm',
  ADD INDEX `mm_item_locations_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mm_item_locations_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mm_inventory_master`
  DROP FOREIGN KEY `mm_inventory_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mm',
  ADD INDEX `mm_inventory_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mm_inventory_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mm_terms_of_payment`
  DROP FOREIGN KEY `mm_terms_of_payment_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mm',
  ADD INDEX `mm_terms_of_payment_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mm_terms_of_payment_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `mm_vendor_master`
  DROP FOREIGN KEY `mm_vendor_master_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'mm',
  ADD INDEX `mm_vendor_master_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `mm_vendor_master_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_property_details`
  DROP FOREIGN KEY `gs_property_details_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_property_details_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_property_details_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_auto_email`
  DROP FOREIGN KEY `gs_auto_email_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_auto_email_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_auto_email_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_departments`
  DROP FOREIGN KEY `gs_departments_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_departments_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_departments_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_cost_centers`
  DROP FOREIGN KEY `gs_cost_centers_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_cost_centers_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_cost_centers_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_designations`
  DROP FOREIGN KEY `gs_designations_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_designations_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_designations_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_uom`
  DROP FOREIGN KEY `gs_uom_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_uom_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_uom_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_reason_codes`
  DROP FOREIGN KEY `gs_reason_codes_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_reason_codes_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_reason_codes_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_currencies`
  DROP FOREIGN KEY `gs_currencies_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_currencies_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_currencies_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_exchange_rates`
  DROP FOREIGN KEY `gs_exchange_rates_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_exchange_rates_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_exchange_rates_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_tax_codes`
  DROP FOREIGN KEY `gs_tax_codes_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_tax_codes_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_tax_codes_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_tax_structures`
  DROP FOREIGN KEY `gs_tax_structures_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_tax_structures_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_tax_structures_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_credit_cards`
  DROP FOREIGN KEY `gs_credit_cards_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_credit_cards_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_credit_cards_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_religions`
  DROP FOREIGN KEY `gs_religions_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_religions_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_religions_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_occupations`
  DROP FOREIGN KEY `gs_occupations_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_occupations_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_occupations_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_upi_mode`
  DROP FOREIGN KEY `gs_upi_mode_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_upi_mode_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_upi_mode_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_user_creation_1`
  DROP FOREIGN KEY `gs_user_creation_1_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_user_creation_1_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_user_creation_1_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_user_creation_2`
  DROP FOREIGN KEY `gs_user_creation_2_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_user_creation_2_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_user_creation_2_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `gs_tax_structure_rates`
  DROP FOREIGN KEY `gs_tax_structure_rates_property_code_fkey`,
  ADD COLUMN `module_key` ENUM('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt') NOT NULL DEFAULT 'gs',
  ADD INDEX `gs_tax_structure_rates_property_code_module_key_idx` (`property_code`, `module_key`),
  ADD CONSTRAINT `gs_tax_structure_rates_property_module_fkey` FOREIGN KEY (`property_code`, `module_key`) REFERENCES `property_modules` (`property_code`, `module_key`) ON DELETE CASCADE ON UPDATE CASCADE;
