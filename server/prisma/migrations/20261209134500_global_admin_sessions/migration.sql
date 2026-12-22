ALTER TABLE `api_sessions`
    DROP FOREIGN KEY `api_sessions_property_code_fkey`;

ALTER TABLE `api_sessions`
    MODIFY COLUMN `property_code` VARCHAR(30) NULL;

ALTER TABLE `api_sessions`
    ADD CONSTRAINT `api_sessions_property_code_fkey`
    FOREIGN KEY (`property_code`)
    REFERENCES `properties`(`property_code`)
    ON DELETE CASCADE ON UPDATE CASCADE;
