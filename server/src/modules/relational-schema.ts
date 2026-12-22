import { HR_SCHEMA, HR_SCREEN_ORDER } from "./hr/hr.schema.js";
import { POS_SCHEMA, POS_SCREEN_ORDER } from "./pos/pos.schema.js";
import { ACR_SCHEMA, ACR_SCREEN_ORDER } from "./acr/acr.schema.js";
import { HK_SCHEMA, HK_SCREEN_ORDER } from "./hk/hk.schema.js";
import { BQT_SCHEMA, BQT_SCREEN_ORDER } from "./bqt/bqt.schema.js";
import { MM_SCHEMA, MM_SCREEN_ORDER } from "./mm/mm.schema.js";
import { GS_SCHEMA, GS_SCREEN_ORDER } from "./gs/gs.schema.js";

export type RelationalFieldKind = "string" | "decimal" | "int" | "boolean" | "date" | "time";
export interface RelationalField {
  key: string;
  column: string;
  kind: RelationalFieldKind;
  required: boolean;
  maxLength?: number;
  minLength?: number;
  min?: number;
  max?: number;
  precision?: number;
  scale?: number;
  choices?: readonly string[];
  secret?: boolean;
  startsWith?: string;
  email?: boolean;
  emails?: boolean;
}
export interface RelationalScreen { model: string; table: string; primaryKey: string[]; fields: RelationalField[] }

export const RELATIONAL_SCREENS: Record<string, RelationalScreen> = {
  ...Object.fromEntries(Object.entries(GS_SCHEMA).map(([key, screen]) => [`gs/${key}`, screen])),
  ...Object.fromEntries(Object.entries(BQT_SCHEMA).map(([key, screen]) => [`bqt/${key}`, screen])),
  ...Object.fromEntries(Object.entries(MM_SCHEMA).map(([key, screen]) => [`mm/${key}`, screen])),
  "fo/meal_plans": {
    model: "FoMealPlans",
    table: "fo_meal_plans",
    primaryKey: ["PlanCode"],
    fields: [{"key":"PlanCode","column":"plan_code","kind":"string","maxLength":3,"required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"Breakfast","column":"breakfast","kind":"string","maxLength":30,"required":true},{"key":"Lunch","column":"lunch","kind":"string","maxLength":30,"required":true},{"key":"Dinner","column":"dinner","kind":"string","maxLength":30,"required":true}]
  },
  "fo/plan_rate_master": {
    model: "FoPlanRateMaster",
    table: "fo_plan_rate_master",
    primaryKey: ["PlanCode"],
    fields: [{"key":"PlanCode","column":"plan_code","kind":"string","maxLength":3,"required":true},{"key":"Currency","column":"currency","kind":"string","maxLength":3,"required":true},{"key":"SingleRate","column":"single_rate","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"DoubleRate","column":"double_rate","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"TripleRate","column":"triple_rate","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"QuadrupleRate","column":"quadruple_rate","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"ExtraAdult","column":"extra_adult","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"ExtraChild","column":"extra_child","kind":"decimal","precision":18,"scale":2,"required":false}]
  },
  "fo/room_types": {
    model: "FoRoomTypes",
    table: "fo_room_types",
    primaryKey: ["RoomTypeCode"],
    fields: [{"key":"RoomTypeCode","column":"room_type_code","kind":"string","maxLength":3,"required":true},{"key":"DisplaySequence","column":"display_sequence","kind":"int","required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"TotalRooms","column":"total_rooms","kind":"int","required":true},{"key":"OverBookingPct","column":"over_booking_pct","kind":"decimal","precision":5,"scale":2,"required":false},{"key":"MaximumPax","column":"maximum_pax","kind":"int","required":true},{"key":"AdvancePct","column":"advance_pct","kind":"decimal","precision":5,"scale":2,"required":false},{"key":"CancellationPct","column":"cancellation_pct","kind":"decimal","precision":5,"scale":2,"required":false},{"key":"RetentionChargePct","column":"retention_charge_pct","kind":"decimal","precision":5,"scale":2,"required":false},{"key":"GroupCount","column":"group_count","kind":"int","required":false}]
  },
  "fo/room_rate_master": {
    model: "FoRoomRateMaster",
    table: "fo_room_rate_master",
    primaryKey: ["SrNo"],
    fields: [{"key":"RateCode","column":"rate_code","kind":"int","required":true},{"key":"RateType","column":"rate_type","kind":"string","maxLength":30,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":false},{"key":"ApplicableFrom","column":"applicable_from","kind":"date","required":true},{"key":"ApplicableTo","column":"applicable_to","kind":"date","required":true},{"key":"CurrencyCode","column":"currency_code","kind":"string","maxLength":3,"required":true},{"key":"RoomType","column":"room_type","kind":"string","maxLength":3,"required":true},{"key":"MealPlan","column":"meal_plan","kind":"string","maxLength":3,"required":true},{"key":"SingleRate","column":"single_rate","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"DblRate","column":"dbl_rate","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"TripleRate","column":"triple_rate","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"QuadRate","column":"quad_rate","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"ExtraAdult","column":"extra_adult","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"ExtraChild","column":"extra_child","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"SrNo","column":"sr_no","kind":"int","required":true}]
  },
  "fo/room_master": {
    model: "FoRoomMaster",
    table: "fo_room_master",
    primaryKey: ["RoomNo"],
    fields: [{"key":"RoomNo","column":"room_no","kind":"string","maxLength":6,"required":true},{"key":"RoomType","column":"room_type","kind":"string","maxLength":3,"required":true},{"key":"Block","column":"block","kind":"string","maxLength":3,"required":false},{"key":"Floor","column":"floor","kind":"string","maxLength":30,"required":true},{"key":"MaxPax","column":"max_pax","kind":"int","required":true}]
  },
  "fo/connecting_opposite_rooms": {
    model: "FoConnectingOppositeRooms",
    table: "fo_connecting_opposite_rooms",
    primaryKey: ["SrNo"],
    fields: [{"key":"RelationshipType","column":"relationship_type","kind":"string","maxLength":30,"required":true},{"key":"FromRoom","column":"from_room","kind":"string","maxLength":6,"required":true},{"key":"ToRoom","column":"to_room","kind":"string","maxLength":6,"required":true},{"key":"SrNo","column":"sr_no","kind":"int","required":true}]
  },
  "fo/room_features": {
    model: "FoRoomFeatures",
    table: "fo_room_features",
    primaryKey: ["Description"],
    fields: [{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true},{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "fo/room_wise_features": {
    model: "FoRoomWiseFeatures",
    table: "fo_room_wise_features",
    primaryKey: ["RoomNo"],
    fields: [{"key":"RoomNo","column":"room_no","kind":"string","maxLength":6,"required":true},{"key":"Feature01","column":"feature01","kind":"boolean","required":false},{"key":"Feature02","column":"feature02","kind":"boolean","required":false},{"key":"Feature03","column":"feature03","kind":"boolean","required":false},{"key":"Feature04","column":"feature04","kind":"boolean","required":false},{"key":"Feature05","column":"feature05","kind":"boolean","required":false},{"key":"Feature06","column":"feature06","kind":"boolean","required":false},{"key":"Feature07","column":"feature07","kind":"boolean","required":false},{"key":"Feature08","column":"feature08","kind":"boolean","required":false},{"key":"Feature09","column":"feature09","kind":"boolean","required":false},{"key":"Feature10","column":"feature10","kind":"boolean","required":false}]
  },
  "fo/company_types": {
    model: "FoCompanyTypes",
    table: "fo_company_types",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true},{"key":"Type","column":"type","kind":"string","maxLength":30,"required":true}]
  },
  "fo/business_sources": {
    model: "FoBusinessSources",
    table: "fo_business_sources",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "fo/market_segments": {
    model: "FoMarketSegments",
    table: "fo_market_segments",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "fo/guest_status": {
    model: "FoGuestStatus",
    table: "fo_guest_status",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true}]
  },
  "fo/reservation_mode": {
    model: "FoReservationMode",
    table: "fo_reservation_mode",
    primaryKey: ["ModeCode"],
    fields: [{"key":"ModeCode","column":"mode_code","kind":"string","maxLength":3,"required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"Module","column":"module","kind":"string","maxLength":30,"required":true}]
  },
  "fo/flight_master": {
    model: "FoFlightMaster",
    table: "fo_flight_master",
    primaryKey: ["FlightNumber","Status"],
    fields: [{"key":"FlightNumber","column":"flight_number","kind":"string","maxLength":20,"required":true},{"key":"Status","column":"status","kind":"string","maxLength":30,"required":true},{"key":"Time","column":"time","kind":"time","required":true},{"key":"RouteFromTo","column":"route_from_to","kind":"string","maxLength":30,"required":true}]
  },
  "fo/revenue_codes": {
    model: "FoRevenueCodes",
    table: "fo_revenue_codes",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"TaxDetails","column":"tax_details","kind":"string","maxLength":30,"required":true},{"key":"SACNumber","column":"sac_number","kind":"int","required":true}]
  },
  "fo/billing_instructions": {
    model: "FoBillingInstructions",
    table: "fo_billing_instructions",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"int","required":true},{"key":"Description","column":"description","kind":"string","maxLength":60,"required":true}]
  },
  "fo/outlet_settlements": {
    model: "FoOutletSettlements",
    table: "fo_outlet_settlements",
    primaryKey: ["SrNo"],
    fields: [{"key":"ModuleOutlet","column":"module_outlet","kind":"string","maxLength":30,"required":true},{"key":"Cash","column":"cash","kind":"string","maxLength":30,"required":true},{"key":"UPI","column":"upi","kind":"string","maxLength":30,"required":true},{"key":"CreditCard","column":"credit_card","kind":"string","maxLength":30,"required":true},{"key":"Company","column":"company","kind":"string","maxLength":30,"required":true},{"key":"Staff","column":"staff","kind":"string","maxLength":30,"required":true},{"key":"RoomGuest","column":"room_guest","kind":"string","maxLength":30,"required":true},{"key":"ForeignExchange","column":"foreign_exchange","kind":"string","maxLength":30,"required":true},{"key":"Cheque","column":"cheque","kind":"string","maxLength":30,"required":true},{"key":"BillOnHold","column":"bill_on_hold","kind":"string","maxLength":30,"required":true},{"key":"Void","column":"void","kind":"string","maxLength":30,"required":true},{"key":"Coupons","column":"coupons","kind":"string","maxLength":30,"required":true},{"key":"Complimentary","column":"complimentary","kind":"string","maxLength":30,"required":true},{"key":"SrNo","column":"sr_no","kind":"int","required":true}]
  },
  "fo/pay_modes": {
    model: "FoPayModes",
    table: "fo_pay_modes",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true}]
  },
  "fo/paid_out_reasons": {
    model: "FoPaidOutReasons",
    table: "fo_paid_out_reasons",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true}]
  },
  "fo/block_reasons": {
    model: "FoBlockReasons",
    table: "fo_block_reasons",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"int","required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true}]
  },
  "fo/vehicle_definition": {
    model: "FoVehicleDefinition",
    table: "fo_vehicle_definition",
    primaryKey: ["SlNo"],
    fields: [{"key":"SlNo","column":"sl_no","kind":"int","required":true},{"key":"MakeOfTheVehicle","column":"make_of_the_vehicle","kind":"string","maxLength":20,"required":true},{"key":"ModelOfTheVehicle","column":"model_of_the_vehicle","kind":"string","maxLength":20,"required":true}]
  },
  "fo/guest_trace": {
    model: "FoGuestTrace",
    table: "fo_guest_trace",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"int","required":true},{"key":"TraceName","column":"trace_name","kind":"string","maxLength":50,"required":true},{"key":"DepartmentName","column":"department_name","kind":"string","maxLength":30,"required":true}]
  },
  "fo/guest_preferences": {
    model: "FoGuestPreferences",
    table: "fo_guest_preferences",
    primaryKey: ["Preference","SlNo"],
    fields: [{"key":"Preference","column":"preference","kind":"string","maxLength":30,"required":true},{"key":"SlNo","column":"sl_no","kind":"int","required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true}]
  },
  "fo/company_profile": {
    model: "FoCompanyProfile",
    table: "fo_company_profile",
    primaryKey: ["Name"],
    fields: [{"key":"Title","column":"title","kind":"string","maxLength":10,"required":false},{"key":"Name","column":"name","kind":"string","maxLength":60,"required":true},{"key":"CompanyType","column":"company_type","kind":"string","maxLength":30,"required":true},{"key":"GSTNumber","column":"gst_number","kind":"string","maxLength":30,"required":false},{"key":"Address","column":"address","kind":"string","maxLength":200,"required":false},{"key":"City","column":"city","kind":"string","maxLength":50,"required":false},{"key":"State","column":"state","kind":"string","maxLength":50,"required":false},{"key":"Country","column":"country","kind":"string","maxLength":50,"required":false},{"key":"Zip","column":"zip","kind":"string","maxLength":30,"required":false},{"key":"PhoneNo","column":"phone_no","kind":"string","maxLength":30,"required":false},{"key":"MobileNo","column":"mobile_no","kind":"string","maxLength":30,"required":false},{"key":"FaxNo","column":"fax_no","kind":"string","maxLength":30,"required":false},{"key":"Email","column":"email","kind":"string","maxLength":200,"required":false},{"key":"Web","column":"web","kind":"string","maxLength":30,"required":false},{"key":"ContactTitle","column":"contact_title","kind":"string","maxLength":10,"required":false},{"key":"ContactName","column":"contact_name","kind":"string","maxLength":30,"required":false},{"key":"ContactDesignation","column":"contact_designation","kind":"string","maxLength":30,"required":false},{"key":"ContactEmailID","column":"contact_email_id","kind":"string","maxLength":200,"required":false},{"key":"ContactMobileNo","column":"contact_mobile_no","kind":"string","maxLength":30,"required":false},{"key":"CreditAllowed","column":"credit_allowed","kind":"string","maxLength":30,"required":true},{"key":"CreditDays","column":"credit_days","kind":"int","required":false},{"key":"CreditLimit","column":"credit_limit","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"Currency","column":"currency","kind":"string","maxLength":60,"required":false}]
  },
  "fo/reservations_1": {
    model: "FoReservations1",
    table: "fo_reservations1",
    primaryKey: ["ReservationNumber"],
    fields: [{"key":"ReservationNumber","column":"reservation_number","kind":"int","required":true},{"key":"ReferenceNo","column":"reference_no","kind":"string","maxLength":30,"required":false},{"key":"RoomType","column":"room_type","kind":"string","maxLength":3,"required":true},{"key":"ReservationDate","column":"reservation_date","kind":"date","required":false},{"key":"ArrivalDate","column":"arrival_date","kind":"date","required":true},{"key":"ArrivalTime","column":"arrival_time","kind":"time","required":false},{"key":"DepartureDate","column":"departure_date","kind":"date","required":true},{"key":"DepartureTime","column":"departure_time","kind":"time","required":false},{"key":"ReservationStatus","column":"reservation_status","kind":"string","maxLength":30,"required":true},{"key":"SingleRoomsBooked","column":"single_rooms_booked","kind":"int","required":false},{"key":"DoubleRoomsBooked","column":"double_rooms_booked","kind":"int","required":false},{"key":"TripleRoomsBooked","column":"triple_rooms_booked","kind":"int","required":false},{"key":"QuadrupleRoomsBooked","column":"quadruple_rooms_booked","kind":"int","required":false},{"key":"MainPax","column":"main_pax","kind":"int","required":true},{"key":"ExtraPax","column":"extra_pax","kind":"int","required":false},{"key":"ContactName","column":"contact_name","kind":"string","maxLength":40,"required":false},{"key":"ContactNo","column":"contact_no","kind":"string","maxLength":30,"required":false},{"key":"ContactEmailID","column":"contact_email_id","kind":"string","maxLength":200,"required":false},{"key":"TaxInclusiveExclusive","column":"tax_inclusive_exclusive","kind":"string","maxLength":30,"required":true},{"key":"RateType","column":"rate_type","kind":"string","maxLength":30,"required":true},{"key":"DiscountPct","column":"discount_pct","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"CurrencyCode","column":"currency_code","kind":"string","maxLength":3,"required":true},{"key":"RoomRate","column":"room_rate","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"PlanRate","column":"plan_rate","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"ExtraBedRate","column":"extra_bed_rate","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"AdvanceAmount","column":"advance_amount","kind":"decimal","precision":18,"scale":2,"required":false}]
  },
  "fo/reservations_2": {
    model: "FoReservations2",
    table: "fo_reservations2",
    primaryKey: ["ReservationNumber"],
    fields: [{"key":"ReservationNumber","column":"reservation_number","kind":"int","required":true},{"key":"GuestTitle","column":"guest_title","kind":"string","maxLength":10,"required":false},{"key":"LastName","column":"last_name","kind":"string","maxLength":25,"required":true},{"key":"MiddleName","column":"middle_name","kind":"string","maxLength":25,"required":false},{"key":"FirstName","column":"first_name","kind":"string","maxLength":25,"required":false},{"key":"CompanyName","column":"company_name","kind":"string","maxLength":60,"required":false},{"key":"Nationality","column":"nationality","kind":"string","maxLength":30,"required":false},{"key":"PlanCode","column":"plan_code","kind":"string","maxLength":3,"required":true},{"key":"BillingInstructions","column":"billing_instructions","kind":"string","maxLength":60,"required":true},{"key":"PayMode","column":"pay_mode","kind":"string","maxLength":3,"required":true},{"key":"MarketSegmentName","column":"market_segment_name","kind":"string","maxLength":30,"required":true},{"key":"BusinessSourceName","column":"business_source_name","kind":"string","maxLength":30,"required":true},{"key":"ReservationMode","column":"reservation_mode","kind":"string","maxLength":30,"required":true},{"key":"GuestClassification","column":"guest_classification","kind":"string","maxLength":30,"required":true}]
  },
  "fo/guest_history_1": {
    model: "FoGuestHistory1",
    table: "fo_guest_history1",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"int","required":true},{"key":"Title","column":"title","kind":"string","maxLength":10,"required":true},{"key":"LastName","column":"last_name","kind":"string","maxLength":25,"required":true},{"key":"MiddleName","column":"middle_name","kind":"string","maxLength":25,"required":false},{"key":"FirstName","column":"first_name","kind":"string","maxLength":25,"required":true},{"key":"Address","column":"address","kind":"string","maxLength":200,"required":false},{"key":"City","column":"city","kind":"string","maxLength":30,"required":false},{"key":"State","column":"state","kind":"string","maxLength":30,"required":false},{"key":"Country","column":"country","kind":"string","maxLength":30,"required":false},{"key":"Zipcode","column":"zipcode","kind":"string","maxLength":30,"required":false},{"key":"Telephone","column":"telephone","kind":"string","maxLength":30,"required":false},{"key":"MobileNo","column":"mobile_no","kind":"string","maxLength":30,"required":false},{"key":"Designation","column":"designation","kind":"string","maxLength":30,"required":false},{"key":"Nationality","column":"nationality","kind":"string","maxLength":30,"required":true},{"key":"GuestClassification","column":"guest_classification","kind":"string","maxLength":30,"required":true},{"key":"Gender","column":"gender","kind":"string","maxLength":30,"required":true},{"key":"SpecialInstructions","column":"special_instructions","kind":"string","maxLength":200,"required":false},{"key":"RoomNights","column":"room_nights","kind":"decimal","precision":18,"scale":2,"required":false},{"key":"GSTNumber","column":"gst_number","kind":"string","maxLength":15,"required":false},{"key":"CompanyCode","column":"company_code","kind":"string","maxLength":7,"required":false},{"key":"CompanyName","column":"company_name","kind":"string","maxLength":45,"required":false},{"key":"CompanyAddress","column":"company_address","kind":"string","maxLength":200,"required":false},{"key":"CompanyCity","column":"company_city","kind":"string","maxLength":30,"required":false},{"key":"CompanyState","column":"company_state","kind":"string","maxLength":30,"required":false},{"key":"CompanyCountry","column":"company_country","kind":"string","maxLength":30,"required":false},{"key":"CompanyZipcode","column":"company_zipcode","kind":"string","maxLength":30,"required":false},{"key":"CompanyTelephone","column":"company_telephone","kind":"string","maxLength":30,"required":false},{"key":"CompanyMobile","column":"company_mobile","kind":"string","maxLength":30,"required":false},{"key":"CompanyFax","column":"company_fax","kind":"string","maxLength":30,"required":false},{"key":"CompanyEmail","column":"company_email","kind":"string","maxLength":200,"required":false},{"key":"DateOfAnniversary","column":"date_of_anniversary","kind":"date","required":false},{"key":"Smoking","column":"smoking","kind":"string","maxLength":30,"required":false},{"key":"DateOfBirth","column":"date_of_birth","kind":"date","required":false},{"key":"GuestOccupation","column":"guest_occupation","kind":"string","maxLength":30,"required":false},{"key":"SpouseName","column":"spouse_name","kind":"string","maxLength":40,"required":false},{"key":"SpouseDOB","column":"spouse_dob","kind":"date","required":false},{"key":"SpouseOccupation","column":"spouse_occupation","kind":"string","maxLength":30,"required":false}]
  },
  "fo/guest_history_2": {
    model: "FoGuestHistory2",
    table: "fo_guest_history2",
    primaryKey: ["Code","SrNo"],
    fields: [{"key":"Code","column":"code","kind":"int","required":true},{"key":"ArrivalDate","column":"arrival_date","kind":"date","required":true},{"key":"DepartureDate","column":"departure_date","kind":"date","required":true},{"key":"RoomNo","column":"room_no","kind":"string","maxLength":6,"required":true},{"key":"NetAmount","column":"net_amount","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"LastRate","column":"last_rate","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"SrNo","column":"sr_no","kind":"int","required":true}]
  },
  "fin/main_heads": {
    model: "FinMainHeads",
    table: "fin_main_heads",
    primaryKey: ["MainHeadCode"],
    fields: [{"key":"MainHeadCode","column":"main_head_code","kind":"int","required":true},{"key":"Category","column":"category","kind":"string","maxLength":30,"required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "fin/sub_heads": {
    model: "FinSubHeads",
    table: "fin_sub_heads",
    primaryKey: ["SubHeadCode"],
    fields: [{"key":"SubHeadCode","column":"sub_head_code","kind":"int","required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":30,"required":true},{"key":"MainHead","column":"main_head","kind":"string","maxLength":30,"required":true}]
  },
  "fin/chart_of_accounts": {
    model: "FinChartOfAccounts",
    table: "fin_chart_of_accounts",
    primaryKey: ["AccountCode"],
    fields: [{"key":"AccountCode","column":"account_code","kind":"string","maxLength":8,"required":true},{"key":"SubHeadName","column":"sub_head_name","kind":"string","maxLength":30,"required":true},{"key":"LedgerName","column":"ledger_name","kind":"string","maxLength":60,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":20,"required":true},{"key":"Currency","column":"currency","kind":"string","maxLength":3,"required":true},{"key":"AccountType","column":"account_type","kind":"string","maxLength":30,"required":true},{"key":"GLType","column":"gl_type","kind":"string","maxLength":30,"required":true}]
  },
  "fin/sub_ledger": {
    model: "FinSubLedger",
    table: "fin_sub_ledger",
    primaryKey: ["AccountCode"],
    fields: [{"key":"AccountCode","column":"account_code","kind":"string","maxLength":7,"required":true},{"key":"SubLedgerName","column":"sub_ledger_name","kind":"string","maxLength":60,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":20,"required":true},{"key":"MainLedgerName","column":"main_ledger_name","kind":"string","maxLength":60,"required":true}]
  },
  "fin/transaction_types": {
    model: "FinTransactionTypes",
    table: "fin_transaction_types",
    primaryKey: ["TransactionCode"],
    fields: [{"key":"TransactionCode","column":"transaction_code","kind":"int","required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"BookType","column":"book_type","kind":"string","maxLength":30,"required":true},{"key":"PrintVoucher","column":"print_voucher","kind":"string","maxLength":30,"required":true},{"key":"ParticularsForEachEntry","column":"particulars_for_each_entry","kind":"string","maxLength":30,"required":true},{"key":"ParticularsMandatory","column":"particulars_mandatory","kind":"string","maxLength":30,"required":true}]
  },
  "mnt/locations": {
    model: "MntLocations",
    table: "mnt_locations",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":6,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "mnt/equipment_category": {
    model: "MntEquipmentCategories",
    table: "mnt_equipment_categories",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "mnt/cost_category": {
    model: "MntCostCategories",
    table: "mnt_cost_categories",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "mnt/shifts": {
    model: "MntShifts",
    table: "mnt_shifts",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"StartTime","column":"start_time","kind":"time","required":true},{"key":"EndTime","column":"end_time","kind":"time","required":true},{"key":"Order","column":"order_number","kind":"int","required":true}]
  },
  "mnt/service_types": {
    model: "MntServiceTypes",
    table: "mnt_service_types",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "mnt/service_rhythms": {
    model: "MntServiceRhythms",
    table: "mnt_service_rhythms",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"Days","column":"days","kind":"int","required":true}]
  },
  "mnt/skills": {
    model: "MntSkills",
    table: "mnt_skills",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true}]
  },
  "mnt/employees": {
    model: "MntEmployees",
    table: "mnt_employees",
    primaryKey: ["EmployeeNumber"],
    fields: [{"key":"EmployeeNumber","column":"employee_number","kind":"int","required":true},{"key":"EmployeeName","column":"employee_name","kind":"string","maxLength":30,"required":true},{"key":"Designation","column":"designation","kind":"string","maxLength":30,"required":true},{"key":"Skill","column":"skill","kind":"string","maxLength":30,"required":true}]
  },
  "mnt/complaint_priorities": {
    model: "MntComplaintPriorities",
    table: "mnt_complaint_priorities",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":3,"required":true},{"key":"LongName","column":"long_name","kind":"string","maxLength":30,"required":true},{"key":"ShortName","column":"short_name","kind":"string","maxLength":10,"required":true},{"key":"PriorityOrder","column":"priority_order","kind":"int","required":true},{"key":"Color","column":"color","kind":"string","maxLength":30,"required":true}]
  },
  "mnt/complaint_types": {
    model: "MntComplaintTypes",
    table: "mnt_complaint_types",
    primaryKey: ["SlNo"],
    fields: [{"key":"SlNo","column":"sl_no","kind":"string","maxLength":3,"required":true},{"key":"Description","column":"description","kind":"string","maxLength":30,"required":true}]
  },
  "mnt/equipment_master": {
    model: "MntEquipmentMaster",
    table: "mnt_equipment_master",
    primaryKey: ["Code"],
    fields: [{"key":"Code","column":"code","kind":"string","maxLength":8,"required":true},{"key":"Name","column":"name","kind":"string","maxLength":30,"required":true},{"key":"Category","column":"category","kind":"string","maxLength":30,"required":true},{"key":"Location","column":"location","kind":"string","maxLength":30,"required":true},{"key":"RoomNo","column":"room_no","kind":"string","maxLength":6,"required":true},{"key":"Manufacturer","column":"manufacturer","kind":"string","maxLength":30,"required":true},{"key":"MakeModelNo","column":"make_model_no","kind":"string","maxLength":30,"required":true},{"key":"SerialNo","column":"serial_no","kind":"string","maxLength":30,"required":true},{"key":"InstalaltionDate","column":"installation_date","kind":"date","required":true},{"key":"VendorName","column":"vendor_name","kind":"string","maxLength":30,"required":true},{"key":"Address","column":"address","kind":"string","maxLength":200,"required":true},{"key":"City","column":"city","kind":"string","maxLength":30,"required":true},{"key":"Country","column":"country","kind":"string","maxLength":30,"required":true},{"key":"Currency","column":"currency","kind":"string","maxLength":3,"required":true},{"key":"Value","column":"value","kind":"decimal","precision":18,"scale":2,"required":true},{"key":"Remarks","column":"remarks","kind":"string","maxLength":60,"required":true}]
  }
};

for (const [screenKey, screen] of Object.entries(HR_SCHEMA)) {
  RELATIONAL_SCREENS[`hr/${screenKey}`] = {
    model: screen.model,
    table: screen.table,
    primaryKey: screen.primaryKey,
    fields: screen.fields
  };
}
for (const [screenKey, screen] of Object.entries(POS_SCHEMA)) {
  RELATIONAL_SCREENS[`pos/${screenKey}`] = {
    model: screen.model,
    table: screen.table,
    primaryKey: screen.primaryKey,
    fields: screen.fields
  };
}
for (const [screenKey, screen] of Object.entries(ACR_SCHEMA)) {
  RELATIONAL_SCREENS[`acr/${screenKey}`] = {
    model: screen.model,
    table: screen.table,
    primaryKey: screen.primaryKey,
    fields: screen.fields
  };
}
for (const [screenKey, screen] of Object.entries(HK_SCHEMA)) {
  RELATIONAL_SCREENS[`hk/${screenKey}`] = {
    model: screen.model,
    table: screen.table,
    primaryKey: screen.primaryKey,
    fields: screen.fields
  };
}

export const RELATIONAL_SCREEN_ORDER = {
  "gs": GS_SCREEN_ORDER,
  "fo": [
    "meal_plans",
    "plan_rate_master",
    "room_types",
    "room_rate_master",
    "room_master",
    "connecting_opposite_rooms",
    "room_features",
    "room_wise_features",
    "company_types",
    "business_sources",
    "market_segments",
    "guest_status",
    "reservation_mode",
    "flight_master",
    "revenue_codes",
    "billing_instructions",
    "outlet_settlements",
    "pay_modes",
    "paid_out_reasons",
    "block_reasons",
    "vehicle_definition",
    "guest_trace",
    "guest_preferences",
    "company_profile",
    "reservations_1",
    "reservations_2",
    "guest_history_1",
    "guest_history_2"
  ],
  "fin": [
    "main_heads",
    "sub_heads",
    "chart_of_accounts",
    "sub_ledger",
    "transaction_types"
  ],
  "mnt": [
    "locations",
    "equipment_category",
    "cost_category",
    "shifts",
    "service_types",
    "service_rhythms",
    "skills",
    "employees",
    "complaint_priorities",
    "complaint_types",
    "equipment_master"
  ],
  "hr": HR_SCREEN_ORDER,
  "pos": POS_SCREEN_ORDER,
  "acr": ACR_SCREEN_ORDER,
  "hk": HK_SCREEN_ORDER,
  "bqt": BQT_SCREEN_ORDER,
  "mm": MM_SCREEN_ORDER
} as const;
