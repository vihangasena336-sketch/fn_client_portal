import type { RelationalScreen } from "../relational-schema.js";

export interface GeneralSetupScreen extends RelationalScreen {
  displayName: string;
  maxRows: number;
  optional: boolean;
  unique: string[][];
  references: Array<{ field: string; screen: string; key: string }>;
}

export const GS_SCREEN_ORDER = [
  "property_details",
  "auto_email",
  "departments",
  "cost_centers",
  "designations",
  "uom",
  "reason_codes",
  "currencies",
  "exchange_rates",
  "tax_codes",
  "tax_structures",
  "credit_cards",
  "religions",
  "occupations",
  "upi_mode",
  "user_creation_1",
  "user_creation_2"
] as const;

export const GS_SCHEMA: Record<string, GeneralSetupScreen> = {
  "property_details": {
    "model": "GsPropertyDetails",
    "table": "gs_property_details",
    "primaryKey": [],
    "displayName": "Property Details",
    "maxRows": 1,
    "optional": false,
    "unique": [],
    "references": [],
    "fields": [
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "AddressLine1",
        "column": "address_line1",
        "kind": "string",
        "required": true,
        "maxLength": 40,
        "minLength": 3
      },
      {
        "key": "AddressLine2",
        "column": "address_line2",
        "kind": "string",
        "required": false,
        "maxLength": 40
      },
      {
        "key": "AddressLine3",
        "column": "address_line3",
        "kind": "string",
        "required": false,
        "maxLength": 40
      },
      {
        "key": "City",
        "column": "city",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "State",
        "column": "state",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "Country",
        "column": "country",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "ZipCode",
        "column": "zip_code",
        "kind": "string",
        "required": false,
        "maxLength": 30
      },
      {
        "key": "TelephoneNo",
        "column": "telephone_no",
        "kind": "string",
        "required": false,
        "maxLength": 40
      },
      {
        "key": "EmailID",
        "column": "email_id",
        "kind": "string",
        "required": false,
        "maxLength": 100,
        "email": true
      },
      {
        "key": "WebAddress",
        "column": "web_address",
        "kind": "string",
        "required": false,
        "maxLength": 40
      },
      {
        "key": "GSTNumber",
        "column": "gst_number",
        "kind": "string",
        "required": false,
        "maxLength": 30
      },
      {
        "key": "PANNumber",
        "column": "pan_number",
        "kind": "string",
        "required": false,
        "maxLength": 30
      },
      {
        "key": "TINNumber",
        "column": "tin_number",
        "kind": "string",
        "required": false,
        "maxLength": 30
      },
      {
        "key": "CINNumber",
        "column": "cin_number",
        "kind": "string",
        "required": false,
        "maxLength": 30
      }
    ]
  },
  "auto_email": {
    "model": "GsAutoEmailCredentials",
    "table": "gs_auto_email",
    "primaryKey": [],
    "displayName": "Auto Email Credentials",
    "maxRows": 1,
    "optional": true,
    "unique": [],
    "references": [],
    "fields": [
      {
        "key": "EmailID",
        "column": "email_id",
        "kind": "string",
        "required": true,
        "maxLength": 100,
        "email": true
      },
      {
        "key": "Password",
        "column": "password",
        "kind": "string",
        "secret": true,
        "required": true,
        "maxLength": 100
      },
      {
        "key": "SMTPAddress",
        "column": "smtp_address",
        "kind": "string",
        "required": true,
        "maxLength": 100
      },
      {
        "key": "PortNumber",
        "column": "port_number",
        "kind": "int",
        "required": true,
        "min": 1,
        "max": 65535
      },
      {
        "key": "SSLTrueFalse",
        "column": "ssl_true_false",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "True",
          "False"
        ]
      }
    ]
  },
  "departments": {
    "model": "GsDepartments",
    "table": "gs_departments",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Departments",
    "maxRows": 200,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Code",
        "column": "code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      }
    ]
  },
  "cost_centers": {
    "model": "GsCostCenters",
    "table": "gs_cost_centers",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Cost Centers",
    "maxRows": 200,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Code",
        "column": "code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      }
    ]
  },
  "designations": {
    "model": "GsDesignations",
    "table": "gs_designations",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Designations",
    "maxRows": 1000,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Code",
        "column": "code",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "Type",
        "column": "type",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Front Office",
          "Payroll",
          "Sales"
        ]
      }
    ]
  },
  "uom": {
    "model": "GsUnitOfMeasurement",
    "table": "gs_uom",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Unit of Measurement",
    "maxRows": 1000,
    "optional": true,
    "unique": [
      [
        "Code"
      ],
      [
        "Name"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Code",
        "column": "code",
        "kind": "string",
        "required": true,
        "maxLength": 3
      }
    ]
  },
  "reason_codes": {
    "model": "GsReasonCodes",
    "table": "gs_reason_codes",
    "primaryKey": [
      "Module",
      "Code"
    ],
    "displayName": "Reason Codes",
    "maxRows": 500,
    "optional": false,
    "unique": [
      [
        "Module",
        "Code"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Module",
        "column": "module",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Banquets",
          "Finance",
          "Front Office",
          "Gift Shop",
          "Laundry(S)",
          "Membership",
          "Point of Sale",
          "Purchase",
          "Sales"
        ]
      },
      {
        "key": "Code",
        "column": "code",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      }
    ]
  },
  "currencies": {
    "model": "GsCurrencies",
    "table": "gs_currencies",
    "primaryKey": [
      "CurrencyCode"
    ],
    "displayName": "Currencies",
    "maxRows": 90,
    "optional": false,
    "unique": [
      [
        "CurrencyCode"
      ],
      [
        "Name"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "CurrencyCode",
        "column": "currency_code",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "minLength": 3
      },
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "Type",
        "column": "type",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Currency",
          "Travellers Cheque"
        ]
      },
      {
        "key": "LocalForeign",
        "column": "local_foreign",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Local",
          "Foreign"
        ]
      },
      {
        "key": "StandardRate",
        "column": "standard_rate",
        "kind": "decimal",
        "required": true,
        "precision": 18,
        "scale": 2,
        "min": 0,
        "max": 999999999.99
      },
      {
        "key": "MillionLakh",
        "column": "million_lakh",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Millions",
          "Lakhs"
        ]
      },
      {
        "key": "TextBeforeDecimal",
        "column": "text_before_decimal",
        "kind": "string",
        "required": true,
        "maxLength": 20
      },
      {
        "key": "TextAfterDecimal",
        "column": "text_after_decimal",
        "kind": "string",
        "required": true,
        "maxLength": 20
      },
      {
        "key": "DecimalLength",
        "column": "decimal_length",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9
      }
    ]
  },
  "exchange_rates": {
    "model": "GsExchangeRates",
    "table": "gs_exchange_rates",
    "primaryKey": [
      "CurrencyCode"
    ],
    "displayName": "Exchange Rates",
    "maxRows": 100,
    "optional": true,
    "unique": [
      [
        "CurrencyCode"
      ]
    ],
    "references": [
      {
        "field": "CurrencyCode",
        "screen": "currencies",
        "key": "CurrencyCode"
      }
    ],
    "fields": [
      {
        "key": "CurrencyCode",
        "column": "currency_code",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "minLength": 3
      },
      {
        "key": "ExchangeRate",
        "column": "exchange_rate",
        "kind": "decimal",
        "required": true,
        "precision": 18,
        "scale": 2,
        "min": 0
      }
    ]
  },
  "tax_codes": {
    "model": "GsTaxCodes",
    "table": "gs_tax_codes",
    "primaryKey": [
      "TaxCode"
    ],
    "displayName": "Tax Codes",
    "maxRows": 26,
    "optional": true,
    "unique": [
      [
        "TaxCode"
      ],
      [
        "Name"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "TaxCode",
        "column": "tax_code",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "FOM",
        "column": "fom",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "POS",
        "column": "pos",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "BQT",
        "column": "bqt",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "PUR",
        "column": "pur",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No"
        ]
      }
    ]
  },
  "tax_structures": {
    "model": "GsTaxStructures",
    "table": "gs_tax_structures",
    "primaryKey": [
      "RevenueName"
    ],
    "displayName": "Tax Structures",
    "maxRows": 50,
    "optional": true,
    "unique": [
      [
        "RevenueName"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "RevenueName",
        "column": "revenue_name",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "SACCode",
        "column": "sac_code",
        "kind": "string",
        "required": false,
        "maxLength": 15
      }
    ]
  },
  "credit_cards": {
    "model": "GsSetupCreditCards",
    "table": "gs_credit_cards",
    "primaryKey": [
      "CreditCardType"
    ],
    "displayName": "Setup Credit Cards",
    "maxRows": 30,
    "optional": true,
    "unique": [
      [
        "CreditCardType"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "CreditCardType",
        "column": "credit_card_type",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "FloorLimit",
        "column": "floor_limit",
        "kind": "decimal",
        "required": true,
        "precision": 18,
        "scale": 2,
        "min": 0,
        "max": 99999999999.99
      },
      {
        "key": "CCPct",
        "column": "cc_pct",
        "kind": "decimal",
        "required": true,
        "precision": 18,
        "scale": 2,
        "min": 0,
        "max": 99.99
      }
    ]
  },
  "religions": {
    "model": "GsReligions",
    "table": "gs_religions",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Religions",
    "maxRows": 30,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Code",
        "column": "code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      }
    ]
  },
  "occupations": {
    "model": "GsOccupations",
    "table": "gs_occupations",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Occupations",
    "maxRows": 30,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Code",
        "column": "code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      }
    ]
  },
  "upi_mode": {
    "model": "GsUpiMode",
    "table": "gs_upi_mode",
    "primaryKey": [
      "Code"
    ],
    "displayName": "UPI Mode",
    "maxRows": 190,
    "optional": true,
    "unique": [
      [
        "Code"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "fields": [
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Code",
        "column": "code",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "minLength": 1
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      }
    ]
  },
  "user_creation_1": {
    "model": "GsUserCreation1",
    "table": "gs_user_creation_1",
    "primaryKey": [
      "Name"
    ],
    "displayName": "User Creation 1",
    "maxRows": 100,
    "optional": true,
    "unique": [
      [
        "Name"
      ],
      [
        "ShortName"
      ]
    ],
    "references": [
      {
        "field": "Designation",
        "screen": "designations",
        "key": "Description"
      }
    ],
    "fields": [
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "Designation",
        "column": "designation",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "FOM",
        "column": "fom",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "HSK",
        "column": "hsk",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "POS",
        "column": "pos",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "ACR",
        "column": "acr",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "TEL",
        "column": "tel",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "SM",
        "column": "sm",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "BNQ",
        "column": "bnq",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "MEM",
        "column": "mem",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "FAS",
        "column": "fas",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "INV",
        "column": "inv",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "CST",
        "column": "cst",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "PAY",
        "column": "pay",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "ENG",
        "column": "eng",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "GEN",
        "column": "gen",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      }
    ]
  },
  "user_creation_2": {
    "model": "GsUserCreation2",
    "table": "gs_user_creation_2",
    "primaryKey": [
      "Name"
    ],
    "displayName": "User Creation 2",
    "maxRows": 100,
    "optional": true,
    "unique": [
      [
        "Name"
      ]
    ],
    "references": [
      { "field": "Name", "screen": "user_creation_1", "key": "Name" }
    ],
    "fields": [
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "OperationAccess",
        "column": "operation_access",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "ReportsAccess",
        "column": "reports_access",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "LookupAccess",
        "column": "lookup_access",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "SetupAccess",
        "column": "setup_access",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      },
      {
        "key": "CreationOfNewUsersGiveAccessToUsers",
        "column": "creation_of_new_users_give_access_to_users",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "choices": [
          "Yes",
          "No",
          "N/A"
        ]
      }
    ]
  }
};
