import type { RelationalScreen } from "../relational-schema.js";

export interface MaterialsScreen extends RelationalScreen {
  displayName: string;
  maxRows: number;
  optional: boolean;
  unique: string[][];
  references: Array<{ field: string; screen: string; key: string }>;
  rules: Array<{ type: "prefix"; field: string; matchField: string; parentScreen: string; parentKey: string; parentField: string; length: number; message: string }>;
}

export const MM_SCHEMA: Record<string, MaterialsScreen> = {
  "stores_creation": {
    "model": "MmStoresCreation",
    "table": "mm_stores_creation",
    "primaryKey": [
      "StoreCode"
    ],
    "displayName": "Stores Creation",
    "maxRows": 481,
    "optional": false,
    "unique": [
      [
        "StoreCode"
      ],
      [
        "Name"
      ]
    ],
    "references": [
      {
        "field": "MainStore",
        "screen": "stores_creation",
        "key": "Name"
      }
    ],
    "rules": [],
    "fields": [
      {
        "key": "StoreCode",
        "column": "store_code",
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
        "key": "StoreType",
        "column": "store_type",
        "kind": "string",
        "required": true,
        "maxLength": 17,
        "choices": [
          "Independent Store",
          "Main Store",
          "Sub Store"
        ]
      },
      {
        "key": "RateCalculation",
        "column": "rate_calculation",
        "kind": "string",
        "required": true,
        "maxLength": 16,
        "choices": [
          "Weighted Average",
          "Last Price",
          "FIFO"
        ]
      },
      {
        "key": "MainStore",
        "column": "main_store",
        "kind": "string",
        "required": false,
        "maxLength": 30
      }
    ]
  },
  "item_groups": {
    "model": "MmItemGroups",
    "table": "mm_item_groups",
    "primaryKey": [
      "GroupCode"
    ],
    "displayName": "Item Groups",
    "maxRows": 494,
    "optional": false,
    "unique": [
      [
        "GroupCode"
      ],
      [
        "Name"
      ]
    ],
    "references": [],
    "rules": [],
    "fields": [
      {
        "key": "GroupCode",
        "column": "group_code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 999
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
        "key": "GroupType",
        "column": "group_type",
        "kind": "string",
        "required": true,
        "maxLength": 13,
        "choices": [
          "Food",
          "Liquor",
          "Soft Drink",
          "Tobacco",
          "Butchery",
          "Confectionary",
          "Misc/Others"
        ]
      }
    ]
  },
  "item_locations": {
    "model": "MmItemLocations",
    "table": "mm_item_locations",
    "primaryKey": [
      "LocationCode"
    ],
    "displayName": "Item Locations",
    "maxRows": 294,
    "optional": false,
    "unique": [
      [
        "LocationCode"
      ],
      [
        "Description"
      ]
    ],
    "references": [],
    "rules": [],
    "fields": [
      {
        "key": "LocationCode",
        "column": "location_code",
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
  "inventory_master": {
    "model": "MmInventoryMaster",
    "table": "mm_inventory_master",
    "primaryKey": [
      "ItemCode"
    ],
    "displayName": "Inventory Master",
    "maxRows": 4980,
    "optional": false,
    "unique": [
      [
        "ItemCode"
      ]
    ],
    "references": [
      {
        "field": "StoreName",
        "screen": "stores_creation",
        "key": "Name"
      },
      {
        "field": "ItemGroup",
        "screen": "item_groups",
        "key": "Name"
      }
    ],
    "rules": [
      {
        "type": "prefix",
        "field": "ItemCode",
        "matchField": "ItemGroup",
        "parentScreen": "item_groups",
        "parentKey": "Name",
        "parentField": "GroupCode",
        "length": 3,
        "message": "The first 3 digits of the item code must be the Group Code of the selected Item Group"
      }
    ],
    "fields": [
      {
        "key": "ItemCode",
        "column": "item_code",
        "kind": "int",
        "required": true,
        "min": 10000001,
        "max": 99999999
      },
      {
        "key": "StoreName",
        "column": "store_name",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 50,
        "minLength": 3
      },
      {
        "key": "ItemGroup",
        "column": "item_group",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "ItemType",
        "column": "item_type",
        "kind": "string",
        "required": true,
        "maxLength": 13,
        "choices": [
          "Stockable",
          "Non-Stockable",
          "Cash Purchase",
          "Butchery"
        ]
      },
      {
        "key": "ConversionFactor",
        "column": "conversion_factor",
        "kind": "decimal",
        "required": true,
        "min": 0,
        "max": 99999.999,
        "precision": 65,
        "scale": 30
      },
      {
        "key": "ConvFactorUOM",
        "column": "conv_factor_uom",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "IssueUOM",
        "column": "issue_uom",
        "kind": "string",
        "required": true,
        "maxLength": 3
      }
    ]
  },
  "terms_of_payment": {
    "model": "MmTermsOfPayment",
    "table": "mm_terms_of_payment",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Terms of Payment",
    "maxRows": 294,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "LongName"
      ]
    ],
    "references": [],
    "rules": [],
    "fields": [
      {
        "key": "Code",
        "column": "code",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "LongName",
        "column": "long_name",
        "kind": "string",
        "required": true,
        "maxLength": 60,
        "minLength": 3
      },
      {
        "key": "Sequence",
        "column": "sequence",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 99
      }
    ]
  },
  "vendor_master": {
    "model": "MmVendorMaster",
    "table": "mm_vendor_master",
    "primaryKey": [
      "SupplierCode"
    ],
    "displayName": "Vendor Master",
    "maxRows": 4984,
    "optional": true,
    "unique": [
      [
        "SupplierCode"
      ],
      [
        "Name"
      ]
    ],
    "references": [],
    "rules": [],
    "fields": [
      {
        "key": "SupplierCode",
        "column": "supplier_code",
        "kind": "string",
        "required": true,
        "maxLength": 7,
        "minLength": 7,
        "startsWith": "SUP"
      },
      {
        "key": "Title",
        "column": "title",
        "kind": "string",
        "required": false,
        "maxLength": 10
      },
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 60,
        "minLength": 3
      },
      {
        "key": "Address",
        "column": "address",
        "kind": "string",
        "required": true,
        "maxLength": 100,
        "minLength": 3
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
        "key": "Currency",
        "column": "currency",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "minLength": 3
      }
    ]
  }
};

export const MM_SCREEN_ORDER = Object.keys(MM_SCHEMA);
