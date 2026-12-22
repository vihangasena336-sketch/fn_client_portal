export const FRONT_OFFICE_SCHEMA = {
  meal_plans: {
    displayName: "Meal Plans",
    fields: ["PlanCode", "Name", "ShortName", "Breakfast", "Lunch", "Dinner"],
    required: ["PlanCode", "Name", "ShortName", "Breakfast", "Lunch", "Dinner"],
    unique: [["PlanCode"]]
  },
  plan_rate_master: {
    displayName: "Plan Rate Master",
    fields: ["PlanCode", "Currency", "SingleRate", "DoubleRate", "TripleRate", "QuadrupleRate", "ExtraAdult", "ExtraChild"],
    required: ["PlanCode", "Currency", "SingleRate", "DoubleRate"],
    unique: [["PlanCode"]],
    references: [{ field: "PlanCode", screen: "meal_plans", key: "PlanCode" }]
  },
  room_types: {
    displayName: "Room Types",
    fields: ["RoomTypeCode", "DisplaySequence", "Name", "ShortName", "TotalRooms", "OverBookingPct", "MaximumPax", "AdvancePct", "CancellationPct", "RetentionChargePct", "GroupCount"],
    required: ["RoomTypeCode", "DisplaySequence", "Name", "ShortName", "TotalRooms", "MaximumPax"],
    unique: [["RoomTypeCode"]]
  },
  room_rate_master: {
    displayName: "Room Rate Master",
    fields: ["RateCode", "RateType", "Description", "ApplicableFrom", "ApplicableTo", "CurrencyCode", "RoomType", "MealPlan", "SingleRate", "DblRate", "TripleRate", "QuadRate", "ExtraAdult", "ExtraChild", "SrNo"],
    required: ["RateCode", "RateType", "ApplicableFrom", "ApplicableTo", "CurrencyCode", "RoomType", "MealPlan", "SingleRate", "DblRate", "SrNo"],
    unique: [["SrNo"]],
    references: [
      { field: "RoomType", screen: "room_types", key: "RoomTypeCode" },
      { field: "MealPlan", screen: "meal_plans", key: "PlanCode" }
    ]
  },
  room_master: {
    displayName: "Room Master",
    fields: ["RoomNo", "RoomType", "Block", "Floor", "MaxPax"],
    required: ["RoomNo", "RoomType", "Floor", "MaxPax"],
    unique: [["RoomNo"]],
    references: [{ field: "RoomType", screen: "room_types", key: "RoomTypeCode" }]
  },
  connecting_opposite_rooms: {
    displayName: "Connecting-Opposite Rooms",
    fields: ["RelationshipType", "FromRoom", "ToRoom", "SrNo"],
    required: ["RelationshipType", "FromRoom", "ToRoom", "SrNo"],
    unique: [["SrNo"]],
    references: [
      { field: "FromRoom", screen: "room_master", key: "RoomNo" },
      { field: "ToRoom", screen: "room_master", key: "RoomNo" }
    ]
  },
  room_features: {
    displayName: "Room Features",
    fields: ["Description", "Code", "ShortName"],
    required: ["Description", "Code", "ShortName"],
    unique: [["Description"]]
  },
  room_wise_features: {
    displayName: "Room Wise Features",
    fields: ["RoomNo", "Feature01", "Feature02", "Feature03", "Feature04", "Feature05", "Feature06", "Feature07", "Feature08", "Feature09", "Feature10"],
    required: ["RoomNo"],
    dynamicFields: true,
    unique: [["RoomNo"]],
    references: [{ field: "RoomNo", screen: "room_master", key: "RoomNo" }]
  },
  company_types: {
    displayName: "Company Types",
    fields: ["Code", "Description", "Type"],
    required: ["Code", "Description", "Type"],
    unique: [["Code"]]
  },
  business_sources: {
    displayName: "Business Sources",
    fields: ["Code", "Name", "ShortName"],
    required: ["Code", "Name", "ShortName"],
    unique: [["Code"], ["Name"]]
  },
  market_segments: {
    displayName: "Market Segments",
    fields: ["Code", "Name", "ShortName"],
    required: ["Code", "Name", "ShortName"],
    unique: [["Code"], ["Name"]]
  },
  guest_status: {
    displayName: "Guest Status",
    fields: ["Code", "Description"],
    required: ["Code", "Description"],
    unique: [["Code"]]
  },
  reservation_mode: {
    displayName: "Reservation Mode",
    fields: ["ModeCode", "Name", "ShortName", "Module"],
    required: ["ModeCode", "Name", "ShortName", "Module"],
    unique: [["ModeCode"], ["Name"]]
  },
  flight_master: {
    displayName: "Flight Master",
    fields: ["FlightNumber", "Status", "Time", "RouteFromTo"],
    required: ["FlightNumber", "Status", "Time", "RouteFromTo"],
    unique: [["FlightNumber", "Status"]]
  },
  revenue_codes: {
    displayName: "Revenue Codes",
    fields: ["Code", "Description", "ShortName", "TaxDetails", "SACNumber"],
    required: ["Code", "Description", "ShortName", "TaxDetails", "SACNumber"],
    unique: [["Code"]]
  },
  billing_instructions: {
    displayName: "Billing Instructions",
    fields: ["Code", "Description"],
    required: ["Code", "Description"],
    unique: [["Code"], ["Description"]]
  },
  outlet_settlements: {
    displayName: "Outlet Settlements",
    fields: ["ModuleOutlet", "Cash", "UPI", "CreditCard", "Company", "Staff", "RoomGuest", "ForeignExchange", "Cheque", "BillOnHold", "Void", "Coupons", "Complimentary", "SrNo"],
    required: ["ModuleOutlet", "Cash", "UPI", "CreditCard", "Company", "Staff", "RoomGuest", "ForeignExchange", "Cheque", "BillOnHold", "Void", "Coupons", "Complimentary", "SrNo"],
    unique: [["SrNo"]]
  },
  pay_modes: {
    displayName: "Pay Modes",
    fields: ["Code", "Description"],
    required: ["Code", "Description"],
    unique: [["Code"]]
  },
  paid_out_reasons: {
    displayName: "Paid Out Reasons",
    fields: ["Code", "Description"],
    required: ["Code", "Description"],
    unique: [["Code"]]
  },
  block_reasons: {
    displayName: "Block Reasons",
    fields: ["Code", "Description"],
    required: ["Code", "Description"],
    unique: [["Code"]]
  },
  vehicle_definition: {
    displayName: "Vehicle Definition",
    fields: ["SlNo", "MakeOfTheVehicle", "ModelOfTheVehicle"],
    required: ["SlNo", "MakeOfTheVehicle", "ModelOfTheVehicle"],
    unique: [["SlNo"]]
  },
  guest_trace: {
    displayName: "Guest Trace",
    fields: ["Code", "TraceName", "DepartmentName"],
    required: ["Code", "TraceName", "DepartmentName"],
    unique: [["Code"]]
  },
  guest_preferences: {
    displayName: "Guest Preferences",
    fields: ["Preference", "SlNo", "Description"],
    required: ["Preference", "SlNo", "Description"],
    unique: [["Preference", "SlNo"]]
  },
  company_profile: {
    displayName: "Company Profile",
    fields: ["Title", "Name", "CompanyType", "GSTNumber", "Address", "City", "State", "Country", "Zip", "PhoneNo", "MobileNo", "FaxNo", "Email", "Web", "ContactTitle", "ContactName", "ContactDesignation", "ContactEmailID", "ContactMobileNo", "CreditAllowed", "CreditDays", "CreditLimit", "Currency"],
    required: ["Name", "CompanyType", "CreditAllowed"],
    unique: [["Name"]]
  },
  reservations_1: {
    displayName: "Reservations 1",
    fields: ["ReservationNumber", "ReferenceNo", "RoomType", "ReservationDate", "ArrivalDate", "ArrivalTime", "DepartureDate", "DepartureTime", "ReservationStatus", "SingleRoomsBooked", "DoubleRoomsBooked", "TripleRoomsBooked", "QuadrupleRoomsBooked", "MainPax", "ExtraPax", "ContactName", "ContactNo", "ContactEmailID", "TaxInclusiveExclusive", "RateType", "DiscountPct", "CurrencyCode", "RoomRate", "PlanRate", "ExtraBedRate", "AdvanceAmount"],
    required: ["ReservationNumber", "RoomType", "ArrivalDate", "DepartureDate", "ReservationStatus", "MainPax", "TaxInclusiveExclusive", "RateType", "CurrencyCode", "RoomRate"],
    unique: [["ReservationNumber"]],
    references: [{ field: "RoomType", screen: "room_types", key: "RoomTypeCode" }]
  },
  reservations_2: {
    displayName: "Reservations 2",
    fields: ["ReservationNumber", "GuestTitle", "LastName", "MiddleName", "FirstName", "CompanyName", "Nationality", "PlanCode", "BillingInstructions", "PayMode", "MarketSegmentName", "BusinessSourceName", "ReservationMode", "GuestClassification"],
    required: ["ReservationNumber", "LastName", "PlanCode", "BillingInstructions", "PayMode", "MarketSegmentName", "BusinessSourceName", "ReservationMode", "GuestClassification"],
    unique: [["ReservationNumber"]],
    references: [
      { field: "ReservationNumber", screen: "reservations_1", key: "ReservationNumber" },
      { field: "PlanCode", screen: "meal_plans", key: "PlanCode" },
      { field: "BillingInstructions", screen: "billing_instructions", key: "Description" },
      { field: "PayMode", screen: "pay_modes", key: "Code" },
      { field: "MarketSegmentName", screen: "market_segments", key: "Name" },
      { field: "BusinessSourceName", screen: "business_sources", key: "Name" },
      { field: "ReservationMode", screen: "reservation_mode", key: "Name" }
    ]
  },
  guest_history_1: {
    displayName: "Guest History 1",
    fields: ["Code", "Title", "LastName", "MiddleName", "FirstName", "Address", "City", "State", "Country", "Zipcode", "Telephone", "MobileNo", "Designation", "Nationality", "GuestClassification", "Gender", "SpecialInstructions", "RoomNights", "GSTNumber", "CompanyCode", "CompanyName", "CompanyAddress", "CompanyCity", "CompanyState", "CompanyCountry", "CompanyZipcode", "CompanyTelephone", "CompanyMobile", "CompanyFax", "CompanyEmail", "DateOfAnniversary", "Smoking", "DateOfBirth", "GuestOccupation", "SpouseName", "SpouseDOB", "SpouseOccupation"],
    required: ["Code", "Title", "LastName", "FirstName", "Nationality", "GuestClassification", "Gender"],
    unique: [["Code"]]
  },
  guest_history_2: {
    displayName: "Guest History 2",
    fields: ["Code", "ArrivalDate", "DepartureDate", "RoomNo", "NetAmount", "LastRate", "SrNo"],
    required: ["Code", "ArrivalDate", "DepartureDate", "RoomNo", "NetAmount", "LastRate", "SrNo"],
    unique: [["Code", "SrNo"]],
    references: [{ field: "Code", screen: "guest_history_1", key: "Code" }]
  }
} as const;
