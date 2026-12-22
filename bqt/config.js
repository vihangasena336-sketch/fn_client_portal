window.IDS_CONFIG={
 "modules": [
  {
   "id": "banquet_block_reasons",
   "n": 1,
   "sheet": "Banquet Block Reasons",
   "file": "worksheets/sheet2.xml",
   "note": "Please update your property specific Banquet Block Reasons",
   "max": 55,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "J",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "K",
     "h": "Description",
     "req": true,
     "ex": "AC Repair"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "floor",
   "n": 2,
   "sheet": "Floor",
   "file": "worksheets/sheet3.xml",
   "note": "Please update your property specific Floor Details. Long name can be 30 characters and Short name can be 15 characters.",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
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
     "hint": "Long Name can be 30 characters",
     "c": "L",
     "h": "Long Name",
     "req": true,
     "ex": "1st Floor"
    },
    {
     "k": "text",
     "min": 3,
     "max": 15,
     "hint": "Short Name can be 15 characters",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "1st Floor"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "item_type",
   "n": 3,
   "sheet": "Item Type",
   "file": "worksheets/sheet4.xml",
   "note": "Please update your property specific Item Type Details",
   "max": 195,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "J",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 25,
     "hint": "Description can be 25 characters",
     "c": "K",
     "h": "Description",
     "req": true,
     "ex": "Indian"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "pos_menu_groups",
   "n": 4,
   "sheet": "POS Menu Groups",
   "file": "worksheets/sheet5.xml",
   "note": "Please update property specific POS Menu Groups in Input Table Area. Code should be numeric, Description can be 30 Characters & Short Name can be 10 Characters.",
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
   "id": "reservation_status",
   "n": 5,
   "sheet": "Reservation Status",
   "file": "worksheets/sheet6.xml",
   "note": "Please update your property specific Reservation Status Details. Code should be numeric, Long Name can be 30 characters, Type should be selected from List and Cell to be colored as required.",
   "max": 195,
   "uniq": [
    "L",
    "M"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "M",
     "h": "Long Name",
     "req": true,
     "ex": "Confirmed with Advance"
    },
    {
     "k": "list",
     "opts": [
      "INQUIRY",
      "WAITLIST",
      "PROVISIONAL",
      "CONFIRMED"
     ],
     "hint": "Select Type from List",
     "c": "N",
     "h": "Type",
     "req": true,
     "ex": "CONFIRMED"
    },
    {
     "k": "color",
     "hint": "Color the Cell as required",
     "c": "O",
     "h": "Colour",
     "req": false,
     "ex": ""
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "banquet_menu_groups",
   "n": 6,
   "sheet": "Banquet Menu Groups",
   "file": "worksheets/sheet7.xml",
   "note": "Please update your property specific Banquet Menu Groups. Code & Display Sequence should be numeric. Long Name can be 30 characters & Short Name can be 25 characters.",
   "max": 195,
   "uniq": [
    "L",
    "M"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "M",
     "h": "Long Name",
     "req": true,
     "ex": "Salads"
    },
    {
     "k": "text",
     "min": 3,
     "max": 25,
     "hint": "Short Name can be 25 characters",
     "c": "N",
     "h": "Short Name",
     "req": true,
     "ex": "Salads"
    },
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Sequence should be numeric",
     "c": "O",
     "h": "Display Sequence",
     "req": true,
     "ex": "1"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "category",
   "n": 7,
   "sheet": "Category",
   "file": "worksheets/sheet8.xml",
   "note": "Please update your property specific Equipment Category Details. Code should be numeric, Category Name can be 30 characters.",
   "max": 195,
   "uniq": [
    "L",
    "M"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "M",
     "h": "Category Name",
     "req": true,
     "ex": "Electronics"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "sub_category",
   "n": 8,
   "sheet": "Sub Category",
   "file": "worksheets/sheet9.xml",
   "note": "Please update your property specific Equipment Sub Category Details. Code should be numeric, Category should be selected from Drop Down List & Sub Category Name can be 30 characters.",
   "max": 495,
   "uniq": [
    "L",
    "N"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "list",
     "ref": [
      "category",
      "M"
     ],
     "hint": "Select Main Category from Drop Down ",
     "c": "M",
     "h": "Category",
     "req": true,
     "ex": "Electronics"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "N",
     "h": "Sub Category Name",
     "req": true,
     "ex": "Audio Equipment"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "equipment_master",
   "n": 9,
   "sheet": "Equipment Master",
   "file": "worksheets/sheet10.xml",
   "note": "Please update your property specific Equipment Details. Category & Sub Category should be selected from Drop Down List. Equipment Name can 30 characters, Inhouse Quantity & Rate should be numeric. Provide tax applicable on equipments.",
   "max": 581,
   "uniq": [
    "C",
    "F"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "C",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "list",
     "ref": [
      "category",
      "M"
     ],
     "hint": "Select Main Category from Drop Down ",
     "c": "D",
     "h": "Category",
     "req": true,
     "ex": "Electronics"
    },
    {
     "k": "list",
     "ref": [
      "sub_category",
      "N"
     ],
     "hint": "Select Sub Catgory from Drop Down List",
     "c": "E",
     "h": "Sub Category Name",
     "req": true,
     "ex": "Audio Equipment",
     "refBy": "D",
     "refByCol": "M"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Equipment Name can be 30 characters",
     "c": "F",
     "h": "Equipment Name",
     "req": true,
     "ex": "Cordless Mikes"
    },
    {
     "k": "int",
     "min": 0,
     "hint": "Enter Inhouse Quantity",
     "c": "G",
     "h": "Inhouse Quantity",
     "req": true,
     "ex": "10"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Inhouse Rate",
     "c": "H",
     "h": "Inhouse Rate",
     "req": true,
     "ex": "250"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Tax Details can be 30 characters",
     "c": "I",
     "h": "Tax Details",
     "req": true,
     "ex": "GST@10%"
    }
   ],
   "init": [],
   "hdr": 20,
   "start": 21
  },
  {
   "id": "associated_room",
   "n": 10,
   "sheet": "Associated Room",
   "file": "worksheets/sheet11.xml",
   "note": "Please update property specific Associated Rooms details. Code should be numeric, Asstd Room Name & Location can be 30 characters, Short Name can be 15 characters, Floor should be selected from Drop Down List. Select Yes / No for Green Room, Storage Room & Pre-Function Area. UOM can be 3 characters. Length, Breadth, Height & Area should be numeric. Please note Associated rooms are not main Venues.",
   "max": 581,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "B",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Associated Room Name can be 30 characters",
     "c": "C",
     "h": "Associated Room Name",
     "req": true,
     "ex": "Green Room"
    },
    {
     "k": "text",
     "min": 3,
     "max": 15,
     "hint": "Short Name can be 15 Characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "Green Room"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Location can be 30 characters",
     "c": "E",
     "h": "Location",
     "req": true,
     "ex": "Bqt Hall Back"
    },
    {
     "k": "list",
     "ref": [
      "floor",
      "L"
     ],
     "hint": "Select Floor from Drop Down",
     "c": "F",
     "h": "Floor",
     "req": true,
     "ex": "1st Floor"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "G",
     "h": "Green Room",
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
     "c": "H",
     "h": "Storage Room",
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
     "c": "I",
     "h": "Pre-Function Area",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "text",
     "max": 3,
     "hint": "UOM can be 3 characters",
     "c": "J",
     "h": "Units",
     "req": true,
     "ex": "Meters"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Length",
     "c": "K",
     "h": "Length",
     "req": true,
     "ex": "10"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Breadth",
     "c": "L",
     "h": "Breadth",
     "req": true,
     "ex": "15"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Height",
     "c": "M",
     "h": "Height",
     "req": true,
     "ex": "25"
    },
    {
     "k": "text",
     "min": 0,
     "hint": "Enter Area specifications",
     "c": "N",
     "h": "Area",
     "req": true,
     "ex": "10X25"
    }
   ],
   "init": [],
   "hdr": 18,
   "start": 19
  },
  {
   "id": "function_room_features",
   "n": 11,
   "sheet": "Function Room Features",
   "file": "worksheets/sheet12.xml",
   "note": "Please update your property specific Function Room Features. Code should be numeric, Description can be 30 characters.",
   "max": 195,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "J",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "K",
     "h": "Description",
     "req": true,
     "ex": "Pool View"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "function_room_setup_style",
   "n": 12,
   "sheet": "Function Room Setup Style",
   "file": "worksheets/sheet13.xml",
   "note": "Please update property specific Seating Style details. Code should be numeric, Long Name can be 30 characters, Short Name can be 15 characters, Setup should be selected from Drop Down List. Enter Minimum & Maximum recommended Pax.",
   "max": 594,
   "uniq": [
    "N",
    "O"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "O",
     "h": "Long Name",
     "req": true,
     "ex": "Class Room"
    },
    {
     "k": "text",
     "min": 3,
     "max": 15,
     "hint": "Short Name can be 15 Characters",
     "c": "P",
     "h": "Short Name",
     "req": true,
     "ex": "Class Room"
    },
    {
     "k": "list",
     "opts": [
      "CLASSROOM",
      "THEATRE",
      "U-SHAPE",
      "RECEPTION",
      "HALF MOON",
      "BOARD ROOM"
     ],
     "hint": "Select Setup from Drop Down List",
     "c": "Q",
     "h": "Setup",
     "req": true,
     "ex": "CLASSROOM"
    },
    {
     "k": "int",
     "min": 1,
     "hint": "Enter Recommended Minimum Pax",
     "c": "R",
     "h": "Minimum Pax",
     "req": true,
     "ex": "10"
    },
    {
     "k": "int",
     "min": 1,
     "hint": "Enter Recommended Maximum Pax",
     "c": "S",
     "h": "Maximum Pax",
     "req": true,
     "ex": "100"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7,
   "rules": [
    {
     "t": "lte",
     "a": "R",
     "b": "S",
     "msg": "Maximum Pax must be the same as or more than Minimum Pax."
    }
   ]
  },
  {
   "id": "cancellation_policy",
   "n": 13,
   "sheet": "Cancellation Policy",
   "file": "worksheets/sheet14.xml",
   "note": "Please update property specific Cancellation Policy details. Code should be numeric, Description can be 30 characters, Days From & To should be numeric and Type can be selected from Drop Down List. Enter %Amount or Value Amount.",
   "max": 594,
   "uniq": [
    [
     "N",
     "P"
    ]
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "O",
     "h": "Description",
     "req": true,
     "ex": "Marriage Cancelaltion"
    },
    {
     "k": "int",
     "min": 1,
     "hint": "Enter From Days Value",
     "c": "P",
     "h": "Days From",
     "req": true,
     "ex": "1"
    },
    {
     "k": "int",
     "min": 1,
     "hint": "Enter To Days Value",
     "c": "Q",
     "h": "Days To",
     "req": true,
     "ex": "5"
    },
    {
     "k": "list",
     "opts": [
      "Value",
      "Percentage"
     ],
     "hint": "Select Type from List",
     "c": "R",
     "h": "Type",
     "req": true,
     "ex": "Percentage"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Cancellation % or Cancellation Amount",
     "c": "S",
     "h": "% Amount / Value Amount",
     "req": true,
     "ex": "100"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7,
   "rules": [
    {
     "t": "lte",
     "a": "P",
     "b": "Q",
     "msg": "Days To must be the same as or more than Days From."
    }
   ]
  },
  {
   "id": "function_room_1",
   "n": 14,
   "sheet": "Function Room 1",
   "file": "worksheets/sheet15.xml",
   "note": "Please update property specific Function Rooms details. Code should be numeric, Long Name & Location can be 30 characters, Short Name can be 15 characters, Floor should be selected from Drop Down List. UOM can be 3 characters. Length, Breadth, Height, & Doors should be numeric. Enter Area specifications.",
   "max": 582,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "B",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "C",
     "h": "Long Name",
     "req": true,
     "ex": "Dhafra"
    },
    {
     "k": "text",
     "min": 3,
     "max": 15,
     "hint": "Short Name can be 15 Characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "Dhafra"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Location can be 30 characters",
     "c": "E",
     "h": "Location",
     "req": true,
     "ex": "Banquet Hall"
    },
    {
     "k": "list",
     "ref": [
      "floor",
      "L"
     ],
     "hint": "Select Floor from Drop Down",
     "c": "F",
     "h": "Floor",
     "req": true,
     "ex": "Ground Floor"
    },
    {
     "k": "list",
     "opts": [
      "Private",
      "Public"
     ],
     "hint": "Select Type from List",
     "c": "G",
     "h": "Security Type",
     "req": true,
     "ex": "Public"
    },
    {
     "k": "text",
     "max": 3,
     "hint": "UOM can be 3 characters",
     "c": "H",
     "h": "Units",
     "req": true,
     "ex": "Meters"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Length",
     "c": "I",
     "h": "Length",
     "req": true,
     "ex": "10"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Breadth",
     "c": "J",
     "h": "Breadth",
     "req": true,
     "ex": "15"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Height",
     "c": "K",
     "h": "Height",
     "req": true,
     "ex": "25"
    },
    {
     "k": "text",
     "min": 0,
     "hint": "Enter Area specifications",
     "c": "L",
     "h": "Area",
     "req": true,
     "ex": "10X25"
    },
    {
     "k": "list",
     "opts": [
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
     ],
     "hint": "Select No of Doors from List",
     "c": "M",
     "h": "Doors",
     "req": true,
     "ex": "2"
    }
   ],
   "init": [],
   "hdr": 18,
   "start": 19
  },
  {
   "id": "function_room_2",
   "n": 15,
   "sheet": "Function Room 2",
   "file": "worksheets/sheet16.xml",
   "note": "Please update your property specific Associated Rooms linked to Function Rooms. Code should be numeric, Function Room & Associated Room should be selected from List.",
   "max": 195,
   "uniq": [
    [
     "L",
     "M"
    ]
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "list",
     "ref": [
      "function_room_1",
      "C"
     ],
     "hint": "Select Function Room Name from List",
     "c": "L",
     "h": "Function Room",
     "req": true,
     "ex": "Dhafra"
    },
    {
     "k": "list",
     "ref": [
      "associated_room",
      "C"
     ],
     "hint": "Select Assocaited Room from List",
     "c": "M",
     "h": "Associated Room",
     "req": true,
     "ex": "Green Room"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "function_room_3",
   "n": 16,
   "sheet": "Function Room 3",
   "file": "worksheets/sheet17.xml",
   "note": "Please update your property specific Features linked to Function Rooms. Code should be numeric, Function Room & Features should be selected from List.",
   "max": 195,
   "uniq": [
    [
     "L",
     "M"
    ]
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "list",
     "ref": [
      "function_room_1",
      "C"
     ],
     "hint": "Select Function Room Name from List",
     "c": "L",
     "h": "Function Room",
     "req": true,
     "ex": "Dhafra"
    },
    {
     "k": "list",
     "ref": [
      "function_room_features",
      "K"
     ],
     "hint": "Select Features from List",
     "c": "M",
     "h": "Features",
     "req": true,
     "ex": "Pool View"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "function_room_4",
   "n": 17,
   "sheet": "Function Room 4",
   "file": "worksheets/sheet18.xml",
   "note": "Please update your property specific seating styles linked to Function Rooms. Code should be numeric, Function Room & Seating Style should be selected from List. Capacity should be numeric.",
   "max": 195,
   "uniq": [
    [
     "M",
     "N"
    ]
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "list",
     "ref": [
      "function_room_1",
      "C"
     ],
     "hint": "Select Function Room Name from List",
     "c": "M",
     "h": "Function Room",
     "req": true,
     "ex": "Dhafra"
    },
    {
     "k": "list",
     "ref": [
      "function_room_setup_style",
      "O"
     ],
     "hint": "Select Seating Style from List",
     "c": "N",
     "h": "Seating Style",
     "req": true,
     "ex": "Class Room"
    },
    {
     "k": "int",
     "min": 1,
     "hint": "Enter Seating Capacity",
     "c": "O",
     "h": "Capacity",
     "req": true,
     "ex": "100"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "event_types",
   "n": 18,
   "sheet": "Event Types",
   "file": "worksheets/sheet19.xml",
   "note": "Please update your property specific Event Type Details. Code should be numeric, Description can be 30 characters & Type should be selected from List.",
   "max": 195,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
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
     "hint": "Description can be 30 characters",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Wedding"
    },
    {
     "k": "list",
     "opts": [
      "AGM",
      "BIRTHDAY",
      "CONFERENCE",
      "WEDDING",
      "PARTY"
     ],
     "hint": "Select Type from List",
     "c": "M",
     "h": "Type",
     "req": true,
     "ex": "WEDDING"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 6
  },
  {
   "id": "banquet_menu_master",
   "n": 19,
   "sheet": "Banquet Menu Master",
   "file": "worksheets/sheet20.xml",
   "note": "Please update your property specific Banquet Menu Master Details. Code should be numeric, Name & Description can be 30 characters, Short Name can be 10 characters, Menu Group, Menu Type, Discount Flag & NC Flag should be selected from List. Kitchen code, UOM & Currency should be 3 characters. Enter Cost%, Default Bill, Print Order & Rate.",
   "max": 4982,
   "uniq": [
    [
     "B",
     "C",
     "M"
    ]
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "B",
     "h": "Item Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Ceaser Salad"
    },
    {
     "k": "text",
     "max": 10,
     "hint": "Shot Name can be upto 10 characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "CeaserSald"
    },
    {
     "k": "list",
     "ref": [
      "pos_menu_groups",
      "L"
     ],
     "hint": "Select POS Menu Group from List",
     "c": "E",
     "h": "Menu Group",
     "req": true,
     "ex": "Salads"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Enter Kitchen Code",
     "c": "F",
     "h": "Kitchen Code",
     "req": true,
     "ex": "MKT"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 100,
     "hint": "Enter NC% or Cost% value",
     "c": "G",
     "h": "Cost%",
     "req": true,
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
     "c": "H",
     "h": "Menu Type",
     "req": true,
     "ex": "Food"
    },
    {
     "k": "int",
     "min": 0,
     "max": 100,
     "hint": "Enter default bill number value",
     "c": "I",
     "h": "Default Bill",
     "req": true,
     "ex": "1"
    },
    {
     "k": "int",
     "min": 0,
     "max": 100,
     "hint": "Enter print order number value",
     "c": "J",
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
     "c": "K",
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
     "c": "L",
     "h": "NC Flag",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Enter Description of the Item. Put '...' for no descripiton.",
     "c": "M",
     "h": "Description",
     "req": false,
     "ex": "Veg"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Unit of Measurement of the Item",
     "c": "N",
     "h": "UOM",
     "req": true,
     "ex": "Portions"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Code should be 3 characters",
     "c": "O",
     "h": "Currency",
     "req": true,
     "ex": "INR"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 9999999.99,
     "hint": "Enter Item Rate",
     "c": "P",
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
   "id": "item_classification",
   "n": 20,
   "sheet": "Item Classification",
   "file": "worksheets/sheet21.xml",
   "note": "Please update your property specific Item Classification Details. No Input required for Item Code, Name & POS Menu Group. Banquet Menu Group, Item Type, Food Classification & Catering Type should be selected from Drop Down List.",
   "max": 4982,
   "uniq": [
    "B"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Please enter unique item code for the outlet",
     "c": "B",
     "h": "Item Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "formula",
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": false,
     "ex": "Ceaser Salad",
     "lk": {
      "src": "B",
      "mod": "banquet_menu_master",
      "key": "B",
      "ret": "C"
     }
    },
    {
     "k": "formula",
     "hint": "Select Menu Group from List",
     "c": "D",
     "h": "POS Menu Group",
     "req": false,
     "ex": "Salads",
     "lk": {
      "src": "B",
      "mod": "banquet_menu_master",
      "key": "B",
      "ret": "E"
     }
    },
    {
     "k": "list",
     "ref": [
      "banquet_menu_groups",
      "M"
     ],
     "hint": "Select Banquet Menu Group from List",
     "c": "E",
     "h": "Banquet Menu Group",
     "req": true,
     "ex": "Salads"
    },
    {
     "k": "list",
     "ref": [
      "item_type",
      "K"
     ],
     "hint": "Select Item Type from List",
     "c": "F",
     "h": "Item Type",
     "req": true,
     "ex": "Continental"
    },
    {
     "k": "list",
     "opts": [
      "Veg",
      "Non-Veg"
     ],
     "hint": "Select Classification from List",
     "c": "G",
     "h": "Food Classification",
     "req": true,
     "ex": "Veg"
    },
    {
     "k": "list",
     "opts": [
      "In-House",
      "Outsourced"
     ],
     "hint": "Select Catering Type from List",
     "c": "H",
     "h": "Catering Type",
     "req": true,
     "ex": "In-House"
    }
   ],
   "init": [],
   "hdr": 17,
   "start": 19
  },
  {
   "id": "service_managers",
   "n": 21,
   "sheet": "Service Managers",
   "file": "worksheets/sheet22.xml",
   "note": "Please update your property specific Service Manager Details. Code should be numeric. Name, Designation & Department can be 30 characters. Email ID & Alternate Email ID can be 200 characters. Mobile Number & Alternate Contact@ can be 30 characters.",
   "max": 32,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Code should be numeric",
     "c": "B",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Tarun Jewaliker"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Designation can be upto 30 characters",
     "c": "D",
     "h": "Designation",
     "req": true,
     "ex": "Banquets Manager"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Department can be upto 30 characters",
     "c": "E",
     "h": "Department",
     "req": true,
     "ex": "F&B Service"
    },
    {
     "k": "text",
     "max": 200,
     "hint": "Enter Email ID",
     "c": "F",
     "h": "Email ID",
     "req": true,
     "ex": "fnb@royhotels.com",
     "emails": true
    },
    {
     "k": "text",
     "max": 200,
     "hint": "EnterAlternate Email ID",
     "c": "G",
     "h": "Alternate Email",
     "req": false,
     "ex": "tarun@gmail.com",
     "emails": true
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Mobile Number",
     "c": "H",
     "h": "Mobile Number",
     "req": true,
     "ex": "+91 98524712689"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Alternate Contact Number",
     "c": "I",
     "h": "Alternate Contact#",
     "req": false,
     "ex": "+91 80 58741236"
    }
   ],
   "init": [],
   "hdr": 14,
   "start": 16
  }
 ],
 "optional": [
  7,
  8,
  9,
  10,
  19,
  20
 ],
 "toc": [],
 "suite": "bqt",
 "meta": {
  "title": "BANQUETS",
  "file": "Banquets",
  "key": "ids_bqt_draft_v1",
  "nice": "Banquets"
 },
 "side": {
  "banquet_block_reasons": "Block Reasons",
  "pos_menu_groups": "POS Menu Groups",
  "reservation_status": "Reservation Status",
  "banquet_menu_groups": "Banquet Menu Groups",
  "function_room_setup_style": "Setup Styles",
  "cancellation_policy": "Cancellation Policy",
  "function_room_1": "Function Room 1",
  "function_room_2": "Function Room 2 (Associated Rooms)",
  "function_room_3": "Function Room 3 (Features)",
  "function_room_4": "Function Room 4 (Seating)",
  "banquet_menu_master": "Banquet Menu Master",
  "item_classification": "Item Classification",
  "function_room_features": "Room Features",
  "associated_room": "Associated Room",
  "equipment_master": "Equipment Master",
  "sub_category": "Sub Category",
  "service_managers": "Service Managers"
 },
 "info": {
  "function_room_2": "Link each Function Room to its Associated Rooms. Both are chosen from your earlier screens.",
  "function_room_3": "Link each Function Room to its Features. Both are chosen from your earlier screens.",
  "function_room_4": "Link each Function Room to the seating styles it supports and the capacity for each.",
  "item_classification": "Item code is chosen from the Banquet Menu Master. Item name and POS menu group fill in by themselves.",
  "reservation_status": "Pick a colour for each status. It is saved as the cell colour in the Colour column."
 }
};
window.BQT_CONFIG = window.IDS_CONFIG;
