export const propertyModules = {
  gs: "General Setup",
  fo: "Front Office",
  pos: "Point of Sale",
  acr: "Accounts Receivables",
  fin: "Financial Management",
  hk: "Housekeeping & Laundry",
  bqt: "Banquets",
  mm: "Materials Management",
  hr: "HR & Payroll",
  mnt: "Maintenance Management"
};

export const propertyEditions = {
  Genie: {
    description: "Core hotel setup",
    modules: ["gs", "fo", "pos", "acr", "mm"]
  },
  Express: {
    description: "Genie plus Banquets, Finance, HR & Payroll, Housekeeping",
    modules: ["gs", "fo", "pos", "acr", "mm", "bqt", "fin", "hk", "hr"]
  },
  Professional: {
    description: "All IDS modules",
    modules: ["gs", "fo", "pos", "acr", "mm", "bqt", "fin", "hk", "hr", "mnt"]
  }
};

export const propertyLimits = {
  fo: { label: "Front Office rooms", key: "frontOfficeRoomLimit" },
  pos: { label: "POS outlets", key: "posOutletLimit" },
  bqt: { label: "Banquet venues", key: "banquetVenueLimit" }
};
