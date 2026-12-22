-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "ModuleKey" AS ENUM ('gs', 'fo', 'pos', 'acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ids_admin', 'property_user');

-- CreateTable
CREATE TABLE "properties" (
    "property_code" VARCHAR(30) NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "edition" VARCHAR(30),
    "activation_expires_at" DATE,
    "fo_room_limit" INTEGER,
    "pos_outlet_limit" INTEGER,
    "bqt_venue_limit" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "properties_pkey" PRIMARY KEY ("property_code")
);

-- CreateTable
CREATE TABLE "property_modules" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "property_modules_pkey" PRIMARY KEY ("property_code","module_key")
);

-- CreateTable
CREATE TABLE "module_screens" (
    "module_key" "ModuleKey" NOT NULL,
    "screen_key" VARCHAR(80) NOT NULL,
    "display_name" VARCHAR(100) NOT NULL,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "module_screens_pkey" PRIMARY KEY ("module_key","screen_key")
);

-- CreateTable
CREATE TABLE "module_rows" (
    "id" CHAR(36) NOT NULL,
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL,
    "screen_key" VARCHAR(80) NOT NULL,
    "row_index" INTEGER NOT NULL,
    "data" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "module_rows_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "api_sessions" (
    "id" CHAR(36) NOT NULL,
    "token_hash" CHAR(64) NOT NULL,
    "property_code" VARCHAR(30),
    "user_id" CHAR(36),
    "property_user_id" CHAR(36),
    "expires_at" TIMESTAMPTZ(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "api_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app_users" (
    "id" CHAR(36) NOT NULL,
    "property_code" VARCHAR(30),
    "username_scope" VARCHAR(32) NOT NULL,
    "username" VARCHAR(40) NOT NULL,
    "password_hash" VARCHAR(200) NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'property_user',
    "first_name" VARCHAR(40),
    "last_name" VARCHAR(40),
    "designation" VARCHAR(40),
    "blocked" BOOLEAN NOT NULL DEFAULT false,
    "restricted_at" DATE,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "app_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app_user_modules" (
    "user_id" CHAR(36) NOT NULL,
    "module_key" "ModuleKey" NOT NULL,

    CONSTRAINT "app_user_modules_pkey" PRIMARY KEY ("user_id","module_key")
);

-- CreateTable
CREATE TABLE "property_screen_states" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL,
    "screen_key" VARCHAR(80) NOT NULL,
    "not_applicable" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "property_screen_states_pkey" PRIMARY KEY ("property_code","module_key","screen_key")
);

-- CreateTable
CREATE TABLE "fo_meal_plans" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "plan_code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "breakfast" VARCHAR(30) NOT NULL,
    "lunch" VARCHAR(30) NOT NULL,
    "dinner" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_meal_plans_pkey" PRIMARY KEY ("property_code","plan_code")
);

-- CreateTable
CREATE TABLE "fo_plan_rate_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "plan_code" VARCHAR(3) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "single_rate" DECIMAL(18,2) NOT NULL,
    "double_rate" DECIMAL(18,2) NOT NULL,
    "triple_rate" DECIMAL(18,2),
    "quadruple_rate" DECIMAL(18,2),
    "extra_adult" DECIMAL(18,2),
    "extra_child" DECIMAL(18,2),

    CONSTRAINT "fo_plan_rate_master_pkey" PRIMARY KEY ("property_code","plan_code")
);

-- CreateTable
CREATE TABLE "fo_room_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "room_type_code" VARCHAR(3) NOT NULL,
    "display_sequence" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "total_rooms" INTEGER NOT NULL,
    "over_booking_pct" DECIMAL(5,2),
    "maximum_pax" INTEGER NOT NULL,
    "advance_pct" DECIMAL(5,2),
    "cancellation_pct" DECIMAL(5,2),
    "retention_charge_pct" DECIMAL(5,2),
    "group_count" INTEGER,

    CONSTRAINT "fo_room_types_pkey" PRIMARY KEY ("property_code","room_type_code")
);

-- CreateTable
CREATE TABLE "fo_room_rate_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "rate_code" INTEGER NOT NULL,
    "rate_type" VARCHAR(30) NOT NULL,
    "description" VARCHAR(30),
    "applicable_from" DATE NOT NULL,
    "applicable_to" DATE NOT NULL,
    "currency_code" VARCHAR(3) NOT NULL,
    "room_type" VARCHAR(3) NOT NULL,
    "meal_plan" VARCHAR(3) NOT NULL,
    "single_rate" DECIMAL(18,2) NOT NULL,
    "dbl_rate" DECIMAL(18,2) NOT NULL,
    "triple_rate" DECIMAL(18,2),
    "quad_rate" DECIMAL(18,2),
    "extra_adult" DECIMAL(18,2),
    "extra_child" DECIMAL(18,2),
    "sr_no" INTEGER NOT NULL,

    CONSTRAINT "fo_room_rate_master_pkey" PRIMARY KEY ("property_code","sr_no")
);

-- CreateTable
CREATE TABLE "fo_room_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "room_no" VARCHAR(6) NOT NULL,
    "room_type" VARCHAR(3) NOT NULL,
    "block" VARCHAR(3),
    "floor" VARCHAR(30) NOT NULL,
    "max_pax" INTEGER NOT NULL,

    CONSTRAINT "fo_room_master_pkey" PRIMARY KEY ("property_code","room_no")
);

-- CreateTable
CREATE TABLE "fo_connecting_opposite_rooms" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "relationship_type" VARCHAR(30) NOT NULL,
    "from_room" VARCHAR(6) NOT NULL,
    "to_room" VARCHAR(6) NOT NULL,
    "sr_no" INTEGER NOT NULL,

    CONSTRAINT "fo_connecting_opposite_rooms_pkey" PRIMARY KEY ("property_code","sr_no")
);

-- CreateTable
CREATE TABLE "fo_room_features" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "fo_room_features_pkey" PRIMARY KEY ("property_code","description")
);

-- CreateTable
CREATE TABLE "fo_room_wise_features" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "room_no" VARCHAR(6) NOT NULL,
    "feature01" BOOLEAN,
    "feature02" BOOLEAN,
    "feature03" BOOLEAN,
    "feature04" BOOLEAN,
    "feature05" BOOLEAN,
    "feature06" BOOLEAN,
    "feature07" BOOLEAN,
    "feature08" BOOLEAN,
    "feature09" BOOLEAN,
    "feature10" BOOLEAN,

    CONSTRAINT "fo_room_wise_features_pkey" PRIMARY KEY ("property_code","room_no")
);

-- CreateTable
CREATE TABLE "fo_company_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "type" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_company_types_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_business_sources" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "fo_business_sources_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_market_segments" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "fo_market_segments_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_guest_status" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_guest_status_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_reservation_mode" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "mode_code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "module" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_reservation_mode_pkey" PRIMARY KEY ("property_code","mode_code")
);

-- CreateTable
CREATE TABLE "fo_flight_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "flight_number" VARCHAR(20) NOT NULL,
    "status" VARCHAR(30) NOT NULL,
    "time" VARCHAR(8) NOT NULL,
    "route_from_to" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_flight_master_pkey" PRIMARY KEY ("property_code","flight_number","status")
);

-- CreateTable
CREATE TABLE "fo_revenue_codes" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "tax_details" VARCHAR(30) NOT NULL,
    "sac_number" INTEGER NOT NULL,

    CONSTRAINT "fo_revenue_codes_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_billing_instructions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(60) NOT NULL,

    CONSTRAINT "fo_billing_instructions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_outlet_settlements" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "module_outlet" VARCHAR(30) NOT NULL,
    "cash" VARCHAR(30) NOT NULL,
    "upi" VARCHAR(30) NOT NULL,
    "credit_card" VARCHAR(30) NOT NULL,
    "company" VARCHAR(30) NOT NULL,
    "staff" VARCHAR(30) NOT NULL,
    "room_guest" VARCHAR(30) NOT NULL,
    "foreign_exchange" VARCHAR(30) NOT NULL,
    "cheque" VARCHAR(30) NOT NULL,
    "bill_on_hold" VARCHAR(30) NOT NULL,
    "void" VARCHAR(30) NOT NULL,
    "coupons" VARCHAR(30) NOT NULL,
    "complimentary" VARCHAR(30) NOT NULL,
    "sr_no" INTEGER NOT NULL,

    CONSTRAINT "fo_outlet_settlements_pkey" PRIMARY KEY ("property_code","sr_no")
);

-- CreateTable
CREATE TABLE "fo_pay_modes" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_pay_modes_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_paid_out_reasons" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_paid_out_reasons_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_block_reasons" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_block_reasons_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_vehicle_definition" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "sl_no" INTEGER NOT NULL,
    "make_of_the_vehicle" VARCHAR(20) NOT NULL,
    "model_of_the_vehicle" VARCHAR(20) NOT NULL,

    CONSTRAINT "fo_vehicle_definition_pkey" PRIMARY KEY ("property_code","sl_no")
);

-- CreateTable
CREATE TABLE "fo_guest_trace" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "trace_name" VARCHAR(50) NOT NULL,
    "department_name" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_guest_trace_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_guest_preferences" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "preference" VARCHAR(30) NOT NULL,
    "sl_no" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_guest_preferences_pkey" PRIMARY KEY ("property_code","preference","sl_no")
);

-- CreateTable
CREATE TABLE "fo_company_profile" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "title" VARCHAR(10),
    "name" VARCHAR(60) NOT NULL,
    "company_type" VARCHAR(30) NOT NULL,
    "gst_number" VARCHAR(30),
    "address" VARCHAR(200),
    "city" VARCHAR(50),
    "state" VARCHAR(50),
    "country" VARCHAR(50),
    "zip" VARCHAR(30),
    "phone_no" VARCHAR(30),
    "mobile_no" VARCHAR(30),
    "fax_no" VARCHAR(30),
    "email" VARCHAR(200),
    "web" VARCHAR(30),
    "contact_title" VARCHAR(10),
    "contact_name" VARCHAR(30),
    "contact_designation" VARCHAR(30),
    "contact_email_id" VARCHAR(200),
    "contact_mobile_no" VARCHAR(30),
    "credit_allowed" VARCHAR(30) NOT NULL,
    "credit_days" INTEGER,
    "credit_limit" DECIMAL(18,2),
    "currency" VARCHAR(60),

    CONSTRAINT "fo_company_profile_pkey" PRIMARY KEY ("property_code","name")
);

-- CreateTable
CREATE TABLE "fo_reservations1" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "reservation_number" INTEGER NOT NULL,
    "reference_no" VARCHAR(30),
    "room_type" VARCHAR(3) NOT NULL,
    "reservation_date" DATE,
    "arrival_date" DATE NOT NULL,
    "arrival_time" VARCHAR(8),
    "departure_date" DATE NOT NULL,
    "departure_time" VARCHAR(8),
    "reservation_status" VARCHAR(30) NOT NULL,
    "single_rooms_booked" INTEGER,
    "double_rooms_booked" INTEGER,
    "triple_rooms_booked" INTEGER,
    "quadruple_rooms_booked" INTEGER,
    "main_pax" INTEGER NOT NULL,
    "extra_pax" INTEGER,
    "contact_name" VARCHAR(40),
    "contact_no" VARCHAR(30),
    "contact_email_id" VARCHAR(200),
    "tax_inclusive_exclusive" VARCHAR(30) NOT NULL,
    "rate_type" VARCHAR(30) NOT NULL,
    "discount_pct" DECIMAL(18,2),
    "currency_code" VARCHAR(3) NOT NULL,
    "room_rate" DECIMAL(18,2) NOT NULL,
    "plan_rate" DECIMAL(18,2),
    "extra_bed_rate" DECIMAL(18,2),
    "advance_amount" DECIMAL(18,2),

    CONSTRAINT "fo_reservations1_pkey" PRIMARY KEY ("property_code","reservation_number")
);

-- CreateTable
CREATE TABLE "fo_reservations2" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "reservation_number" INTEGER NOT NULL,
    "guest_title" VARCHAR(10),
    "last_name" VARCHAR(25) NOT NULL,
    "middle_name" VARCHAR(25),
    "first_name" VARCHAR(25),
    "company_name" VARCHAR(60),
    "nationality" VARCHAR(30),
    "plan_code" VARCHAR(3) NOT NULL,
    "billing_instructions" VARCHAR(60) NOT NULL,
    "pay_mode" VARCHAR(3) NOT NULL,
    "market_segment_name" VARCHAR(30) NOT NULL,
    "business_source_name" VARCHAR(30) NOT NULL,
    "reservation_mode" VARCHAR(30) NOT NULL,
    "guest_classification" VARCHAR(30) NOT NULL,

    CONSTRAINT "fo_reservations2_pkey" PRIMARY KEY ("property_code","reservation_number")
);

-- CreateTable
CREATE TABLE "fo_guest_history1" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "title" VARCHAR(10) NOT NULL,
    "last_name" VARCHAR(25) NOT NULL,
    "middle_name" VARCHAR(25),
    "first_name" VARCHAR(25) NOT NULL,
    "address" VARCHAR(200),
    "city" VARCHAR(30),
    "state" VARCHAR(30),
    "country" VARCHAR(30),
    "zipcode" VARCHAR(30),
    "telephone" VARCHAR(30),
    "mobile_no" VARCHAR(30),
    "designation" VARCHAR(30),
    "nationality" VARCHAR(30) NOT NULL,
    "guest_classification" VARCHAR(30) NOT NULL,
    "gender" VARCHAR(30) NOT NULL,
    "special_instructions" VARCHAR(200),
    "room_nights" DECIMAL(18,2),
    "gst_number" VARCHAR(15),
    "company_code" VARCHAR(7),
    "company_name" VARCHAR(45),
    "company_address" VARCHAR(200),
    "company_city" VARCHAR(30),
    "company_state" VARCHAR(30),
    "company_country" VARCHAR(30),
    "company_zipcode" VARCHAR(30),
    "company_telephone" VARCHAR(30),
    "company_mobile" VARCHAR(30),
    "company_fax" VARCHAR(30),
    "company_email" VARCHAR(200),
    "date_of_anniversary" DATE,
    "smoking" VARCHAR(30),
    "date_of_birth" DATE,
    "guest_occupation" VARCHAR(30),
    "spouse_name" VARCHAR(40),
    "spouse_dob" DATE,
    "spouse_occupation" VARCHAR(30),

    CONSTRAINT "fo_guest_history1_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "fo_guest_history2" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "arrival_date" DATE NOT NULL,
    "departure_date" DATE NOT NULL,
    "room_no" VARCHAR(6) NOT NULL,
    "net_amount" DECIMAL(18,2) NOT NULL,
    "last_rate" DECIMAL(18,2) NOT NULL,
    "sr_no" INTEGER NOT NULL,

    CONSTRAINT "fo_guest_history2_pkey" PRIMARY KEY ("property_code","code","sr_no")
);

-- CreateTable
CREATE TABLE "fin_main_heads" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fin',
    "row_index" INTEGER NOT NULL,
    "main_head_code" INTEGER NOT NULL,
    "category" VARCHAR(30) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "fin_main_heads_pkey" PRIMARY KEY ("property_code","main_head_code")
);

-- CreateTable
CREATE TABLE "fin_sub_heads" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fin',
    "row_index" INTEGER NOT NULL,
    "sub_head_code" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(30) NOT NULL,
    "main_head" VARCHAR(30) NOT NULL,

    CONSTRAINT "fin_sub_heads_pkey" PRIMARY KEY ("property_code","sub_head_code")
);

-- CreateTable
CREATE TABLE "fin_chart_of_accounts" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fin',
    "row_index" INTEGER NOT NULL,
    "account_code" VARCHAR(8) NOT NULL,
    "sub_head_name" VARCHAR(30) NOT NULL,
    "ledger_name" VARCHAR(60) NOT NULL,
    "short_name" VARCHAR(20) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "account_type" VARCHAR(30) NOT NULL,
    "gl_type" VARCHAR(30) NOT NULL,

    CONSTRAINT "fin_chart_of_accounts_pkey" PRIMARY KEY ("property_code","account_code")
);

-- CreateTable
CREATE TABLE "fin_sub_ledger" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fin',
    "row_index" INTEGER NOT NULL,
    "account_code" VARCHAR(7) NOT NULL,
    "sub_ledger_name" VARCHAR(60) NOT NULL,
    "short_name" VARCHAR(20) NOT NULL,
    "main_ledger_name" VARCHAR(60) NOT NULL,

    CONSTRAINT "fin_sub_ledger_pkey" PRIMARY KEY ("property_code","account_code")
);

-- CreateTable
CREATE TABLE "fin_transaction_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fin',
    "row_index" INTEGER NOT NULL,
    "transaction_code" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "book_type" VARCHAR(30) NOT NULL,
    "print_voucher" VARCHAR(30) NOT NULL,
    "particulars_for_each_entry" VARCHAR(30) NOT NULL,
    "particulars_mandatory" VARCHAR(30) NOT NULL,

    CONSTRAINT "fin_transaction_types_pkey" PRIMARY KEY ("property_code","transaction_code")
);

-- CreateTable
CREATE TABLE "mnt_locations" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(6) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "mnt_locations_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_equipment_categories" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "mnt_equipment_categories_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_cost_categories" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "mnt_cost_categories_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_shifts" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "start_time" VARCHAR(8) NOT NULL,
    "end_time" VARCHAR(8) NOT NULL,
    "order_number" INTEGER NOT NULL,

    CONSTRAINT "mnt_shifts_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_service_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "mnt_service_types_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_service_rhythms" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "days" INTEGER NOT NULL,

    CONSTRAINT "mnt_service_rhythms_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_skills" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "mnt_skills_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_employees" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "employee_number" INTEGER NOT NULL,
    "employee_name" VARCHAR(30) NOT NULL,
    "designation" VARCHAR(30) NOT NULL,
    "skill" VARCHAR(30) NOT NULL,

    CONSTRAINT "mnt_employees_pkey" PRIMARY KEY ("property_code","employee_number")
);

-- CreateTable
CREATE TABLE "mnt_complaint_priorities" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "priority_order" INTEGER NOT NULL,
    "color" VARCHAR(30) NOT NULL,

    CONSTRAINT "mnt_complaint_priorities_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "mnt_complaint_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "sl_no" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "mnt_complaint_types_pkey" PRIMARY KEY ("property_code","sl_no")
);

-- CreateTable
CREATE TABLE "mnt_equipment_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mnt',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(8) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "category" VARCHAR(30) NOT NULL,
    "location" VARCHAR(30) NOT NULL,
    "room_no" VARCHAR(6) NOT NULL,
    "manufacturer" VARCHAR(30) NOT NULL,
    "make_model_no" VARCHAR(30) NOT NULL,
    "serial_no" VARCHAR(30) NOT NULL,
    "installation_date" DATE NOT NULL,
    "vendor_name" VARCHAR(30) NOT NULL,
    "address" VARCHAR(200) NOT NULL,
    "city" VARCHAR(30) NOT NULL,
    "country" VARCHAR(30) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "value" DECIMAL(18,2) NOT NULL,
    "remarks" VARCHAR(60) NOT NULL,

    CONSTRAINT "mnt_equipment_master_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_bank_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "address_1" VARCHAR(30) NOT NULL,
    "address_2" VARCHAR(30),
    "city" VARCHAR(30) NOT NULL,
    "state" VARCHAR(30) NOT NULL,
    "zip_code" VARCHAR(30) NOT NULL,
    "country" VARCHAR(30) NOT NULL,
    "telephone_1" VARCHAR(15) NOT NULL,
    "telephone_2" VARCHAR(15),
    "fax" VARCHAR(30),
    "email" VARCHAR(200),

    CONSTRAINT "hr_bank_definitions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_branch_code_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "bank_code" VARCHAR(3) NOT NULL,
    "branch_code" VARCHAR(3) NOT NULL,
    "branch_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "address_1" VARCHAR(30) NOT NULL,
    "address_2" VARCHAR(30),
    "city" VARCHAR(30) NOT NULL,
    "state" VARCHAR(30) NOT NULL,
    "zip_code" VARCHAR(30) NOT NULL,
    "country" VARCHAR(30) NOT NULL,
    "telephone_1" VARCHAR(15) NOT NULL,
    "telephone_2" VARCHAR(15),
    "fax" VARCHAR(30),
    "email" VARCHAR(200),

    CONSTRAINT "hr_branch_code_definitions_pkey" PRIMARY KEY ("property_code","bank_code","branch_code")
);

-- CreateTable
CREATE TABLE "hr_language_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "hr_language_definitions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_grade_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "hr_grade_definitions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_ed_code_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "ed_type" VARCHAR(30) NOT NULL,
    "print_sequence" INTEGER NOT NULL,
    "employer" VARCHAR(20),

    CONSTRAINT "hr_ed_code_definitions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_attendance_code_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "hr_attendance_code_definitions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_property_attendance_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "leave_code" VARCHAR(30) NOT NULL,
    "consider_paid_days" VARCHAR(30) NOT NULL,
    "hourly_flag" VARCHAR(30) NOT NULL,
    "is_it_workday" VARCHAR(30) NOT NULL,

    CONSTRAINT "hr_property_attendance_definitions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hr_category_code_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "category_code" VARCHAR(10) NOT NULL,
    "calculation_method" VARCHAR(30) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "take_home" DECIMAL(5,2) NOT NULL,
    "work_hours" DECIMAL(5,2) NOT NULL,
    "round_off_type" VARCHAR(30) NOT NULL,
    "round_off_amount" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "hr_category_code_definitions_pkey" PRIMARY KEY ("property_code","category_code")
);

-- CreateTable
CREATE TABLE "hr_employee_master1" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "title" VARCHAR(10) NOT NULL,
    "last_name" VARCHAR(30) NOT NULL,
    "middle_name" VARCHAR(30),
    "first_name" VARCHAR(30) NOT NULL,
    "date_of_birth" DATE NOT NULL,
    "birth_place" VARCHAR(30),
    "father_name" VARCHAR(40),
    "gender" VARCHAR(30) NOT NULL,
    "marital_status" VARCHAR(30) NOT NULL,
    "height_in_cm" INTEGER,
    "weight_in_kg" DECIMAL(8,2),
    "nationality" VARCHAR(30) NOT NULL,
    "religion" VARCHAR(30),
    "caste" VARCHAR(40),
    "sub_caste" VARCHAR(30),
    "residential_address_1" VARCHAR(30) NOT NULL,
    "residential_address_2" VARCHAR(30),
    "residential_city" VARCHAR(30) NOT NULL,
    "residential_state" VARCHAR(30) NOT NULL,
    "residential_country" VARCHAR(30) NOT NULL,
    "residential_pin_code" VARCHAR(15) NOT NULL,
    "residential_telephone" VARCHAR(15),
    "residential_email_id" VARCHAR(100),
    "residential_mobile" VARCHAR(30) NOT NULL,
    "permanent_address_1" VARCHAR(30),
    "permanent_address_2" VARCHAR(30),
    "permanent_city" VARCHAR(30),
    "permanent_state" VARCHAR(30),
    "permanent_country" VARCHAR(30),
    "permanent_pin_code" VARCHAR(15),
    "permanent_telephone" VARCHAR(15),
    "permanent_email_id" VARCHAR(100),
    "additional_info" VARCHAR(100),

    CONSTRAINT "hr_employee_master1_pkey" PRIMARY KEY ("property_code","employee_id")
);

-- CreateTable
CREATE TABLE "hr_employee_master2" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "date_of_joining" DATE NOT NULL,
    "on_contract" VARCHAR(30) NOT NULL,
    "date_of_probation" DATE,
    "date_of_confirmation" DATE,
    "pay_mode" VARCHAR(30) NOT NULL,
    "bank_name" VARCHAR(30),
    "branch_name" VARCHAR(30),
    "account" VARCHAR(40),
    "blood_group" VARCHAR(30),

    CONSTRAINT "hr_employee_master2_pkey" PRIMARY KEY ("property_code","employee_id")
);

-- CreateTable
CREATE TABLE "hr_employee_master3" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "designation" VARCHAR(30) NOT NULL,
    "grade" VARCHAR(30) NOT NULL,
    "department" VARCHAR(30) NOT NULL,
    "cost_center" VARCHAR(30) NOT NULL,
    "category" VARCHAR(30) NOT NULL,

    CONSTRAINT "hr_employee_master3_pkey" PRIMARY KEY ("property_code","employee_id")
);

-- CreateTable
CREATE TABLE "hr_employee_master4" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hr',
    "row_index" INTEGER NOT NULL,
    "employee_code" INTEGER NOT NULL,
    "ed_code" VARCHAR(3) NOT NULL,
    "fixed_amount" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "hr_employee_master4_pkey" PRIMARY KEY ("property_code","employee_code","ed_code")
);

-- CreateTable
CREATE TABLE "fo_room_wise_feature_values" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'fo',
    "room_no" VARCHAR(6) NOT NULL,
    "feature_name" VARCHAR(80) NOT NULL,
    "value" VARCHAR(2000) NOT NULL,

    CONSTRAINT "fo_room_wise_feature_values_pkey" PRIMARY KEY ("property_code","room_no","feature_name")
);

-- CreateTable
CREATE TABLE "pos_setup_outlets" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "outlet_code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "outlet_type" VARCHAR(30) NOT NULL,
    "link_to_fo" VARCHAR(3) NOT NULL,
    "link_to_finance" VARCHAR(3) NOT NULL,
    "round_off_type" VARCHAR(30) NOT NULL,
    "round_off_amount" INTEGER NOT NULL,
    "department" VARCHAR(100) NOT NULL,
    "cost_center" VARCHAR(100) NOT NULL,
    "tax_inclusive" VARCHAR(3) NOT NULL,
    "multi_currency" VARCHAR(3) NOT NULL,
    "fb_outlet" VARCHAR(3) NOT NULL,

    CONSTRAINT "pos_setup_outlets_pkey" PRIMARY KEY ("property_code","outlet_code")
);

-- CreateTable
CREATE TABLE "pos_outlet_sessions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(2) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_outlet_sessions_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_outlet_order_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_outlet_order_types_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_link_outlet_sessions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "outlet" VARCHAR(3) NOT NULL,
    "session" VARCHAR(2) NOT NULL,
    "order" INTEGER NOT NULL,
    "starting_time" VARCHAR(8) NOT NULL,
    "ending_time" VARCHAR(8) NOT NULL,

    CONSTRAINT "pos_link_outlet_sessions_pkey" PRIMARY KEY ("property_code","outlet","session")
);

-- CreateTable
CREATE TABLE "pos_link_outlet_order_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "outlet_code" VARCHAR(3) NOT NULL,
    "kot_type" INTEGER NOT NULL,
    "kot_type_mode" VARCHAR(30) NOT NULL,

    CONSTRAINT "pos_link_outlet_order_types_pkey" PRIMARY KEY ("property_code","outlet_code","kot_type")
);

-- CreateTable
CREATE TABLE "pos_nc_departments" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_nc_departments_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_menu_groups" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_menu_groups_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_servers" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_servers_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_touch_screen_groups" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_touch_screen_groups_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_table_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "outlet" VARCHAR(3) NOT NULL,
    "table" VARCHAR(5) NOT NULL,
    "maximum_covers" INTEGER NOT NULL,
    "location_view" VARCHAR(30) NOT NULL,

    CONSTRAINT "pos_table_master_pkey" PRIMARY KEY ("property_code","outlet","table")
);

-- CreateTable
CREATE TABLE "pos_kitchens" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "pos_kitchens_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_open_item_definitions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "menu_type" VARCHAR(30) NOT NULL,
    "nc_cost" DECIMAL(5,2) NOT NULL,
    "discount_allowed" VARCHAR(3) NOT NULL,
    "default_bill" INTEGER NOT NULL,

    CONSTRAINT "pos_open_item_definitions_pkey" PRIMARY KEY ("property_code","menu_type")
);

-- CreateTable
CREATE TABLE "pos_menu_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "outlet_code" VARCHAR(3) NOT NULL,
    "item_code" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "menu_group" VARCHAR(30) NOT NULL,
    "kitchen_code" VARCHAR(3) NOT NULL,
    "touch_screen_group" VARCHAR(30) NOT NULL,
    "cost" DECIMAL(5,2) NOT NULL,
    "menu_type" VARCHAR(30) NOT NULL,
    "default_bill" INTEGER NOT NULL,
    "print_order" INTEGER NOT NULL,
    "discount_flag" VARCHAR(3) NOT NULL,
    "nc_flag" VARCHAR(3) NOT NULL,
    "description" VARCHAR(10),
    "uom" VARCHAR(30) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "rate" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "pos_menu_master_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "pos_group_modifiers" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "pos_group_modifiers_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "pos_modifier_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "modifier_code" INTEGER NOT NULL,
    "modifier_name" VARCHAR(20) NOT NULL,
    "charge" DECIMAL(18,2) NOT NULL,
    "group" VARCHAR(30) NOT NULL,

    CONSTRAINT "pos_modifier_master_pkey" PRIMARY KEY ("property_code","modifier_code")
);

-- CreateTable
CREATE TABLE "pos_link_items_groups" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'pos',
    "row_index" INTEGER NOT NULL,
    "outlet_code" VARCHAR(3) NOT NULL,
    "item_code" INTEGER NOT NULL,
    "group" VARCHAR(30) NOT NULL,

    CONSTRAINT "pos_link_items_groups_pkey" PRIMARY KEY ("property_code","outlet_code","item_code","group")
);

-- CreateTable
CREATE TABLE "acr_company_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'acr',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "type" VARCHAR(30) NOT NULL,

    CONSTRAINT "acr_company_types_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "acr_aging_details" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'acr',
    "row_index" INTEGER NOT NULL,
    "from_days" INTEGER NOT NULL,
    "to_days" INTEGER NOT NULL,
    "aging_description" VARCHAR(15) NOT NULL,

    CONSTRAINT "acr_aging_details_pkey" PRIMARY KEY ("property_code","from_days")
);

-- CreateTable
CREATE TABLE "acr_collection_executives" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'acr',
    "row_index" INTEGER NOT NULL,
    "executive_name" VARCHAR(30) NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "acr_collection_executives_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "acr_company_profiles" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'acr',
    "row_index" INTEGER NOT NULL,
    "title" VARCHAR(10),
    "name" VARCHAR(60) NOT NULL,
    "classification" VARCHAR(30) NOT NULL,
    "gst_number" VARCHAR(30),
    "address" VARCHAR(200) NOT NULL,
    "city" VARCHAR(50) NOT NULL,
    "state" VARCHAR(50) NOT NULL,
    "country" VARCHAR(50) NOT NULL,
    "zip" VARCHAR(30),
    "phone" VARCHAR(30),
    "mobile" VARCHAR(30),
    "fax" VARCHAR(30),
    "email" VARCHAR(200),
    "web" VARCHAR(30),
    "contact_title" VARCHAR(10),
    "contact_name" VARCHAR(30),
    "contact_designation" VARCHAR(30),
    "contact_email_id" VARCHAR(200),
    "contact_mobile" VARCHAR(30),
    "credit_allowed" VARCHAR(3) NOT NULL,
    "credit_days" INTEGER,
    "currency" VARCHAR(3) NOT NULL,
    "credit_limit" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "acr_company_profiles_pkey" PRIMARY KEY ("property_code","name","address")
);

-- CreateTable
CREATE TABLE "acr_opening_balances" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'acr',
    "row_index" INTEGER NOT NULL,
    "type" VARCHAR(30) NOT NULL,
    "company_code" VARCHAR(7) NOT NULL,
    "outlet" VARCHAR(30),
    "bill_receipt_number" INTEGER,
    "bill_receipt_date" DATE,
    "description" VARCHAR(50) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "transaction_amount" DECIMAL(15,3) NOT NULL,

    CONSTRAINT "acr_opening_balances_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "hk_house_keeping_staff" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hk',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,

    CONSTRAINT "hk_house_keeping_staff_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hk_laundry_service_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hk',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "name" VARCHAR(15) NOT NULL,

    CONSTRAINT "hk_laundry_service_types_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hk_laundry_rate_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hk',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "name" VARCHAR(15) NOT NULL,
    "service_duration" VARCHAR(2000) NOT NULL,

    CONSTRAINT "hk_laundry_rate_types_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hk_laundry_item_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hk',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "name" VARCHAR(40) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "hk_laundry_item_master_pkey" PRIMARY KEY ("property_code","code")
);

-- CreateTable
CREATE TABLE "hk_laundry_rate_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'hk',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "service_type" INTEGER NOT NULL,
    "category" VARCHAR(30) NOT NULL,
    "rate_type" VARCHAR(15) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "rate" DECIMAL(18,6) NOT NULL,
    "tax_applicable" VARCHAR(3) NOT NULL,

    CONSTRAINT "hk_laundry_rate_master_pkey" PRIMARY KEY ("property_code","code","service_type","category","rate_type")
);

-- CreateTable
CREATE TABLE "bqt_banquet_block_reasons" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_banquet_block_reasons_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_floor" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(15) NOT NULL,

    CONSTRAINT "bqt_floor_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_item_type" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(25) NOT NULL,

    CONSTRAINT "bqt_item_type_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_pos_menu_groups" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "bqt_pos_menu_groups_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_reservation_status" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "type" VARCHAR(11) NOT NULL,
    "colour" VARCHAR(7),

    CONSTRAINT "bqt_reservation_status_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_banquet_menu_groups" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(25) NOT NULL,
    "display_sequence" INTEGER NOT NULL,

    CONSTRAINT "bqt_banquet_menu_groups_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_category" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "category_name" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_category_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_sub_category" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "category" VARCHAR(30) NOT NULL,
    "sub_category_name" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_sub_category_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_equipment_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "category" VARCHAR(30) NOT NULL,
    "sub_category_name" VARCHAR(30) NOT NULL,
    "equipment_name" VARCHAR(30) NOT NULL,
    "inhouse_quantity" INTEGER NOT NULL,
    "inhouse_rate" DECIMAL(65,30) NOT NULL,
    "tax_details" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_equipment_master_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_associated_room" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "associated_room_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(15) NOT NULL,
    "location" VARCHAR(30) NOT NULL,
    "floor" VARCHAR(30) NOT NULL,
    "green_room" VARCHAR(3) NOT NULL,
    "storage_room" VARCHAR(3) NOT NULL,
    "pre_function_area" VARCHAR(3) NOT NULL,
    "units" VARCHAR(3) NOT NULL,
    "length" DECIMAL(65,30) NOT NULL,
    "breadth" DECIMAL(65,30) NOT NULL,
    "height" DECIMAL(65,30) NOT NULL,
    "area" TEXT NOT NULL,

    CONSTRAINT "bqt_associated_room_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_function_room_features" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_function_room_features_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_function_room_setup_style" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(15) NOT NULL,
    "setup" VARCHAR(10) NOT NULL,
    "minimum_pax" INTEGER NOT NULL,
    "maximum_pax" INTEGER NOT NULL,

    CONSTRAINT "bqt_function_room_setup_style_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_cancellation_policy" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "days_from" INTEGER NOT NULL,
    "days_to" INTEGER NOT NULL,
    "type" VARCHAR(10) NOT NULL,
    "amount_value_amount" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "bqt_cancellation_policy_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_function_room_1" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "long_name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(15) NOT NULL,
    "location" VARCHAR(30) NOT NULL,
    "floor" VARCHAR(30) NOT NULL,
    "security_type" VARCHAR(7) NOT NULL,
    "units" VARCHAR(3) NOT NULL,
    "length" DECIMAL(65,30) NOT NULL,
    "breadth" DECIMAL(65,30) NOT NULL,
    "height" DECIMAL(65,30) NOT NULL,
    "area" TEXT NOT NULL,
    "doors" VARCHAR(2) NOT NULL,

    CONSTRAINT "bqt_function_room_1_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_function_room_2" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "function_room" VARCHAR(30) NOT NULL,
    "associated_room" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_function_room_2_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_function_room_3" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "function_room" VARCHAR(30) NOT NULL,
    "features" VARCHAR(30) NOT NULL,

    CONSTRAINT "bqt_function_room_3_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_function_room_4" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "function_room" VARCHAR(30) NOT NULL,
    "seating_style" VARCHAR(30) NOT NULL,
    "capacity" INTEGER NOT NULL,

    CONSTRAINT "bqt_function_room_4_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_event_types" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "type" VARCHAR(10) NOT NULL,

    CONSTRAINT "bqt_event_types_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_banquet_menu_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "item_code" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "menu_group" VARCHAR(30) NOT NULL,
    "kitchen_code" VARCHAR(3) NOT NULL,
    "cost" DECIMAL(65,30) NOT NULL,
    "menu_type" VARCHAR(10) NOT NULL,
    "default_bill" INTEGER NOT NULL,
    "print_order" INTEGER NOT NULL,
    "discount_flag" VARCHAR(3) NOT NULL,
    "nc_flag" VARCHAR(3) NOT NULL,
    "description" VARCHAR(10),
    "uom" VARCHAR(30) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "rate" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "bqt_banquet_menu_master_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_item_classification" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "item_code" INTEGER NOT NULL,
    "banquet_menu_group" VARCHAR(30) NOT NULL,
    "item_type" VARCHAR(25) NOT NULL,
    "food_classification" VARCHAR(7) NOT NULL,
    "catering_type" VARCHAR(10) NOT NULL,

    CONSTRAINT "bqt_item_classification_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "bqt_service_managers" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'bqt',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "designation" VARCHAR(30) NOT NULL,
    "department" VARCHAR(30) NOT NULL,
    "email_id" VARCHAR(200) NOT NULL,
    "alternate_email" VARCHAR(200),
    "mobile_number" VARCHAR(30) NOT NULL,
    "alternate_contact" VARCHAR(30),

    CONSTRAINT "bqt_service_managers_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "mm_stores_creation" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mm',
    "row_index" INTEGER NOT NULL,
    "store_code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "store_type" VARCHAR(17) NOT NULL,
    "rate_calculation" VARCHAR(16) NOT NULL,
    "main_store" VARCHAR(30),

    CONSTRAINT "mm_stores_creation_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "mm_item_groups" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mm',
    "row_index" INTEGER NOT NULL,
    "group_code" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "group_type" VARCHAR(13) NOT NULL,

    CONSTRAINT "mm_item_groups_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "mm_item_locations" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mm',
    "row_index" INTEGER NOT NULL,
    "location_code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "mm_item_locations_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "mm_inventory_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mm',
    "row_index" INTEGER NOT NULL,
    "item_code" INTEGER NOT NULL,
    "store_name" VARCHAR(30) NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "item_group" VARCHAR(30) NOT NULL,
    "item_type" VARCHAR(13) NOT NULL,
    "conversion_factor" DECIMAL(65,30) NOT NULL,
    "conv_factor_uom" VARCHAR(3) NOT NULL,
    "issue_uom" VARCHAR(3) NOT NULL,

    CONSTRAINT "mm_inventory_master_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "mm_terms_of_payment" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mm',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "long_name" VARCHAR(60) NOT NULL,
    "sequence" INTEGER NOT NULL,

    CONSTRAINT "mm_terms_of_payment_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "mm_vendor_master" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'mm',
    "row_index" INTEGER NOT NULL,
    "supplier_code" VARCHAR(7) NOT NULL,
    "title" VARCHAR(10),
    "name" VARCHAR(60) NOT NULL,
    "address" VARCHAR(100) NOT NULL,
    "city" VARCHAR(30) NOT NULL,
    "state" VARCHAR(30) NOT NULL,
    "country" VARCHAR(30) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,

    CONSTRAINT "mm_vendor_master_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_property_details" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "address_line1" VARCHAR(40) NOT NULL,
    "address_line2" VARCHAR(40),
    "address_line3" VARCHAR(40),
    "city" VARCHAR(30) NOT NULL,
    "state" VARCHAR(30) NOT NULL,
    "country" VARCHAR(30) NOT NULL,
    "zip_code" VARCHAR(30),
    "telephone_no" VARCHAR(40),
    "email_id" VARCHAR(100),
    "web_address" VARCHAR(40),
    "gst_number" VARCHAR(30),
    "pan_number" VARCHAR(30),
    "tin_number" VARCHAR(30),
    "cin_number" VARCHAR(30),

    CONSTRAINT "gs_property_details_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_auto_email" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "email_id" VARCHAR(100) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "smtp_address" VARCHAR(100) NOT NULL,
    "port_number" INTEGER NOT NULL,
    "ssl_true_false" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_auto_email_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_departments" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "code" INTEGER NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "gs_departments_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_cost_centers" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "code" INTEGER NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "gs_cost_centers_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_designations" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "type" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_designations_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_uom" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "code" VARCHAR(3) NOT NULL,

    CONSTRAINT "gs_uom_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_reason_codes" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "module" VARCHAR(30) NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_reason_codes_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_currencies" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "currency_code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "type" VARCHAR(30) NOT NULL,
    "local_foreign" VARCHAR(30) NOT NULL,
    "standard_rate" DECIMAL(18,2) NOT NULL,
    "million_lakh" VARCHAR(30) NOT NULL,
    "text_before_decimal" VARCHAR(20) NOT NULL,
    "text_after_decimal" VARCHAR(20) NOT NULL,
    "decimal_length" INTEGER NOT NULL,

    CONSTRAINT "gs_currencies_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_exchange_rates" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "currency_code" VARCHAR(3) NOT NULL,
    "exchange_rate" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "gs_exchange_rates_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_tax_codes" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "tax_code" VARCHAR(3) NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "fom" VARCHAR(30) NOT NULL,
    "pos" VARCHAR(30) NOT NULL,
    "bqt" VARCHAR(30) NOT NULL,
    "pur" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_tax_codes_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_tax_structures" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "revenue_name" VARCHAR(30) NOT NULL,
    "sac_code" VARCHAR(15),

    CONSTRAINT "gs_tax_structures_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_credit_cards" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "credit_card_type" VARCHAR(10) NOT NULL,
    "floor_limit" DECIMAL(18,2) NOT NULL,
    "cc_pct" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "gs_credit_cards_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_religions" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_religions_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_occupations" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "code" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_occupations_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_upi_mode" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "description" VARCHAR(30) NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,

    CONSTRAINT "gs_upi_mode_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_user_creation_1" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "short_name" VARCHAR(10) NOT NULL,
    "designation" VARCHAR(30) NOT NULL,
    "fom" VARCHAR(30) NOT NULL,
    "hsk" VARCHAR(30) NOT NULL,
    "pos" VARCHAR(30) NOT NULL,
    "acr" VARCHAR(30) NOT NULL,
    "tel" VARCHAR(30) NOT NULL,
    "sm" VARCHAR(30) NOT NULL,
    "bnq" VARCHAR(30) NOT NULL,
    "mem" VARCHAR(30) NOT NULL,
    "fas" VARCHAR(30) NOT NULL,
    "inv" VARCHAR(30) NOT NULL,
    "cst" VARCHAR(30) NOT NULL,
    "pay" VARCHAR(30) NOT NULL,
    "eng" VARCHAR(30) NOT NULL,
    "gen" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_user_creation_1_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_user_creation_2" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "row_index" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "operation_access" VARCHAR(30) NOT NULL,
    "reports_access" VARCHAR(30) NOT NULL,
    "lookup_access" VARCHAR(30) NOT NULL,
    "setup_access" VARCHAR(30) NOT NULL,
    "creation_of_new_users_give_access_to_users" VARCHAR(30) NOT NULL,

    CONSTRAINT "gs_user_creation_2_pkey" PRIMARY KEY ("property_code","row_index")
);

-- CreateTable
CREATE TABLE "gs_tax_structure_rates" (
    "property_code" VARCHAR(30) NOT NULL,
    "module_key" "ModuleKey" NOT NULL DEFAULT 'gs',
    "revenue_name" VARCHAR(30) NOT NULL,
    "tax_code" VARCHAR(3) NOT NULL,
    "rate" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "gs_tax_structure_rates_pkey" PRIMARY KEY ("property_code","revenue_name","tax_code")
);

-- CreateIndex
CREATE UNIQUE INDEX "module_rows_property_code_module_key_screen_key_row_index_key" ON "module_rows"("property_code", "module_key", "screen_key", "row_index");

-- CreateIndex
CREATE UNIQUE INDEX "api_sessions_token_hash_key" ON "api_sessions"("token_hash");

-- CreateIndex
CREATE INDEX "api_sessions_expires_at_idx" ON "api_sessions"("expires_at");

-- CreateIndex
CREATE INDEX "api_sessions_user_id_idx" ON "api_sessions"("user_id");

-- CreateIndex
CREATE INDEX "api_sessions_property_user_id_property_code_idx" ON "api_sessions"("property_user_id", "property_code");

-- CreateIndex
CREATE INDEX "app_users_username_role_idx" ON "app_users"("username", "role");

-- CreateIndex
CREATE UNIQUE INDEX "app_users_property_code_username_key" ON "app_users"("property_code", "username");

-- CreateIndex
CREATE UNIQUE INDEX "app_users_username_scope_username_key" ON "app_users"("username_scope", "username");

-- CreateIndex
CREATE UNIQUE INDEX "app_users_id_property_code_key" ON "app_users"("id", "property_code");

-- CreateIndex
CREATE INDEX "fo_meal_plans_property_code_module_key_idx" ON "fo_meal_plans"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_meal_plans_property_code_row_index_key" ON "fo_meal_plans"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_plan_rate_master_property_code_module_key_idx" ON "fo_plan_rate_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_plan_rate_master_property_code_row_index_key" ON "fo_plan_rate_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_room_types_property_code_module_key_idx" ON "fo_room_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_room_types_property_code_row_index_key" ON "fo_room_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_room_rate_master_property_code_module_key_idx" ON "fo_room_rate_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_room_rate_master_property_code_row_index_key" ON "fo_room_rate_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_room_master_property_code_module_key_idx" ON "fo_room_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_room_master_property_code_row_index_key" ON "fo_room_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_connecting_opposite_rooms_property_code_module_key_idx" ON "fo_connecting_opposite_rooms"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_connecting_opposite_rooms_property_code_row_index_key" ON "fo_connecting_opposite_rooms"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_room_features_property_code_module_key_idx" ON "fo_room_features"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_room_features_property_code_row_index_key" ON "fo_room_features"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_room_wise_features_property_code_module_key_idx" ON "fo_room_wise_features"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_room_wise_features_property_code_row_index_key" ON "fo_room_wise_features"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_company_types_property_code_module_key_idx" ON "fo_company_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_company_types_property_code_row_index_key" ON "fo_company_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_business_sources_property_code_module_key_idx" ON "fo_business_sources"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_business_sources_property_code_row_index_key" ON "fo_business_sources"("property_code", "row_index");

-- CreateIndex
CREATE UNIQUE INDEX "fo_business_src_prop_name_key" ON "fo_business_sources"("property_code", "name");

-- CreateIndex
CREATE INDEX "fo_market_segments_property_code_module_key_idx" ON "fo_market_segments"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_market_segments_property_code_row_index_key" ON "fo_market_segments"("property_code", "row_index");

-- CreateIndex
CREATE UNIQUE INDEX "fo_market_segment_prop_name_key" ON "fo_market_segments"("property_code", "name");

-- CreateIndex
CREATE INDEX "fo_guest_status_property_code_module_key_idx" ON "fo_guest_status"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_guest_status_property_code_row_index_key" ON "fo_guest_status"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_reservation_mode_property_code_module_key_idx" ON "fo_reservation_mode"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_reservation_mode_property_code_row_index_key" ON "fo_reservation_mode"("property_code", "row_index");

-- CreateIndex
CREATE UNIQUE INDEX "fo_reservation_mode_prop_name_key" ON "fo_reservation_mode"("property_code", "name");

-- CreateIndex
CREATE INDEX "fo_flight_master_property_code_module_key_idx" ON "fo_flight_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_flight_master_property_code_row_index_key" ON "fo_flight_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_revenue_codes_property_code_module_key_idx" ON "fo_revenue_codes"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_revenue_codes_property_code_row_index_key" ON "fo_revenue_codes"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_billing_instructions_property_code_module_key_idx" ON "fo_billing_instructions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_billing_instructions_property_code_row_index_key" ON "fo_billing_instructions"("property_code", "row_index");

-- CreateIndex
CREATE UNIQUE INDEX "fo_billing_instructions_prop_desc_key" ON "fo_billing_instructions"("property_code", "description");

-- CreateIndex
CREATE INDEX "fo_outlet_settlements_property_code_module_key_idx" ON "fo_outlet_settlements"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_outlet_settlements_property_code_row_index_key" ON "fo_outlet_settlements"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_pay_modes_property_code_module_key_idx" ON "fo_pay_modes"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_pay_modes_property_code_row_index_key" ON "fo_pay_modes"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_paid_out_reasons_property_code_module_key_idx" ON "fo_paid_out_reasons"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_paid_out_reasons_property_code_row_index_key" ON "fo_paid_out_reasons"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_block_reasons_property_code_module_key_idx" ON "fo_block_reasons"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_block_reasons_property_code_row_index_key" ON "fo_block_reasons"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_vehicle_definition_property_code_module_key_idx" ON "fo_vehicle_definition"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_vehicle_definition_property_code_row_index_key" ON "fo_vehicle_definition"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_guest_trace_property_code_module_key_idx" ON "fo_guest_trace"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_guest_trace_property_code_row_index_key" ON "fo_guest_trace"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_guest_preferences_property_code_module_key_idx" ON "fo_guest_preferences"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_guest_preferences_property_code_row_index_key" ON "fo_guest_preferences"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_company_profile_property_code_module_key_idx" ON "fo_company_profile"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_company_profile_property_code_row_index_key" ON "fo_company_profile"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_reservations1_property_code_module_key_idx" ON "fo_reservations1"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_reservations1_property_code_row_index_key" ON "fo_reservations1"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_reservations2_property_code_module_key_idx" ON "fo_reservations2"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_reservations2_property_code_row_index_key" ON "fo_reservations2"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_guest_history1_property_code_module_key_idx" ON "fo_guest_history1"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_guest_history1_property_code_row_index_key" ON "fo_guest_history1"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_guest_history2_property_code_module_key_idx" ON "fo_guest_history2"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fo_guest_history2_property_code_row_index_key" ON "fo_guest_history2"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fin_main_heads_property_code_module_key_idx" ON "fin_main_heads"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fin_main_heads_property_code_row_index_key" ON "fin_main_heads"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fin_sub_heads_property_code_module_key_idx" ON "fin_sub_heads"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fin_sub_heads_property_code_row_index_key" ON "fin_sub_heads"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fin_chart_of_accounts_property_code_module_key_idx" ON "fin_chart_of_accounts"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fin_chart_of_accounts_property_code_row_index_key" ON "fin_chart_of_accounts"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fin_sub_ledger_property_code_module_key_idx" ON "fin_sub_ledger"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fin_sub_ledger_property_code_row_index_key" ON "fin_sub_ledger"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fin_transaction_types_property_code_module_key_idx" ON "fin_transaction_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "fin_transaction_types_property_code_row_index_key" ON "fin_transaction_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_locations_property_code_module_key_idx" ON "mnt_locations"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_locations_property_code_long_name_key" ON "mnt_locations"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_locations_property_code_row_index_key" ON "mnt_locations"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_equipment_categories_property_code_module_key_idx" ON "mnt_equipment_categories"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_equipment_categories_property_code_long_name_key" ON "mnt_equipment_categories"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_equipment_categories_property_code_row_index_key" ON "mnt_equipment_categories"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_cost_categories_property_code_module_key_idx" ON "mnt_cost_categories"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_cost_categories_property_code_long_name_key" ON "mnt_cost_categories"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_cost_categories_property_code_row_index_key" ON "mnt_cost_categories"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_shifts_property_code_module_key_idx" ON "mnt_shifts"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_shifts_property_code_long_name_key" ON "mnt_shifts"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_shifts_property_code_row_index_key" ON "mnt_shifts"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_service_types_property_code_module_key_idx" ON "mnt_service_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_service_types_property_code_long_name_key" ON "mnt_service_types"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_service_types_property_code_row_index_key" ON "mnt_service_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_service_rhythms_property_code_module_key_idx" ON "mnt_service_rhythms"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_service_rhythms_property_code_long_name_key" ON "mnt_service_rhythms"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_service_rhythms_property_code_row_index_key" ON "mnt_service_rhythms"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_skills_property_code_module_key_idx" ON "mnt_skills"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_skills_property_code_long_name_key" ON "mnt_skills"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_skills_property_code_row_index_key" ON "mnt_skills"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_employees_property_code_module_key_idx" ON "mnt_employees"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_employees_property_code_row_index_key" ON "mnt_employees"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_complaint_priorities_property_code_module_key_idx" ON "mnt_complaint_priorities"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_complaint_priorities_property_code_long_name_key" ON "mnt_complaint_priorities"("property_code", "long_name");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_complaint_priorities_property_code_row_index_key" ON "mnt_complaint_priorities"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_complaint_types_property_code_module_key_idx" ON "mnt_complaint_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_complaint_types_property_code_description_key" ON "mnt_complaint_types"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_complaint_types_property_code_row_index_key" ON "mnt_complaint_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "mnt_equipment_master_property_code_module_key_idx" ON "mnt_equipment_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mnt_equipment_master_property_code_row_index_key" ON "mnt_equipment_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_bank_definitions_property_code_module_key_idx" ON "hr_bank_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_bank_definitions_property_code_name_key" ON "hr_bank_definitions"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hr_bank_definitions_property_code_row_index_key" ON "hr_bank_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_branch_code_definitions_property_code_module_key_idx" ON "hr_branch_code_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_branch_code_definitions_property_code_row_index_key" ON "hr_branch_code_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_language_definitions_property_code_module_key_idx" ON "hr_language_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_language_definitions_property_code_description_key" ON "hr_language_definitions"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "hr_language_definitions_property_code_row_index_key" ON "hr_language_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_grade_definitions_property_code_module_key_idx" ON "hr_grade_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_grade_definitions_property_code_description_key" ON "hr_grade_definitions"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "hr_grade_definitions_property_code_row_index_key" ON "hr_grade_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_ed_code_definitions_property_code_module_key_idx" ON "hr_ed_code_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_ed_code_definitions_property_code_name_key" ON "hr_ed_code_definitions"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hr_ed_code_definitions_property_code_row_index_key" ON "hr_ed_code_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_attendance_code_definitions_property_code_module_key_idx" ON "hr_attendance_code_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_attendance_code_definitions_property_code_description_key" ON "hr_attendance_code_definitions"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "hr_attendance_code_definitions_property_code_row_index_key" ON "hr_attendance_code_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_property_attendance_definitions_property_code_module_key_idx" ON "hr_property_attendance_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_property_attendance_definitions_property_code_row_index_key" ON "hr_property_attendance_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_category_code_definitions_property_code_module_key_idx" ON "hr_category_code_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_category_code_definitions_property_code_name_key" ON "hr_category_code_definitions"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hr_category_code_definitions_property_code_row_index_key" ON "hr_category_code_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_employee_master1_property_code_module_key_idx" ON "hr_employee_master1"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_employee_master1_property_code_row_index_key" ON "hr_employee_master1"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_employee_master2_property_code_module_key_idx" ON "hr_employee_master2"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_employee_master2_property_code_row_index_key" ON "hr_employee_master2"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_employee_master3_property_code_module_key_idx" ON "hr_employee_master3"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_employee_master3_property_code_row_index_key" ON "hr_employee_master3"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hr_employee_master4_property_code_module_key_idx" ON "hr_employee_master4"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hr_employee_master4_property_code_row_index_key" ON "hr_employee_master4"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "fo_room_wise_feature_values_property_code_module_key_idx" ON "fo_room_wise_feature_values"("property_code", "module_key");

-- CreateIndex
CREATE INDEX "pos_setup_outlets_property_code_module_key_idx" ON "pos_setup_outlets"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_setup_outlets_property_code_name_key" ON "pos_setup_outlets"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "pos_setup_outlets_property_code_row_index_key" ON "pos_setup_outlets"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_outlet_sessions_property_code_module_key_idx" ON "pos_outlet_sessions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_outlet_sessions_property_code_description_key" ON "pos_outlet_sessions"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_outlet_sessions_property_code_row_index_key" ON "pos_outlet_sessions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_outlet_order_types_property_code_module_key_idx" ON "pos_outlet_order_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_outlet_order_types_property_code_description_key" ON "pos_outlet_order_types"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_outlet_order_types_property_code_row_index_key" ON "pos_outlet_order_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_link_outlet_sessions_property_code_module_key_idx" ON "pos_link_outlet_sessions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_link_outlet_sessions_property_code_row_index_key" ON "pos_link_outlet_sessions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_link_outlet_order_types_property_code_module_key_idx" ON "pos_link_outlet_order_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_link_outlet_order_types_property_code_row_index_key" ON "pos_link_outlet_order_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_nc_departments_property_code_module_key_idx" ON "pos_nc_departments"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_nc_departments_property_code_description_key" ON "pos_nc_departments"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_nc_departments_property_code_row_index_key" ON "pos_nc_departments"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_menu_groups_property_code_module_key_idx" ON "pos_menu_groups"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_menu_groups_property_code_description_key" ON "pos_menu_groups"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_menu_groups_property_code_row_index_key" ON "pos_menu_groups"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_servers_property_code_module_key_idx" ON "pos_servers"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_servers_property_code_description_key" ON "pos_servers"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_servers_property_code_row_index_key" ON "pos_servers"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_touch_screen_groups_property_code_module_key_idx" ON "pos_touch_screen_groups"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_touch_screen_groups_property_code_description_key" ON "pos_touch_screen_groups"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_touch_screen_groups_property_code_row_index_key" ON "pos_touch_screen_groups"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_table_master_property_code_module_key_idx" ON "pos_table_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_table_master_property_code_row_index_key" ON "pos_table_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_kitchens_property_code_module_key_idx" ON "pos_kitchens"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_kitchens_property_code_description_key" ON "pos_kitchens"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_kitchens_property_code_row_index_key" ON "pos_kitchens"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_open_item_definitions_property_code_module_key_idx" ON "pos_open_item_definitions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_open_item_definitions_property_code_row_index_key" ON "pos_open_item_definitions"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_menu_master_property_code_module_key_idx" ON "pos_menu_master"("property_code", "module_key");

-- CreateIndex
CREATE INDEX "pos_menu_master_property_code_outlet_code_item_code_descrip_idx" ON "pos_menu_master"("property_code", "outlet_code", "item_code", "description");

-- CreateIndex
CREATE INDEX "pos_group_modifiers_property_code_module_key_idx" ON "pos_group_modifiers"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_group_modifiers_property_code_description_key" ON "pos_group_modifiers"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "pos_group_modifiers_property_code_row_index_key" ON "pos_group_modifiers"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_modifier_master_property_code_module_key_idx" ON "pos_modifier_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_modifier_master_property_code_modifier_name_key" ON "pos_modifier_master"("property_code", "modifier_name");

-- CreateIndex
CREATE UNIQUE INDEX "pos_modifier_master_property_code_row_index_key" ON "pos_modifier_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "pos_link_items_groups_property_code_module_key_idx" ON "pos_link_items_groups"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "pos_link_items_groups_property_code_row_index_key" ON "pos_link_items_groups"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "acr_company_types_property_code_module_key_idx" ON "acr_company_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "acr_company_types_property_code_description_key" ON "acr_company_types"("property_code", "description");

-- CreateIndex
CREATE UNIQUE INDEX "acr_company_types_property_code_row_index_key" ON "acr_company_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "acr_aging_details_property_code_module_key_idx" ON "acr_aging_details"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "acr_aging_details_property_code_to_days_key" ON "acr_aging_details"("property_code", "to_days");

-- CreateIndex
CREATE UNIQUE INDEX "acr_aging_details_property_code_row_index_key" ON "acr_aging_details"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "acr_collection_executives_property_code_module_key_idx" ON "acr_collection_executives"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "acr_collection_executives_property_code_executive_name_key" ON "acr_collection_executives"("property_code", "executive_name");

-- CreateIndex
CREATE UNIQUE INDEX "acr_collection_executives_property_code_row_index_key" ON "acr_collection_executives"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "acr_company_profiles_property_code_module_key_idx" ON "acr_company_profiles"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "acr_company_profiles_property_code_row_index_key" ON "acr_company_profiles"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "acr_opening_balances_property_code_module_key_idx" ON "acr_opening_balances"("property_code", "module_key");

-- CreateIndex
CREATE INDEX "hk_house_keeping_staff_property_code_module_key_idx" ON "hk_house_keeping_staff"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hk_house_keeping_staff_property_code_name_key" ON "hk_house_keeping_staff"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hk_house_keeping_staff_property_code_row_index_key" ON "hk_house_keeping_staff"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hk_laundry_service_types_property_code_module_key_idx" ON "hk_laundry_service_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_service_types_property_code_name_key" ON "hk_laundry_service_types"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_service_types_property_code_row_index_key" ON "hk_laundry_service_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hk_laundry_rate_types_property_code_module_key_idx" ON "hk_laundry_rate_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_rate_types_property_code_name_key" ON "hk_laundry_rate_types"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_rate_types_property_code_row_index_key" ON "hk_laundry_rate_types"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hk_laundry_item_master_property_code_module_key_idx" ON "hk_laundry_item_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_item_master_property_code_name_key" ON "hk_laundry_item_master"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_item_master_property_code_short_name_key" ON "hk_laundry_item_master"("property_code", "short_name");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_item_master_property_code_row_index_key" ON "hk_laundry_item_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "hk_laundry_rate_master_property_code_module_key_idx" ON "hk_laundry_rate_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "hk_laundry_rate_master_property_code_row_index_key" ON "hk_laundry_rate_master"("property_code", "row_index");

-- CreateIndex
CREATE INDEX "bqt_banquet_block_reasons_property_code_module_key_idx" ON "bqt_banquet_block_reasons"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_banquet_block_reasons_property_code_code_key" ON "bqt_banquet_block_reasons"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_banquet_block_reasons_property_code_description_key" ON "bqt_banquet_block_reasons"("property_code", "description");

-- CreateIndex
CREATE INDEX "bqt_floor_property_code_module_key_idx" ON "bqt_floor"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_floor_property_code_code_key" ON "bqt_floor"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_floor_property_code_long_name_key" ON "bqt_floor"("property_code", "long_name");

-- CreateIndex
CREATE INDEX "bqt_item_type_property_code_module_key_idx" ON "bqt_item_type"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_item_type_property_code_code_key" ON "bqt_item_type"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_item_type_property_code_description_key" ON "bqt_item_type"("property_code", "description");

-- CreateIndex
CREATE INDEX "bqt_pos_menu_groups_property_code_module_key_idx" ON "bqt_pos_menu_groups"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_pos_menu_groups_property_code_code_key" ON "bqt_pos_menu_groups"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_pos_menu_groups_property_code_description_key" ON "bqt_pos_menu_groups"("property_code", "description");

-- CreateIndex
CREATE INDEX "bqt_reservation_status_property_code_module_key_idx" ON "bqt_reservation_status"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_reservation_status_property_code_code_key" ON "bqt_reservation_status"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_reservation_status_property_code_long_name_key" ON "bqt_reservation_status"("property_code", "long_name");

-- CreateIndex
CREATE INDEX "bqt_banquet_menu_groups_property_code_module_key_idx" ON "bqt_banquet_menu_groups"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_banquet_menu_groups_property_code_code_key" ON "bqt_banquet_menu_groups"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_banquet_menu_groups_property_code_long_name_key" ON "bqt_banquet_menu_groups"("property_code", "long_name");

-- CreateIndex
CREATE INDEX "bqt_category_property_code_module_key_idx" ON "bqt_category"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_category_property_code_code_key" ON "bqt_category"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_category_property_code_category_name_key" ON "bqt_category"("property_code", "category_name");

-- CreateIndex
CREATE INDEX "bqt_sub_category_property_code_module_key_idx" ON "bqt_sub_category"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_sub_category_property_code_code_key" ON "bqt_sub_category"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_sub_category_property_code_sub_category_name_key" ON "bqt_sub_category"("property_code", "sub_category_name");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_subcat_parent_name_key" ON "bqt_sub_category"("property_code", "category", "sub_category_name");

-- CreateIndex
CREATE INDEX "bqt_equipment_master_property_code_module_key_idx" ON "bqt_equipment_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_equipment_master_property_code_code_key" ON "bqt_equipment_master"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_equipment_master_property_code_equipment_name_key" ON "bqt_equipment_master"("property_code", "equipment_name");

-- CreateIndex
CREATE INDEX "bqt_associated_room_property_code_module_key_idx" ON "bqt_associated_room"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_associated_room_property_code_code_key" ON "bqt_associated_room"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_associated_room_property_code_associated_room_name_key" ON "bqt_associated_room"("property_code", "associated_room_name");

-- CreateIndex
CREATE INDEX "bqt_function_room_features_property_code_module_key_idx" ON "bqt_function_room_features"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_features_property_code_code_key" ON "bqt_function_room_features"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_features_property_code_description_key" ON "bqt_function_room_features"("property_code", "description");

-- CreateIndex
CREATE INDEX "bqt_function_room_setup_style_property_code_module_key_idx" ON "bqt_function_room_setup_style"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_setup_style_property_code_code_key" ON "bqt_function_room_setup_style"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_setup_style_property_code_long_name_key" ON "bqt_function_room_setup_style"("property_code", "long_name");

-- CreateIndex
CREATE INDEX "bqt_cancellation_policy_property_code_module_key_idx" ON "bqt_cancellation_policy"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_cancellation_policy_property_code_code_days_from_key" ON "bqt_cancellation_policy"("property_code", "code", "days_from");

-- CreateIndex
CREATE INDEX "bqt_function_room_1_property_code_module_key_idx" ON "bqt_function_room_1"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_1_property_code_code_key" ON "bqt_function_room_1"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_1_property_code_long_name_key" ON "bqt_function_room_1"("property_code", "long_name");

-- CreateIndex
CREATE INDEX "bqt_function_room_2_property_code_module_key_idx" ON "bqt_function_room_2"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_2_property_code_function_room_associated__key" ON "bqt_function_room_2"("property_code", "function_room", "associated_room");

-- CreateIndex
CREATE INDEX "bqt_function_room_3_property_code_module_key_idx" ON "bqt_function_room_3"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_3_property_code_function_room_features_key" ON "bqt_function_room_3"("property_code", "function_room", "features");

-- CreateIndex
CREATE INDEX "bqt_function_room_4_property_code_module_key_idx" ON "bqt_function_room_4"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_function_room_4_property_code_function_room_seating_sty_key" ON "bqt_function_room_4"("property_code", "function_room", "seating_style");

-- CreateIndex
CREATE INDEX "bqt_event_types_property_code_module_key_idx" ON "bqt_event_types"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_event_types_property_code_code_key" ON "bqt_event_types"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_event_types_property_code_description_key" ON "bqt_event_types"("property_code", "description");

-- CreateIndex
CREATE INDEX "bqt_banquet_menu_master_property_code_module_key_idx" ON "bqt_banquet_menu_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_banquet_menu_master_property_code_item_code_name_descri_key" ON "bqt_banquet_menu_master"("property_code", "item_code", "name", "description");

-- CreateIndex
CREATE INDEX "bqt_item_classification_property_code_module_key_idx" ON "bqt_item_classification"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_item_classification_property_code_item_code_key" ON "bqt_item_classification"("property_code", "item_code");

-- CreateIndex
CREATE INDEX "bqt_service_managers_property_code_module_key_idx" ON "bqt_service_managers"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_service_managers_property_code_code_key" ON "bqt_service_managers"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "bqt_service_managers_property_code_name_key" ON "bqt_service_managers"("property_code", "name");

-- CreateIndex
CREATE INDEX "mm_stores_creation_property_code_module_key_idx" ON "mm_stores_creation"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mm_stores_creation_property_code_store_code_key" ON "mm_stores_creation"("property_code", "store_code");

-- CreateIndex
CREATE UNIQUE INDEX "mm_stores_creation_property_code_name_key" ON "mm_stores_creation"("property_code", "name");

-- CreateIndex
CREATE INDEX "mm_item_groups_property_code_module_key_idx" ON "mm_item_groups"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mm_item_groups_property_code_group_code_key" ON "mm_item_groups"("property_code", "group_code");

-- CreateIndex
CREATE UNIQUE INDEX "mm_item_groups_property_code_name_key" ON "mm_item_groups"("property_code", "name");

-- CreateIndex
CREATE INDEX "mm_item_locations_property_code_module_key_idx" ON "mm_item_locations"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mm_item_locations_property_code_location_code_key" ON "mm_item_locations"("property_code", "location_code");

-- CreateIndex
CREATE UNIQUE INDEX "mm_item_locations_property_code_description_key" ON "mm_item_locations"("property_code", "description");

-- CreateIndex
CREATE INDEX "mm_inventory_master_property_code_module_key_idx" ON "mm_inventory_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mm_inventory_master_property_code_item_code_key" ON "mm_inventory_master"("property_code", "item_code");

-- CreateIndex
CREATE INDEX "mm_terms_of_payment_property_code_module_key_idx" ON "mm_terms_of_payment"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mm_terms_of_payment_property_code_code_key" ON "mm_terms_of_payment"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "mm_terms_of_payment_property_code_long_name_key" ON "mm_terms_of_payment"("property_code", "long_name");

-- CreateIndex
CREATE INDEX "mm_vendor_master_property_code_module_key_idx" ON "mm_vendor_master"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "mm_vendor_master_property_code_supplier_code_key" ON "mm_vendor_master"("property_code", "supplier_code");

-- CreateIndex
CREATE UNIQUE INDEX "mm_vendor_master_property_code_name_key" ON "mm_vendor_master"("property_code", "name");

-- CreateIndex
CREATE INDEX "gs_property_details_property_code_module_key_idx" ON "gs_property_details"("property_code", "module_key");

-- CreateIndex
CREATE INDEX "gs_auto_email_property_code_module_key_idx" ON "gs_auto_email"("property_code", "module_key");

-- CreateIndex
CREATE INDEX "gs_departments_property_code_module_key_idx" ON "gs_departments"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_departments_property_code_code_key" ON "gs_departments"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_departments_property_code_description_key" ON "gs_departments"("property_code", "description");

-- CreateIndex
CREATE INDEX "gs_cost_centers_property_code_module_key_idx" ON "gs_cost_centers"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_cost_centers_property_code_code_key" ON "gs_cost_centers"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_cost_centers_property_code_description_key" ON "gs_cost_centers"("property_code", "description");

-- CreateIndex
CREATE INDEX "gs_designations_property_code_module_key_idx" ON "gs_designations"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_designations_property_code_code_key" ON "gs_designations"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_designations_property_code_description_key" ON "gs_designations"("property_code", "description");

-- CreateIndex
CREATE INDEX "gs_uom_property_code_module_key_idx" ON "gs_uom"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_uom_property_code_code_key" ON "gs_uom"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_uom_property_code_name_key" ON "gs_uom"("property_code", "name");

-- CreateIndex
CREATE INDEX "gs_reason_codes_property_code_module_key_idx" ON "gs_reason_codes"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_reason_codes_property_code_module_code_key" ON "gs_reason_codes"("property_code", "module", "code");

-- CreateIndex
CREATE INDEX "gs_currencies_property_code_module_key_idx" ON "gs_currencies"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_currencies_property_code_currency_code_key" ON "gs_currencies"("property_code", "currency_code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_currencies_property_code_name_key" ON "gs_currencies"("property_code", "name");

-- CreateIndex
CREATE INDEX "gs_exchange_rates_property_code_module_key_idx" ON "gs_exchange_rates"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_exchange_rates_property_code_currency_code_key" ON "gs_exchange_rates"("property_code", "currency_code");

-- CreateIndex
CREATE INDEX "gs_tax_codes_property_code_module_key_idx" ON "gs_tax_codes"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_tax_codes_property_code_tax_code_key" ON "gs_tax_codes"("property_code", "tax_code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_tax_codes_property_code_name_key" ON "gs_tax_codes"("property_code", "name");

-- CreateIndex
CREATE INDEX "gs_tax_structures_property_code_module_key_idx" ON "gs_tax_structures"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_tax_structures_property_code_revenue_name_key" ON "gs_tax_structures"("property_code", "revenue_name");

-- CreateIndex
CREATE INDEX "gs_credit_cards_property_code_module_key_idx" ON "gs_credit_cards"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_credit_cards_property_code_credit_card_type_key" ON "gs_credit_cards"("property_code", "credit_card_type");

-- CreateIndex
CREATE INDEX "gs_religions_property_code_module_key_idx" ON "gs_religions"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_religions_property_code_code_key" ON "gs_religions"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_religions_property_code_description_key" ON "gs_religions"("property_code", "description");

-- CreateIndex
CREATE INDEX "gs_occupations_property_code_module_key_idx" ON "gs_occupations"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_occupations_property_code_code_key" ON "gs_occupations"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_occupations_property_code_description_key" ON "gs_occupations"("property_code", "description");

-- CreateIndex
CREATE INDEX "gs_upi_mode_property_code_module_key_idx" ON "gs_upi_mode"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_upi_mode_property_code_code_key" ON "gs_upi_mode"("property_code", "code");

-- CreateIndex
CREATE UNIQUE INDEX "gs_upi_mode_property_code_description_key" ON "gs_upi_mode"("property_code", "description");

-- CreateIndex
CREATE INDEX "gs_user_creation_1_property_code_module_key_idx" ON "gs_user_creation_1"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_user_creation_1_property_code_name_key" ON "gs_user_creation_1"("property_code", "name");

-- CreateIndex
CREATE UNIQUE INDEX "gs_user_creation_1_property_code_short_name_key" ON "gs_user_creation_1"("property_code", "short_name");

-- CreateIndex
CREATE INDEX "gs_user_creation_2_property_code_module_key_idx" ON "gs_user_creation_2"("property_code", "module_key");

-- CreateIndex
CREATE UNIQUE INDEX "gs_user_creation_2_property_code_name_key" ON "gs_user_creation_2"("property_code", "name");

-- CreateIndex
CREATE INDEX "gs_tax_structure_rates_property_code_module_key_idx" ON "gs_tax_structure_rates"("property_code", "module_key");

-- AddForeignKey
ALTER TABLE "property_modules" ADD CONSTRAINT "property_modules_property_code_fkey" FOREIGN KEY ("property_code") REFERENCES "properties"("property_code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_rows" ADD CONSTRAINT "module_rows_property_code_module_key_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_rows" ADD CONSTRAINT "module_rows_module_key_screen_key_fkey" FOREIGN KEY ("module_key", "screen_key") REFERENCES "module_screens"("module_key", "screen_key") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "api_sessions" ADD CONSTRAINT "api_sessions_property_code_fkey" FOREIGN KEY ("property_code") REFERENCES "properties"("property_code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "api_sessions" ADD CONSTRAINT "api_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "api_sessions" ADD CONSTRAINT "api_sessions_property_user_property_fkey" FOREIGN KEY ("property_user_id", "property_code") REFERENCES "app_users"("id", "property_code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app_users" ADD CONSTRAINT "app_users_property_code_fkey" FOREIGN KEY ("property_code") REFERENCES "properties"("property_code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app_user_modules" ADD CONSTRAINT "app_user_modules_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "app_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_screen_states" ADD CONSTRAINT "property_screen_states_property_code_module_key_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_screen_states" ADD CONSTRAINT "property_screen_states_module_key_screen_key_fkey" FOREIGN KEY ("module_key", "screen_key") REFERENCES "module_screens"("module_key", "screen_key") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_meal_plans" ADD CONSTRAINT "fo_meal_plans_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_plan_rate_master" ADD CONSTRAINT "fo_plan_rate_master_property_code_plan_code_fkey" FOREIGN KEY ("property_code", "plan_code") REFERENCES "fo_meal_plans"("property_code", "plan_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_plan_rate_master" ADD CONSTRAINT "fo_plan_rate_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_types" ADD CONSTRAINT "fo_room_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_rate_master" ADD CONSTRAINT "fo_room_rate_master_property_code_room_type_fkey" FOREIGN KEY ("property_code", "room_type") REFERENCES "fo_room_types"("property_code", "room_type_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_rate_master" ADD CONSTRAINT "fo_room_rate_master_property_code_meal_plan_fkey" FOREIGN KEY ("property_code", "meal_plan") REFERENCES "fo_meal_plans"("property_code", "plan_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_rate_master" ADD CONSTRAINT "fo_room_rate_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_master" ADD CONSTRAINT "fo_room_master_property_code_room_type_fkey" FOREIGN KEY ("property_code", "room_type") REFERENCES "fo_room_types"("property_code", "room_type_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_master" ADD CONSTRAINT "fo_room_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_connecting_opposite_rooms" ADD CONSTRAINT "fo_connecting_opposite_rooms_property_code_from_room_fkey" FOREIGN KEY ("property_code", "from_room") REFERENCES "fo_room_master"("property_code", "room_no") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_connecting_opposite_rooms" ADD CONSTRAINT "fo_connecting_opposite_rooms_property_code_to_room_fkey" FOREIGN KEY ("property_code", "to_room") REFERENCES "fo_room_master"("property_code", "room_no") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_connecting_opposite_rooms" ADD CONSTRAINT "fo_connecting_opposite_rooms_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_features" ADD CONSTRAINT "fo_room_features_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_wise_features" ADD CONSTRAINT "fo_room_wise_features_property_code_room_no_fkey" FOREIGN KEY ("property_code", "room_no") REFERENCES "fo_room_master"("property_code", "room_no") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_wise_features" ADD CONSTRAINT "fo_room_wise_features_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_company_types" ADD CONSTRAINT "fo_company_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_business_sources" ADD CONSTRAINT "fo_business_sources_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_market_segments" ADD CONSTRAINT "fo_market_segments_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_guest_status" ADD CONSTRAINT "fo_guest_status_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservation_mode" ADD CONSTRAINT "fo_reservation_mode_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_flight_master" ADD CONSTRAINT "fo_flight_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_revenue_codes" ADD CONSTRAINT "fo_revenue_codes_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_billing_instructions" ADD CONSTRAINT "fo_billing_instructions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_outlet_settlements" ADD CONSTRAINT "fo_outlet_settlements_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_pay_modes" ADD CONSTRAINT "fo_pay_modes_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_paid_out_reasons" ADD CONSTRAINT "fo_paid_out_reasons_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_block_reasons" ADD CONSTRAINT "fo_block_reasons_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_vehicle_definition" ADD CONSTRAINT "fo_vehicle_definition_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_guest_trace" ADD CONSTRAINT "fo_guest_trace_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_guest_preferences" ADD CONSTRAINT "fo_guest_preferences_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_company_profile" ADD CONSTRAINT "fo_company_profile_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations1" ADD CONSTRAINT "fo_reservations1_property_code_room_type_fkey" FOREIGN KEY ("property_code", "room_type") REFERENCES "fo_room_types"("property_code", "room_type_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations1" ADD CONSTRAINT "fo_reservations1_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_plan_code_fkey" FOREIGN KEY ("property_code", "plan_code") REFERENCES "fo_meal_plans"("property_code", "plan_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_pay_mode_fkey" FOREIGN KEY ("property_code", "pay_mode") REFERENCES "fo_pay_modes"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_billing_instructions_fkey" FOREIGN KEY ("property_code", "billing_instructions") REFERENCES "fo_billing_instructions"("property_code", "description") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_market_segment_name_fkey" FOREIGN KEY ("property_code", "market_segment_name") REFERENCES "fo_market_segments"("property_code", "name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_business_source_name_fkey" FOREIGN KEY ("property_code", "business_source_name") REFERENCES "fo_business_sources"("property_code", "name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_reservation_mode_fkey" FOREIGN KEY ("property_code", "reservation_mode") REFERENCES "fo_reservation_mode"("property_code", "name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_code_reservation_number_fkey" FOREIGN KEY ("property_code", "reservation_number") REFERENCES "fo_reservations1"("property_code", "reservation_number") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_reservations2" ADD CONSTRAINT "fo_reservations2_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_guest_history1" ADD CONSTRAINT "fo_guest_history1_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_guest_history2" ADD CONSTRAINT "fo_guest_history2_property_code_code_fkey" FOREIGN KEY ("property_code", "code") REFERENCES "fo_guest_history1"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_guest_history2" ADD CONSTRAINT "fo_guest_history2_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_main_heads" ADD CONSTRAINT "fin_main_heads_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_sub_heads" ADD CONSTRAINT "fin_sub_heads_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_chart_of_accounts" ADD CONSTRAINT "fin_chart_of_accounts_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_sub_ledger" ADD CONSTRAINT "fin_sub_ledger_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_transaction_types" ADD CONSTRAINT "fin_transaction_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_locations" ADD CONSTRAINT "mnt_locations_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_equipment_categories" ADD CONSTRAINT "mnt_equipment_categories_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_cost_categories" ADD CONSTRAINT "mnt_cost_categories_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_shifts" ADD CONSTRAINT "mnt_shifts_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_service_types" ADD CONSTRAINT "mnt_service_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_service_rhythms" ADD CONSTRAINT "mnt_service_rhythms_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_skills" ADD CONSTRAINT "mnt_skills_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_employees" ADD CONSTRAINT "mnt_employees_property_code_skill_fkey" FOREIGN KEY ("property_code", "skill") REFERENCES "mnt_skills"("property_code", "long_name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_employees" ADD CONSTRAINT "mnt_employees_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_complaint_priorities" ADD CONSTRAINT "mnt_complaint_priorities_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_complaint_types" ADD CONSTRAINT "mnt_complaint_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_equipment_master" ADD CONSTRAINT "mnt_equipment_master_property_code_category_fkey" FOREIGN KEY ("property_code", "category") REFERENCES "mnt_equipment_categories"("property_code", "long_name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_equipment_master" ADD CONSTRAINT "mnt_equipment_master_property_code_location_fkey" FOREIGN KEY ("property_code", "location") REFERENCES "mnt_locations"("property_code", "long_name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mnt_equipment_master" ADD CONSTRAINT "mnt_equipment_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_bank_definitions" ADD CONSTRAINT "hr_bank_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_branch_code_definitions" ADD CONSTRAINT "hr_branch_code_definitions_property_code_bank_code_fkey" FOREIGN KEY ("property_code", "bank_code") REFERENCES "hr_bank_definitions"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_branch_code_definitions" ADD CONSTRAINT "hr_branch_code_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_language_definitions" ADD CONSTRAINT "hr_language_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_grade_definitions" ADD CONSTRAINT "hr_grade_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_ed_code_definitions" ADD CONSTRAINT "hr_ed_code_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_attendance_code_definitions" ADD CONSTRAINT "hr_attendance_code_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_property_attendance_definitions" ADD CONSTRAINT "hr_property_attendance_definitions_property_code_code_fkey" FOREIGN KEY ("property_code", "code") REFERENCES "hr_attendance_code_definitions"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_property_attendance_definitions" ADD CONSTRAINT "hr_property_attendance_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_category_code_definitions" ADD CONSTRAINT "hr_category_code_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master1" ADD CONSTRAINT "hr_employee_master1_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master2" ADD CONSTRAINT "hr_employee_master2_property_code_employee_id_fkey" FOREIGN KEY ("property_code", "employee_id") REFERENCES "hr_employee_master1"("property_code", "employee_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master2" ADD CONSTRAINT "hr_employee_master2_property_code_bank_name_fkey" FOREIGN KEY ("property_code", "bank_name") REFERENCES "hr_bank_definitions"("property_code", "name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master2" ADD CONSTRAINT "hr_employee_master2_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master3" ADD CONSTRAINT "hr_employee_master3_property_code_employee_id_fkey" FOREIGN KEY ("property_code", "employee_id") REFERENCES "hr_employee_master1"("property_code", "employee_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master3" ADD CONSTRAINT "hr_employee_master3_property_code_grade_fkey" FOREIGN KEY ("property_code", "grade") REFERENCES "hr_grade_definitions"("property_code", "description") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master3" ADD CONSTRAINT "hr_employee_master3_property_code_category_fkey" FOREIGN KEY ("property_code", "category") REFERENCES "hr_category_code_definitions"("property_code", "name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master3" ADD CONSTRAINT "hr_employee_master3_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master4" ADD CONSTRAINT "hr_employee_master4_property_code_employee_code_fkey" FOREIGN KEY ("property_code", "employee_code") REFERENCES "hr_employee_master1"("property_code", "employee_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master4" ADD CONSTRAINT "hr_employee_master4_property_code_ed_code_fkey" FOREIGN KEY ("property_code", "ed_code") REFERENCES "hr_ed_code_definitions"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hr_employee_master4" ADD CONSTRAINT "hr_employee_master4_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_wise_feature_values" ADD CONSTRAINT "fo_room_wise_feature_values_property_code_room_no_fkey" FOREIGN KEY ("property_code", "room_no") REFERENCES "fo_room_wise_features"("property_code", "room_no") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fo_room_wise_feature_values" ADD CONSTRAINT "fo_room_wise_feature_values_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_setup_outlets" ADD CONSTRAINT "pos_setup_outlets_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_outlet_sessions" ADD CONSTRAINT "pos_outlet_sessions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_outlet_order_types" ADD CONSTRAINT "pos_outlet_order_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_outlet_sessions" ADD CONSTRAINT "pos_link_outlet_sessions_property_code_outlet_fkey" FOREIGN KEY ("property_code", "outlet") REFERENCES "pos_setup_outlets"("property_code", "outlet_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_outlet_sessions" ADD CONSTRAINT "pos_link_outlet_sessions_property_code_session_fkey" FOREIGN KEY ("property_code", "session") REFERENCES "pos_outlet_sessions"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_outlet_sessions" ADD CONSTRAINT "pos_link_outlet_sessions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_outlet_order_types" ADD CONSTRAINT "pos_link_outlet_order_types_property_code_outlet_code_fkey" FOREIGN KEY ("property_code", "outlet_code") REFERENCES "pos_setup_outlets"("property_code", "outlet_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_outlet_order_types" ADD CONSTRAINT "pos_link_outlet_order_types_property_code_kot_type_fkey" FOREIGN KEY ("property_code", "kot_type") REFERENCES "pos_outlet_order_types"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_outlet_order_types" ADD CONSTRAINT "pos_link_outlet_order_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_nc_departments" ADD CONSTRAINT "pos_nc_departments_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_menu_groups" ADD CONSTRAINT "pos_menu_groups_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_servers" ADD CONSTRAINT "pos_servers_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_touch_screen_groups" ADD CONSTRAINT "pos_touch_screen_groups_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_table_master" ADD CONSTRAINT "pos_table_master_property_code_outlet_fkey" FOREIGN KEY ("property_code", "outlet") REFERENCES "pos_setup_outlets"("property_code", "outlet_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_table_master" ADD CONSTRAINT "pos_table_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_kitchens" ADD CONSTRAINT "pos_kitchens_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_open_item_definitions" ADD CONSTRAINT "pos_open_item_definitions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_menu_master" ADD CONSTRAINT "pos_menu_master_property_code_outlet_code_fkey" FOREIGN KEY ("property_code", "outlet_code") REFERENCES "pos_setup_outlets"("property_code", "outlet_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_menu_master" ADD CONSTRAINT "pos_menu_master_property_code_menu_group_fkey" FOREIGN KEY ("property_code", "menu_group") REFERENCES "pos_menu_groups"("property_code", "description") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_menu_master" ADD CONSTRAINT "pos_menu_master_property_code_kitchen_code_fkey" FOREIGN KEY ("property_code", "kitchen_code") REFERENCES "pos_kitchens"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_menu_master" ADD CONSTRAINT "pos_menu_master_property_code_touch_screen_group_fkey" FOREIGN KEY ("property_code", "touch_screen_group") REFERENCES "pos_touch_screen_groups"("property_code", "description") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_menu_master" ADD CONSTRAINT "pos_menu_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_group_modifiers" ADD CONSTRAINT "pos_group_modifiers_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_modifier_master" ADD CONSTRAINT "pos_modifier_master_property_code_group_fkey" FOREIGN KEY ("property_code", "group") REFERENCES "pos_group_modifiers"("property_code", "description") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_modifier_master" ADD CONSTRAINT "pos_modifier_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_items_groups" ADD CONSTRAINT "pos_link_items_groups_property_code_outlet_code_fkey" FOREIGN KEY ("property_code", "outlet_code") REFERENCES "pos_setup_outlets"("property_code", "outlet_code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_items_groups" ADD CONSTRAINT "pos_link_items_groups_property_code_group_fkey" FOREIGN KEY ("property_code", "group") REFERENCES "pos_group_modifiers"("property_code", "description") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pos_link_items_groups" ADD CONSTRAINT "pos_link_items_groups_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "acr_company_types" ADD CONSTRAINT "acr_company_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "acr_aging_details" ADD CONSTRAINT "acr_aging_details_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "acr_collection_executives" ADD CONSTRAINT "acr_collection_executives_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "acr_company_profiles" ADD CONSTRAINT "acr_company_profiles_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "acr_opening_balances" ADD CONSTRAINT "acr_opening_balances_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_house_keeping_staff" ADD CONSTRAINT "hk_house_keeping_staff_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_service_types" ADD CONSTRAINT "hk_laundry_service_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_rate_types" ADD CONSTRAINT "hk_laundry_rate_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_item_master" ADD CONSTRAINT "hk_laundry_item_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_rate_master" ADD CONSTRAINT "hk_laundry_rate_master_property_code_code_fkey" FOREIGN KEY ("property_code", "code") REFERENCES "hk_laundry_item_master"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_rate_master" ADD CONSTRAINT "hk_laundry_rate_master_property_code_service_type_fkey" FOREIGN KEY ("property_code", "service_type") REFERENCES "hk_laundry_service_types"("property_code", "code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_rate_master" ADD CONSTRAINT "hk_laundry_rate_master_property_code_rate_type_fkey" FOREIGN KEY ("property_code", "rate_type") REFERENCES "hk_laundry_rate_types"("property_code", "name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hk_laundry_rate_master" ADD CONSTRAINT "hk_laundry_rate_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_banquet_block_reasons" ADD CONSTRAINT "bqt_banquet_block_reasons_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_floor" ADD CONSTRAINT "bqt_floor_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_item_type" ADD CONSTRAINT "bqt_item_type_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_pos_menu_groups" ADD CONSTRAINT "bqt_pos_menu_groups_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_reservation_status" ADD CONSTRAINT "bqt_reservation_status_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_banquet_menu_groups" ADD CONSTRAINT "bqt_banquet_menu_groups_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_category" ADD CONSTRAINT "bqt_category_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_sub_category" ADD CONSTRAINT "bqt_sub_category_property_code_category_fkey" FOREIGN KEY ("property_code", "category") REFERENCES "bqt_category"("property_code", "category_name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_sub_category" ADD CONSTRAINT "bqt_sub_category_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_equipment_master" ADD CONSTRAINT "bqt_equipment_master_property_code_category_sub_category_n_fkey" FOREIGN KEY ("property_code", "category", "sub_category_name") REFERENCES "bqt_sub_category"("property_code", "category", "sub_category_name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_equipment_master" ADD CONSTRAINT "bqt_equipment_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_associated_room" ADD CONSTRAINT "bqt_associated_room_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_function_room_features" ADD CONSTRAINT "bqt_function_room_features_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_function_room_setup_style" ADD CONSTRAINT "bqt_function_room_setup_style_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_cancellation_policy" ADD CONSTRAINT "bqt_cancellation_policy_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_function_room_1" ADD CONSTRAINT "bqt_function_room_1_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_function_room_2" ADD CONSTRAINT "bqt_function_room_2_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_function_room_3" ADD CONSTRAINT "bqt_function_room_3_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_function_room_4" ADD CONSTRAINT "bqt_function_room_4_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_event_types" ADD CONSTRAINT "bqt_event_types_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_banquet_menu_master" ADD CONSTRAINT "bqt_banquet_menu_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_item_classification" ADD CONSTRAINT "bqt_item_classification_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bqt_service_managers" ADD CONSTRAINT "bqt_service_managers_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mm_stores_creation" ADD CONSTRAINT "mm_stores_creation_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mm_item_groups" ADD CONSTRAINT "mm_item_groups_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mm_item_locations" ADD CONSTRAINT "mm_item_locations_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mm_inventory_master" ADD CONSTRAINT "mm_inventory_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mm_terms_of_payment" ADD CONSTRAINT "mm_terms_of_payment_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mm_vendor_master" ADD CONSTRAINT "mm_vendor_master_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_property_details" ADD CONSTRAINT "gs_property_details_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_auto_email" ADD CONSTRAINT "gs_auto_email_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_departments" ADD CONSTRAINT "gs_departments_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_cost_centers" ADD CONSTRAINT "gs_cost_centers_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_designations" ADD CONSTRAINT "gs_designations_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_uom" ADD CONSTRAINT "gs_uom_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_reason_codes" ADD CONSTRAINT "gs_reason_codes_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_currencies" ADD CONSTRAINT "gs_currencies_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_exchange_rates" ADD CONSTRAINT "gs_exchange_rates_property_code_currency_code_fkey" FOREIGN KEY ("property_code", "currency_code") REFERENCES "gs_currencies"("property_code", "currency_code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_exchange_rates" ADD CONSTRAINT "gs_exchange_rates_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_tax_codes" ADD CONSTRAINT "gs_tax_codes_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_tax_structures" ADD CONSTRAINT "gs_tax_structures_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_credit_cards" ADD CONSTRAINT "gs_credit_cards_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_religions" ADD CONSTRAINT "gs_religions_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_occupations" ADD CONSTRAINT "gs_occupations_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_upi_mode" ADD CONSTRAINT "gs_upi_mode_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_user_creation_1" ADD CONSTRAINT "gs_user_creation_1_property_code_designation_fkey" FOREIGN KEY ("property_code", "designation") REFERENCES "gs_designations"("property_code", "description") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_user_creation_1" ADD CONSTRAINT "gs_user_creation_1_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_user_creation_2" ADD CONSTRAINT "gs_user_creation_2_property_code_name_fkey" FOREIGN KEY ("property_code", "name") REFERENCES "gs_user_creation_1"("property_code", "name") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_user_creation_2" ADD CONSTRAINT "gs_user_creation_2_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_tax_structure_rates" ADD CONSTRAINT "gs_tax_structure_rates_property_code_revenue_name_fkey" FOREIGN KEY ("property_code", "revenue_name") REFERENCES "gs_tax_structures"("property_code", "revenue_name") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_tax_structure_rates" ADD CONSTRAINT "gs_tax_structure_rates_property_code_tax_code_fkey" FOREIGN KEY ("property_code", "tax_code") REFERENCES "gs_tax_codes"("property_code", "tax_code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gs_tax_structure_rates" ADD CONSTRAINT "gs_tax_structure_rates_property_module_fkey" FOREIGN KEY ("property_code", "module_key") REFERENCES "property_modules"("property_code", "module_key") ON DELETE CASCADE ON UPDATE CASCADE;

