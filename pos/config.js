window.IDS_CONFIG={
 "modules": [
  {
   "id": "setup_outlets",
   "n": 1,
   "sheet": "Setup Outlets",
   "file": "worksheets/sheet2.xml",
   "note": "Please update your property specific Outlet Details. Code should be 3 characters. Name can be 30 characters & short name can be upto 10 characters. Link to FO, Link to Finance, Round Off Type, Tax Inclusive, Multi Currency & F&B Outlet should be selected from the List.",
   "max": 33,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Code should be 3 characters",
     "c": "B",
     "h": "Outlet Code",
     "req": true,
     "ex": "COF"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Coffee Shop"
    },
    {
     "k": "text",
     "max": 10,
     "hint": "Shot Name can be upto 10 characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "CoffeeShop"
    },
    {
     "k": "list",
     "opts": [
      "Normal",
      "Room Service",
      "Fast Food",
      "Banquets",
      "Shops",
      "Bakery Module"
     ],
     "hint": "Select Outlet Type from List",
     "c": "E",
     "h": "Outlet Type",
     "req": true,
     "ex": "Normal"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "F",
     "h": "Link to FO",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "G",
     "h": "Link to Finance",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "None",
      "Nearer",
      "Higher",
      "Lower"
     ],
     "hint": "Select Type from the List",
     "c": "H",
     "h": "Round Off Type",
     "req": true,
     "ex": "Nearer"
    },
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Enter the Value",
     "c": "I",
     "h": "Round Off Amount",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "hint": "Type the Department Name",
     "c": "J",
     "h": "Department",
     "req": true,
     "ex": "F&B Service"
    },
    {
     "k": "text",
     "hint": "Type Cost Center Name",
     "c": "K",
     "h": "Cost Center",
     "req": true,
     "ex": "Coffee Shop"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "L",
     "h": "Tax Inclusive",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "M",
     "h": "Multi Currency",
     "req": true,
     "ex": "No"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "N",
     "h": "F&B Outlet",
     "req": true,
     "ex": "Yes"
    }
   ],
   "init": [],
   "hdr": 15,
   "start": 17
  },
  {
   "id": "outlet_sessions",
   "n": 2,
   "sheet": "Outlet Sessions",
   "file": "worksheets/sheet3.xml",
   "note": "Please update property specific Session Details in Input Table (In addition to Shell Standard). Code should be 2 Characters. Description can be 30 characters and Short name can be 10 Characters.",
   "max": 25,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 2,
     "hint": "Code should be 2 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "BF",
     "min": 2
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Breakfast"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Breakfast"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "outlet_order_types",
   "n": 3,
   "sheet": "Outlet Order Types",
   "file": "worksheets/sheet4.xml",
   "note": "Please update property specific Order Type Details in Input Table (In addition to Shell Standard). Code should be numeric. Description can be 30 characters and Short name can be 10 Characters.",
   "max": 25,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Code should be numeric",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Standard KOT"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Std KOT"
    }
   ],
   "init": [
    [
     "1",
     "Standard KOT",
     "Std KOT"
    ],
    [
     "2",
     "Non Chargeable KOT",
     "NC KOT"
    ]
   ],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "link_outlet_sessions",
   "n": 4,
   "sheet": "Link Outlet Sessions",
   "file": "worksheets/sheet5.xml",
   "note": "Please Link outlets with related sessions and update property specific session timings. Outlet & Session should be selected from List.",
   "max": 194,
   "uniq": [
    [
     "M",
     "N"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "setup_outlets",
      "B"
     ],
     "hint": "Select Outlet from List",
     "c": "M",
     "h": "Outlet",
     "req": true,
     "ex": "COF"
    },
    {
     "k": "list",
     "ref": [
      "outlet_sessions",
      "K"
     ],
     "hint": "Select Session from List",
     "c": "N",
     "h": "Session",
     "req": true,
     "ex": "BF",
     "extra": [
      "BF",
      "DN",
      "ES",
      "GN",
      "LN",
      "MN"
     ]
    },
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Type the Order Number",
     "c": "O",
     "h": "Order",
     "req": true,
     "ex": "1"
    },
    {
     "k": "time",
     "frac": true,
     "hint": "Enter Starting time of the Session",
     "c": "P",
     "h": "Starting Time",
     "req": true,
     "ex": "07:00"
    },
    {
     "k": "time",
     "frac": true,
     "hint": "Enter Ending time of the Session",
     "c": "Q",
     "h": "Ending Time",
     "req": true,
     "ex": "11:00"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "link_outlet_order_types",
   "n": 5,
   "sheet": "Link Outlet Order Types",
   "file": "worksheets/sheet6.xml",
   "note": "Please link outlets with related KOT Types and tag KOT# Type. Outlet Code, KOT Type & KOT# Type should be selected from List. Outlet Type & KOT Type are no edit fields.",
   "max": 194,
   "uniq": [
    [
     "M",
     "O"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "setup_outlets",
      "B"
     ],
     "hint": "Select Outlet from List",
     "c": "M",
     "h": "Outlet Code",
     "req": true,
     "ex": "COF"
    },
    {
     "k": "formula",
     "c": "N",
     "h": "Outlet Type",
     "req": false,
     "ex": "",
     "lk": {
      "src": "M",
      "mod": "setup_outlets",
      "key": "B",
      "ret": "E"
     }
    },
    {
     "k": "list",
     "ref": [
      "outlet_order_types",
      "K"
     ],
     "hint": "Select KOT Type from List",
     "c": "O",
     "h": "KOT Type",
     "req": true,
     "ex": "1"
    },
    {
     "k": "formula",
     "c": "P",
     "h": "KOT Name",
     "req": false,
     "ex": "",
     "lk": {
      "src": "O",
      "mod": "outlet_order_types",
      "key": "K",
      "ret": "L"
     }
    },
    {
     "k": "list",
     "opts": [
      "Auto Generation",
      "Validate KOT Book",
      "Manual Entry"
     ],
     "hint": "Select KOT# Type from List",
     "c": "Q",
     "h": "KOT# Type",
     "req": true,
     "ex": "Auto Generation"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "nc_departments",
   "n": 6,
   "sheet": "Departments for NC",
   "file": "worksheets/sheet7.xml",
   "note": "Please update property specific NC Departments in additional to Shell Standard in Input Table. Code can be 3 characters, Description can be 30 Characters & Short Name can be 10 Characters.",
   "max": 25,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 Characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "ACC"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Accounts"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Accounts"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "menu_groups",
   "n": 7,
   "sheet": "Menu Groups",
   "file": "worksheets/sheet8.xml",
   "note": "Please update property specific Menu Groups in Input Table Area. Code should be numeric, Description can be 30 Characters & Short Name can be 10 Characters.",
   "max": 294,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 999,
     "hint": "Code should be numeric",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Soups"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Soups"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "servers",
   "n": 8,
   "sheet": "Servers or Stewards",
   "file": "worksheets/sheet9.xml",
   "note": "Please update property specific Stewards Details in Input Table Area. Code can be 3 Characters, Description can be 30 Characters & Short Name can be 10 Characters.",
   "max": 94,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 Characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "JHN"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "John"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "John"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "touch_screen_groups",
   "n": 9,
   "sheet": "Touch Screen Groups",
   "file": "worksheets/sheet10.xml",
   "note": "Please update property specific Touch Screen Groups in Input Table Area. Code should be numeric, Description can be 30 Characters & Short Name can be 10 Characters.",
   "max": 294,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 999,
     "hint": "Code should be numeric",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Soups"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Soups"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "table_master",
   "n": 10,
   "sheet": "Restaurant Table Master",
   "file": "worksheets/sheet11.xml",
   "note": "Please update property specific Table Masters Outlet wise in Input Table Area. Outlet can be selected from List. Table# can be alpha numeric upto 5 characters. Covers should be numeric and Location view can be upto 30 characters.",
   "max": 25,
   "uniq": [
    [
     "L",
     "M"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "setup_outlets",
      "B"
     ],
     "hint": "Select Outlet from List",
     "c": "L",
     "h": "Outlet",
     "req": true,
     "ex": "COF"
    },
    {
     "k": "text",
     "max": 5,
     "hint": "Table# can be alpha numeric upto 5 Characters",
     "c": "M",
     "h": "Table #",
     "req": true,
     "ex": "1"
    },
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Covers should be numeric",
     "c": "N",
     "h": "Maximum Covers",
     "req": true,
     "ex": "4"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Location View can be upto 30 characters",
     "c": "O",
     "h": "Location View",
     "req": true,
     "ex": "Left Side"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "kitchens",
   "n": 11,
   "sheet": "Kitchens",
   "file": "worksheets/sheet12.xml",
   "note": "Please update property specific Kitchen Details in Input Table Area. Code can be 3 Characters, Description can be 30 Characters & Short Name can be 10 Characters.",
   "max": 25,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 Characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "MKT"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Main Kitchen"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "MainKitchn"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "open_item_definition",
   "n": 12,
   "sheet": "Open Item Definition",
   "file": "worksheets/sheet13.xml",
   "note": "Please update property specific NC % or Cost % in Input Table Area. Menu Type & Discount Allowed can be selected from List. NC% or Cost% & Default Bill should be numeric.",
   "max": 25,
   "uniq": [
    "L"
   ],
   "cols": [
    {
     "k": "list",
     "opts": [
      "Food",
      "Liquor",
      "Soft Drink",
      "Tobacco",
      "Others"
     ],
     "hint": "Select Menu Type from List",
     "c": "L",
     "h": "Menu Type",
     "req": true,
     "ex": "Food"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 100,
     "hint": "Enter NC % or Cost%. Value should be numeric.",
     "c": "M",
     "h": "NC / Cost %",
     "req": true,
     "ex": "30"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "N",
     "h": "Discount Allowed",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Mention Default Bill #",
     "c": "O",
     "h": "Default Bill",
     "req": true,
     "ex": "1"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "menu_master",
   "n": 13,
   "sheet": "Menu Master",
   "file": "worksheets/sheet14.xml",
   "note": "Please update property specific Menu Details in Input Table Area. Outlet code, Menu Group, Kitchen Code, Touch Screen Group, Menu Type, Discount Flag & NC Flag should be selected from List. Item Code, Cost%, Default Bill & Print Order should be numeric. Name can be 30 characters, short name can be 10 characters, Description can be 10 characters, UOM can be up to 30 characters & currency should be 3 characters.",
   "max": 4981,
   "uniq": [
    [
     "B",
     "C",
     "O"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "setup_outlets",
      "B"
     ],
     "hint": "Select Outlet from List",
     "c": "B",
     "h": "Outlet Code",
     "req": true,
     "ex": "COF"
    },
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Please enter unique item code for the outlet",
     "c": "C",
     "h": "Item Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "D",
     "h": "Name",
     "req": true,
     "ex": "Ceaser Salad"
    },
    {
     "k": "text",
     "max": 10,
     "hint": "Shot Name can be upto 10 characters",
     "c": "E",
     "h": "Short Name",
     "req": true,
     "ex": "CeaserSald"
    },
    {
     "k": "list",
     "ref": [
      "menu_groups",
      "L"
     ],
     "hint": "Select Menu Group from List",
     "c": "F",
     "h": "Menu Group",
     "req": true,
     "ex": "Salads"
    },
    {
     "k": "list",
     "ref": [
      "kitchens",
      "K"
     ],
     "hint": "Select Kitchen Code from List",
     "c": "G",
     "h": "Kitchen Code",
     "req": true,
     "ex": "MKT"
    },
    {
     "k": "list",
     "ref": [
      "touch_screen_groups",
      "L"
     ],
     "hint": "Select Touch Screen Group from List. ",
     "c": "H",
     "h": "Touch Screen Group",
     "req": true,
     "ex": "Salads"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 100,
     "hint": "Enter NC% or Cost% value",
     "c": "I",
     "h": "Cost%",
     "req": true,
     "pct": true,
     "ex": "30"
    },
    {
     "k": "list",
     "opts": [
      "Food",
      "Liquor",
      "Soft Drink",
      "Tobacco",
      "Others"
     ],
     "hint": "Select Menu Type from List",
     "c": "J",
     "h": "Menu Type",
     "req": true,
     "ex": "Food"
    },
    {
     "k": "int",
     "min": 0,
     "max": 100,
     "hint": "Enter default bill number value",
     "c": "K",
     "h": "Default Bill",
     "req": true,
     "ex": "1"
    },
    {
     "k": "int",
     "min": 0,
     "max": 100,
     "hint": "Enter print order number value",
     "c": "L",
     "h": "Print Order",
     "req": true,
     "ex": "1"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "M",
     "h": "Discount Flag",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "N",
     "h": "NC Flag",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Enter Description of the Item. Put '...' for no descripiton.",
     "c": "O",
     "h": "Description",
     "req": false,
     "ex": "Veg"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Unit of Measurement of the Item",
     "c": "P",
     "h": "UOM",
     "req": true,
     "ex": "Portions"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Code should be 3 characters",
     "c": "Q",
     "h": "Currency",
     "req": true,
     "ex": "INR"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 9999999.99,
     "hint": "Enter Item Rate",
     "c": "R",
     "h": "Rate",
     "req": true,
     "ex": "30"
    }
   ],
   "init": [],
   "hdr": 17,
   "start": 19
  },
  {
   "id": "group_modifiers",
   "n": 14,
   "sheet": "Group Modifiers",
   "file": "worksheets/sheet17.xml",
   "note": "Please update property specific Group Modifiers Details in Input Table. Code should be numeric and Description can be 30 characters.",
   "max": 25,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 998,
     "hint": "Code should be numeric",
     "c": "J",
     "h": "Code",
     "req": true,
     "ex": "101"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "K",
     "h": "Description",
     "req": true,
     "ex": "Platter Group"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "modifier_master",
   "n": 15,
   "sheet": "Modifier Master",
   "file": "worksheets/sheet18.xml",
   "note": "Please update property specific Modifier Master details in Input Table. Code shold be numeric, Modifier Name can be 20 characters, Charge Amount should be numeric value and Group Modifier should be selected from Drop Down List.",
   "max": 194,
   "uniq": [
    "L",
    "M"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9998,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Modifier Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 20,
     "hint": "Name can be 20 characters",
     "c": "M",
     "h": "Modifier Name",
     "req": true,
     "ex": "Hash Brown"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter additional charge amount",
     "c": "N",
     "h": "Charge",
     "req": true,
     "ex": "5"
    },
    {
     "k": "list",
     "ref": [
      "group_modifiers",
      "K"
     ],
     "hint": "Select Group Modifier Name from List",
     "c": "O",
     "h": "Group",
     "req": true,
     "ex": "Platter Group"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "link_items_groups",
   "n": 16,
   "sheet": "Link Items Groups",
   "file": "worksheets/sheet19.xml",
   "note": "Please link the items to Modifier Groups in Input Table. Outlet Code & Item Code can be selected from Drop Down List. Outlet Name & Item Name are not input fields. Group Modifier should be selected from Drop Down List.",
   "max": 194,
   "uniq": [
    [
     "M",
     "O",
     "Q"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "setup_outlets",
      "B"
     ],
     "hint": "Select Outlet Code from List",
     "c": "M",
     "h": "Outlet Code",
     "req": true,
     "ex": "COF"
    },
    {
     "k": "formula",
     "hint": "Name can be 20 characters",
     "c": "N",
     "h": "Outlet Name",
     "req": false,
     "ex": "",
     "lk": {
      "src": "M",
      "mod": "setup_outlets",
      "key": "B",
      "ret": "C"
     }
    },
    {
     "k": "list",
     "ref": [
      "menu_master",
      "C"
     ],
     "hint": "Select Item Code from List",
     "c": "O",
     "h": "Item Code",
     "req": true,
     "ex": "141",
     "refBy": "M",
     "refByCol": "B"
    },
    {
     "k": "formula",
     "hint": "Name can be 20 characters",
     "c": "P",
     "h": "Item Name",
     "req": false,
     "ex": "",
     "lk": {
      "src": "O",
      "mod": "menu_master",
      "key": "C",
      "ret": "D"
     }
    },
    {
     "k": "list",
     "ref": [
      "group_modifiers",
      "K"
     ],
     "hint": "Select Group Modifier Name from List",
     "c": "Q",
     "h": "Group",
     "req": true,
     "ex": "Platter Group"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  }
 ],
 "optional": [
  12,
  14,
  15,
  16
 ],
 "toc": [
  [
   "Setup Outlets",
   "Setup Outlets"
  ],
  [
   "Outlet Sessions",
   "Outlet Sessions"
  ],
  [
   "Outlet Order Types",
   "Outlet Order Types"
  ],
  [
   "Link Outlet Sessions",
   "Link Outlet Sessions"
  ],
  [
   "Link Outlet Order Types",
   "Link Outlet Order Types"
  ],
  [
   "Departments for NC",
   "Departments for NC"
  ],
  [
   "Menu Groups",
   "Menu Groups"
  ],
  [
   "Servers or Stewards",
   "Servers or Stewards"
  ],
  [
   "Touch Screen Groups",
   "Touch Screen Groups"
  ],
  [
   "Restaurant Table Master",
   "Restaurant Table Master"
  ],
  [
   "Kitchens",
   "Kitchens"
  ],
  [
   "Open Item Definition",
   "Open Item Definition"
  ],
  [
   "Menu Master",
   "Menu Master"
  ],
  [
   "Group Modifiers",
   "Group Modifiers"
  ],
  [
   "Modifier Master",
   "Modifier Master"
  ],
  [
   "Link Items Groups",
   "Link Items Groups"
  ],
  [
   null,
   null
  ],
  [
   null,
   null
  ],
  [
   null,
   null
  ],
  [
   null,
   null
  ],
  [
   null,
   null
  ]
 ],
 "suite": "pos"
};
window.POS_CONFIG = window.IDS_CONFIG;
