export const FINANCE_SCHEMA = {
  main_heads: {
    displayName: "Main Heads",
    fields: ["MainHeadCode", "Category", "Name", "ShortName"],
    required: ["MainHeadCode", "Category", "Name", "ShortName"],
    unique: [["MainHeadCode"]]
  },
  sub_heads: {
    displayName: "Sub Heads",
    fields: ["SubHeadCode", "Name", "ShortName", "MainHead"],
    required: ["SubHeadCode", "Name", "ShortName", "MainHead"],
    unique: [["SubHeadCode"]],
    references: [{ field: "MainHead", screen: "main_heads", key: "Name" }]
  },
  chart_of_accounts: {
    displayName: "Chart of Accounts",
    fields: ["AccountCode", "SubHeadName", "LedgerName", "ShortName", "Currency", "AccountType", "GLType"],
    required: ["AccountCode", "SubHeadName", "LedgerName", "ShortName", "Currency", "AccountType", "GLType"],
    unique: [["AccountCode"]],
    references: [{ field: "SubHeadName", screen: "sub_heads", key: "Name" }]
  },
  sub_ledger: {
    displayName: "Sub Ledger",
    fields: ["AccountCode", "SubLedgerName", "ShortName", "MainLedgerName"],
    required: ["AccountCode", "SubLedgerName", "ShortName", "MainLedgerName"],
    unique: [["AccountCode"]]
  },
  transaction_types: {
    displayName: "Transaction Types",
    fields: ["TransactionCode", "Name", "ShortName", "BookType", "PrintVoucher", "ParticularsForEachEntry", "ParticularsMandatory"],
    required: ["TransactionCode", "Name", "ShortName", "BookType", "PrintVoucher", "ParticularsForEachEntry", "ParticularsMandatory"],
    unique: [["TransactionCode"]]
  }
} as const;
