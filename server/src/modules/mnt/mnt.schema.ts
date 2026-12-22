export const MAINTENANCE_SCHEMA = {
  locations: {
    displayName: "Define Locations",
    fields: ["Code", "LongName", "ShortName"],
    required: ["Code", "LongName", "ShortName"],
    unique: [["Code"], ["LongName"]]
  },
  equipment_category: {
    displayName: "Define Equipment Category",
    fields: ["Code", "LongName", "ShortName"],
    required: ["Code", "LongName", "ShortName"],
    unique: [["Code"], ["LongName"]]
  },
  cost_category: {
    displayName: "Define Cost Category",
    fields: ["Code", "LongName", "ShortName"],
    required: ["Code", "LongName", "ShortName"],
    unique: [["Code"], ["LongName"]]
  },
  shifts: {
    displayName: "Define Shifts",
    fields: ["Code", "LongName", "ShortName", "StartTime", "EndTime", "Order"],
    required: ["Code", "LongName", "ShortName", "StartTime", "EndTime", "Order"],
    unique: [["Code"], ["LongName"]],
    ranges: [{ field: "Order", min: 0, max: 100 }]
  },
  service_types: {
    displayName: "Define Service Types",
    fields: ["Code", "LongName", "ShortName"],
    required: ["Code", "LongName", "ShortName"],
    unique: [["Code"], ["LongName"]]
  },
  service_rhythms: {
    displayName: "Define Service Rhythms",
    fields: ["Code", "LongName", "ShortName", "Days"],
    required: ["Code", "LongName", "ShortName", "Days"],
    unique: [["Code"], ["LongName"]],
    ranges: [{ field: "Days", min: 0, max: 100 }]
  },
  skills: {
    displayName: "Define Skills",
    fields: ["Code", "LongName", "ShortName"],
    required: ["Code", "LongName", "ShortName"],
    unique: [["Code"], ["LongName"]]
  },
  employees: {
    displayName: "Define Employees",
    fields: ["EmployeeNumber", "EmployeeName", "Designation", "Skill"],
    required: ["EmployeeNumber", "EmployeeName", "Designation", "Skill"],
    unique: [["EmployeeNumber"]],
    ranges: [{ field: "EmployeeNumber", min: 0, max: 9999999 }],
    references: [{ field: "Skill", screen: "skills", key: "LongName" }]
  },
  complaint_priorities: {
    displayName: "Def Complaint Priorities",
    fields: ["Code", "LongName", "ShortName", "PriorityOrder", "Color"],
    required: ["Code", "LongName", "ShortName", "PriorityOrder", "Color"],
    unique: [["Code"], ["LongName"]],
    ranges: [{ field: "PriorityOrder", min: 0, max: 99 }],
    allowedValues: {
      Color: ["#FF0000", "#FFA500", "#FFFF00", "#92D050", "#00B050", "#9DC3E6", "#0070C0", "#7030A0", "#FF99CC", "#996633", "#A6A6A6", "#000000"]
    }
  },
  complaint_types: {
    displayName: "Complaint Types",
    fields: ["SlNo", "Description"],
    required: ["SlNo", "Description"],
    unique: [["SlNo"], ["Description"]]
  },
  equipment_master: {
    displayName: "Equipment Master",
    fields: [
      "Code", "Name", "Category", "Location", "RoomNo", "Manufacturer", "MakeModelNo",
      "SerialNo", "InstalaltionDate", "VendorName", "Address", "City", "Country",
      "Currency", "Value", "Remarks"
    ],
    required: [
      "Code", "Name", "Category", "Location", "RoomNo", "Manufacturer", "MakeModelNo",
      "SerialNo", "InstalaltionDate", "VendorName", "Address", "City", "Country",
      "Currency", "Value", "Remarks"
    ],
    unique: [["Code"]],
    ranges: [{ field: "Value", min: 0 }],
    references: [
      { field: "Category", screen: "equipment_category", key: "LongName" },
      { field: "Location", screen: "locations", key: "LongName" }
    ]
  }
} as const;
