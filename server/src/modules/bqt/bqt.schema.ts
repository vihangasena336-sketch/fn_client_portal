import type { RelationalScreen } from "../relational-schema.js";

export interface BanquetScreen extends RelationalScreen {
  displayName: string;
  maxRows: number;
  optional: boolean;
  unique: string[][];
  references: Array<{ field: string; screen: string; key: string; matchBy?: { field: string; parentField: string } }>;
  rules: Array<{ type: "lte"; a: string; b: string; message: string }>;
}

export const BQT_SCHEMA: Record<string, BanquetScreen> = {
  "banquet_block_reasons": {
    "model": "BqtBanquetBlockReasons",
    "table": "bqt_banquet_block_reasons",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Banquet Block Reasons",
    "maxRows": 55,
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
    "rules": [],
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
  "floor": {
    "model": "BqtFloor",
    "table": "bqt_floor",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Floor",
    "maxRows": 194,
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
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "LongName",
        "column": "long_name",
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
        "maxLength": 15,
        "minLength": 3
      }
    ]
  },
  "item_type": {
    "model": "BqtItemType",
    "table": "bqt_item_type",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Item Type",
    "maxRows": 195,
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
    "rules": [],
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
        "maxLength": 25,
        "minLength": 3
      }
    ]
  },
  "pos_menu_groups": {
    "model": "BqtPosMenuGroups",
    "table": "bqt_pos_menu_groups",
    "primaryKey": [
      "Code"
    ],
    "displayName": "POS Menu Groups",
    "maxRows": 294,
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
    "rules": [],
    "fields": [
      {
        "key": "Code",
        "column": "code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 999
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
      }
    ]
  },
  "reservation_status": {
    "model": "BqtReservationStatus",
    "table": "bqt_reservation_status",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Reservation Status",
    "maxRows": 195,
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
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "LongName",
        "column": "long_name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Type",
        "column": "type",
        "kind": "string",
        "required": true,
        "maxLength": 11,
        "choices": [
          "INQUIRY",
          "WAITLIST",
          "PROVISIONAL",
          "CONFIRMED"
        ]
      },
      {
        "key": "Colour",
        "column": "colour",
        "kind": "string",
        "required": false,
        "maxLength": 7,
        "choices": [
          "#FF0000",
          "#FFA500",
          "#FFFF00",
          "#92D050",
          "#00B050",
          "#9DC3E6",
          "#0070C0",
          "#7030A0",
          "#FF99CC",
          "#996633",
          "#A6A6A6",
          "#000000"
        ]
      }
    ]
  },
  "banquet_menu_groups": {
    "model": "BqtBanquetMenuGroups",
    "table": "bqt_banquet_menu_groups",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Banquet Menu Groups",
    "maxRows": 195,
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
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "LongName",
        "column": "long_name",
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
        "maxLength": 25,
        "minLength": 3
      },
      {
        "key": "DisplaySequence",
        "column": "display_sequence",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      }
    ]
  },
  "category": {
    "model": "BqtCategory",
    "table": "bqt_category",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Category",
    "maxRows": 195,
    "optional": true,
    "unique": [
      [
        "Code"
      ],
      [
        "CategoryName"
      ]
    ],
    "references": [],
    "rules": [],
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
        "key": "CategoryName",
        "column": "category_name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      }
    ]
  },
  "sub_category": {
    "model": "BqtSubCategory",
    "table": "bqt_sub_category",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Sub Category",
    "maxRows": 495,
    "optional": true,
    "unique": [
      [
        "Code"
      ],
      [
        "SubCategoryName"
      ]
    ],
    "references": [
      {
        "field": "Category",
        "screen": "category",
        "key": "CategoryName"
      }
    ],
    "rules": [],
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
        "key": "Category",
        "column": "category",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "SubCategoryName",
        "column": "sub_category_name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      }
    ]
  },
  "equipment_master": {
    "model": "BqtEquipmentMaster",
    "table": "bqt_equipment_master",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Equipment Master",
    "maxRows": 581,
    "optional": true,
    "unique": [
      [
        "Code"
      ],
      [
        "EquipmentName"
      ]
    ],
    "references": [
      {
        "field": "Category",
        "screen": "category",
        "key": "CategoryName"
      },
      {
        "field": "SubCategoryName",
        "screen": "sub_category",
        "key": "SubCategoryName",
        "matchBy": {
          "field": "Category",
          "parentField": "Category"
        }
      }
    ],
    "rules": [],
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
        "key": "Category",
        "column": "category",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "SubCategoryName",
        "column": "sub_category_name",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "EquipmentName",
        "column": "equipment_name",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "InhouseQuantity",
        "column": "inhouse_quantity",
        "kind": "int",
        "required": true,
        "min": 0
      },
      {
        "key": "InhouseRate",
        "column": "inhouse_rate",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "TaxDetails",
        "column": "tax_details",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      }
    ]
  },
  "associated_room": {
    "model": "BqtAssociatedRoom",
    "table": "bqt_associated_room",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Associated Room",
    "maxRows": 581,
    "optional": true,
    "unique": [
      [
        "Code"
      ],
      [
        "AssociatedRoomName"
      ]
    ],
    "references": [
      {
        "field": "Floor",
        "screen": "floor",
        "key": "LongName"
      }
    ],
    "rules": [],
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
        "key": "AssociatedRoomName",
        "column": "associated_room_name",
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
        "maxLength": 15,
        "minLength": 3
      },
      {
        "key": "Location",
        "column": "location",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Floor",
        "column": "floor",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "GreenRoom",
        "column": "green_room",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "StorageRoom",
        "column": "storage_room",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "PreFunctionArea",
        "column": "pre_function_area",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "Units",
        "column": "units",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "Length",
        "column": "length",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "Breadth",
        "column": "breadth",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "Height",
        "column": "height",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "Area",
        "column": "area",
        "kind": "string",
        "required": true,
        "maxLength": 2000,
        "minLength": 0
      }
    ]
  },
  "function_room_features": {
    "model": "BqtFunctionRoomFeatures",
    "table": "bqt_function_room_features",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Function Room Features",
    "maxRows": 195,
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
    "rules": [],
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
  "function_room_setup_style": {
    "model": "BqtFunctionRoomSetupStyle",
    "table": "bqt_function_room_setup_style",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Function Room Setup Style",
    "maxRows": 594,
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
    "rules": [
      {
        "type": "lte",
        "a": "MinimumPax",
        "b": "MaximumPax",
        "message": "Maximum Pax must be the same as or more than Minimum Pax."
      }
    ],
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
        "key": "LongName",
        "column": "long_name",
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
        "maxLength": 15,
        "minLength": 3
      },
      {
        "key": "Setup",
        "column": "setup",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "choices": [
          "CLASSROOM",
          "THEATRE",
          "U-SHAPE",
          "RECEPTION",
          "HALF MOON",
          "BOARD ROOM"
        ]
      },
      {
        "key": "MinimumPax",
        "column": "minimum_pax",
        "kind": "int",
        "required": true,
        "min": 1
      },
      {
        "key": "MaximumPax",
        "column": "maximum_pax",
        "kind": "int",
        "required": true,
        "min": 1
      }
    ]
  },
  "cancellation_policy": {
    "model": "BqtCancellationPolicy",
    "table": "bqt_cancellation_policy",
    "primaryKey": [
      "Code",
      "DaysFrom"
    ],
    "displayName": "Cancellation Policy",
    "maxRows": 594,
    "optional": false,
    "unique": [
      [
        "Code",
        "DaysFrom"
      ]
    ],
    "references": [],
    "rules": [
      {
        "type": "lte",
        "a": "DaysFrom",
        "b": "DaysTo",
        "message": "Days To must be the same as or more than Days From."
      }
    ],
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
      },
      {
        "key": "DaysFrom",
        "column": "days_from",
        "kind": "int",
        "required": true,
        "min": 1
      },
      {
        "key": "DaysTo",
        "column": "days_to",
        "kind": "int",
        "required": true,
        "min": 1
      },
      {
        "key": "Type",
        "column": "type",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "choices": [
          "Value",
          "Percentage"
        ]
      },
      {
        "key": "AmountValueAmount",
        "column": "amount_value_amount",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      }
    ]
  },
  "function_room_1": {
    "model": "BqtFunctionRoom1",
    "table": "bqt_function_room_1",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Function Room 1",
    "maxRows": 582,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "LongName"
      ]
    ],
    "references": [
      {
        "field": "Floor",
        "screen": "floor",
        "key": "LongName"
      }
    ],
    "rules": [],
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
        "key": "LongName",
        "column": "long_name",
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
        "maxLength": 15,
        "minLength": 3
      },
      {
        "key": "Location",
        "column": "location",
        "kind": "string",
        "required": true,
        "maxLength": 30,
        "minLength": 3
      },
      {
        "key": "Floor",
        "column": "floor",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "SecurityType",
        "column": "security_type",
        "kind": "string",
        "required": true,
        "maxLength": 7,
        "choices": [
          "Private",
          "Public"
        ]
      },
      {
        "key": "Units",
        "column": "units",
        "kind": "string",
        "required": true,
        "maxLength": 3
      },
      {
        "key": "Length",
        "column": "length",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "Breadth",
        "column": "breadth",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "Height",
        "column": "height",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0
      },
      {
        "key": "Area",
        "column": "area",
        "kind": "string",
        "required": true,
        "maxLength": 2000,
        "minLength": 0
      },
      {
        "key": "Doors",
        "column": "doors",
        "kind": "string",
        "required": true,
        "maxLength": 2,
        "choices": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15"
        ]
      }
    ]
  },
  "function_room_2": {
    "model": "BqtFunctionRoom2",
    "table": "bqt_function_room_2",
    "primaryKey": [
      "FunctionRoom",
      "AssociatedRoom"
    ],
    "displayName": "Function Room 2",
    "maxRows": 195,
    "optional": false,
    "unique": [
      [
        "FunctionRoom",
        "AssociatedRoom"
      ]
    ],
    "references": [
      {
        "field": "FunctionRoom",
        "screen": "function_room_1",
        "key": "LongName"
      },
      {
        "field": "AssociatedRoom",
        "screen": "associated_room",
        "key": "AssociatedRoomName"
      }
    ],
    "rules": [],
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
        "key": "FunctionRoom",
        "column": "function_room",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "AssociatedRoom",
        "column": "associated_room",
        "kind": "string",
        "required": true,
        "maxLength": 30
      }
    ]
  },
  "function_room_3": {
    "model": "BqtFunctionRoom3",
    "table": "bqt_function_room_3",
    "primaryKey": [
      "FunctionRoom",
      "Features"
    ],
    "displayName": "Function Room 3",
    "maxRows": 195,
    "optional": false,
    "unique": [
      [
        "FunctionRoom",
        "Features"
      ]
    ],
    "references": [
      {
        "field": "FunctionRoom",
        "screen": "function_room_1",
        "key": "LongName"
      },
      {
        "field": "Features",
        "screen": "function_room_features",
        "key": "Description"
      }
    ],
    "rules": [],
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
        "key": "FunctionRoom",
        "column": "function_room",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "Features",
        "column": "features",
        "kind": "string",
        "required": true,
        "maxLength": 30
      }
    ]
  },
  "function_room_4": {
    "model": "BqtFunctionRoom4",
    "table": "bqt_function_room_4",
    "primaryKey": [
      "FunctionRoom",
      "SeatingStyle"
    ],
    "displayName": "Function Room 4",
    "maxRows": 195,
    "optional": false,
    "unique": [
      [
        "FunctionRoom",
        "SeatingStyle"
      ]
    ],
    "references": [
      {
        "field": "FunctionRoom",
        "screen": "function_room_1",
        "key": "LongName"
      },
      {
        "field": "SeatingStyle",
        "screen": "function_room_setup_style",
        "key": "LongName"
      }
    ],
    "rules": [],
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
        "key": "FunctionRoom",
        "column": "function_room",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "SeatingStyle",
        "column": "seating_style",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "Capacity",
        "column": "capacity",
        "kind": "int",
        "required": true,
        "min": 1
      }
    ]
  },
  "event_types": {
    "model": "BqtEventTypes",
    "table": "bqt_event_types",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Event Types",
    "maxRows": 195,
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
    "rules": [],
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
      },
      {
        "key": "Type",
        "column": "type",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "choices": [
          "AGM",
          "BIRTHDAY",
          "CONFERENCE",
          "WEDDING",
          "PARTY"
        ]
      }
    ]
  },
  "banquet_menu_master": {
    "model": "BqtBanquetMenuMaster",
    "table": "bqt_banquet_menu_master",
    "primaryKey": [
      "ItemCode",
      "Name",
      "Description"
    ],
    "displayName": "Banquet Menu Master",
    "maxRows": 4982,
    "optional": true,
    "unique": [
      [
        "ItemCode",
        "Name",
        "Description"
      ]
    ],
    "references": [
      {
        "field": "MenuGroup",
        "screen": "pos_menu_groups",
        "key": "Description"
      }
    ],
    "rules": [],
    "fields": [
      {
        "key": "ItemCode",
        "column": "item_code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "ShortName",
        "column": "short_name",
        "kind": "string",
        "required": true,
        "maxLength": 10
      },
      {
        "key": "MenuGroup",
        "column": "menu_group",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "KitchenCode",
        "column": "kitchen_code",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "minLength": 3
      },
      {
        "key": "Cost",
        "column": "cost",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0,
        "max": 100
      },
      {
        "key": "MenuType",
        "column": "menu_type",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "choices": [
          "Food",
          "Liquor",
          "Soft Drink",
          "Tobacco",
          "Others"
        ]
      },
      {
        "key": "DefaultBill",
        "column": "default_bill",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 100
      },
      {
        "key": "PrintOrder",
        "column": "print_order",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 100
      },
      {
        "key": "DiscountFlag",
        "column": "discount_flag",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "NCFlag",
        "column": "nc_flag",
        "kind": "string",
        "required": true,
        "maxLength": 3,
        "choices": [
          "Yes",
          "No"
        ]
      },
      {
        "key": "Description",
        "column": "description",
        "kind": "string",
        "required": false,
        "maxLength": 10,
        "minLength": 3
      },
      {
        "key": "UOM",
        "column": "uom",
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
      },
      {
        "key": "Rate",
        "column": "rate",
        "kind": "decimal",
        "required": true,
        "precision": 30,
        "scale": 10,
        "min": 0,
        "max": 9999999.99
      }
    ]
  },
  "item_classification": {
    "model": "BqtItemClassification",
    "table": "bqt_item_classification",
    "primaryKey": [
      "ItemCode"
    ],
    "displayName": "Item Classification",
    "maxRows": 4982,
    "optional": true,
    "unique": [
      [
        "ItemCode"
      ]
    ],
    "references": [
      {
        "field": "BanquetMenuGroup",
        "screen": "banquet_menu_groups",
        "key": "LongName"
      },
      {
        "field": "ItemType",
        "screen": "item_type",
        "key": "Description"
      },
      {
        "field": "ItemCode",
        "screen": "banquet_menu_master",
        "key": "ItemCode"
      }
    ],
    "rules": [],
    "fields": [
      {
        "key": "ItemCode",
        "column": "item_code",
        "kind": "int",
        "required": true,
        "min": 0,
        "max": 9999
      },
      {
        "key": "BanquetMenuGroup",
        "column": "banquet_menu_group",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "ItemType",
        "column": "item_type",
        "kind": "string",
        "required": true,
        "maxLength": 25
      },
      {
        "key": "FoodClassification",
        "column": "food_classification",
        "kind": "string",
        "required": true,
        "maxLength": 7,
        "choices": [
          "Veg",
          "Non-Veg"
        ]
      },
      {
        "key": "CateringType",
        "column": "catering_type",
        "kind": "string",
        "required": true,
        "maxLength": 10,
        "choices": [
          "In-House",
          "Outsourced"
        ]
      }
    ]
  },
  "service_managers": {
    "model": "BqtServiceManagers",
    "table": "bqt_service_managers",
    "primaryKey": [
      "Code"
    ],
    "displayName": "Service Managers",
    "maxRows": 32,
    "optional": false,
    "unique": [
      [
        "Code"
      ],
      [
        "Name"
      ]
    ],
    "references": [],
    "rules": [],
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
        "key": "Name",
        "column": "name",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "Designation",
        "column": "designation",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "Department",
        "column": "department",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "EmailID",
        "column": "email_id",
        "kind": "string",
        "required": true,
        "maxLength": 200,
        "emails": true
      },
      {
        "key": "AlternateEmail",
        "column": "alternate_email",
        "kind": "string",
        "required": false,
        "maxLength": 200,
        "emails": true
      },
      {
        "key": "MobileNumber",
        "column": "mobile_number",
        "kind": "string",
        "required": true,
        "maxLength": 30
      },
      {
        "key": "AlternateContact",
        "column": "alternate_contact",
        "kind": "string",
        "required": false,
        "maxLength": 30
      }
    ]
  }
};

export const BQT_SCREEN_ORDER = Object.keys(BQT_SCHEMA);
