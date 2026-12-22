window.IDS_CONFIG={
  "modules": [
    {
      "id": "meal_plans",
      "n": 1,
      "sheet": "Meal Plans",
      "file": "worksheets/sheet2.xml",
      "note": "Please update your property specific Meal Plan details. Code can be 3 characters, Name can be 30 characters and short name should be 10 characters max. Select applicable Sessions.",
      "hdr": 5,
      "start": 6,
      "max": 50,
      "cols": [
        {
          "c": "N",
          "h": "Plan Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "O",
          "h": "Name",
          "k": "text",
          "req": true,
          "hint": "Name can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "P",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        },
        {
          "c": "Q",
          "h": "Breakfast",
          "k": "list",
          "req": true,
          "hint": "Select Yes or No",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "R",
          "h": "Lunch",
          "k": "list",
          "req": true,
          "hint": "Select Yes or No",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "S",
          "h": "Dinner",
          "k": "list",
          "req": true,
          "hint": "Select Yes or No",
          "opts": [
            "Yes",
            "No"
          ]
        }
      ],
      "init": [],
      "uniq": [
        "N"
      ],
      "pre": 0
    },
    {
      "id": "plan_rate_master",
      "n": 2,
      "sheet": "Plan Rate Master",
      "file": "worksheets/sheet3.xml",
      "note": "Please update your Property specific Meal Plan Rates Occupancy wise. Select Plan Code from Drop Down List. Don't copy from Example Table.",
      "hdr": 12,
      "start": 13,
      "max": 43,
      "cols": [
        {
          "c": "E",
          "h": "Plan Code",
          "k": "list",
          "req": true,
          "hint": "Select Plan Code from List",
          "ref": [
            "meal_plans",
            "N"
          ]
        },
        {
          "c": "F",
          "h": "Currency",
          "k": "text",
          "req": true,
          "hint": "Enter Currency Code",
          "min": 3,
          "max": 3
        },
        {
          "c": "G",
          "h": "Single Rate",
          "k": "dec",
          "req": true,
          "hint": "Enter Single Plan Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "H",
          "h": "Double Rate",
          "k": "dec",
          "req": true,
          "hint": "Enter Double Plan Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "I",
          "h": "Triple Rate",
          "k": "dec",
          "req": false,
          "hint": "Enter Triple Plan Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "J",
          "h": "Quadruple Rate",
          "k": "dec",
          "req": false,
          "hint": "Enter Quadruple Plan Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "K",
          "h": "Extra Adult",
          "k": "dec",
          "req": false,
          "hint": "Enter Extra Adult Plan Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "L",
          "h": "Extra Child",
          "k": "dec",
          "req": false,
          "hint": "Enter Extra Child Plan Rate",
          "min": 0,
          "max": 999999999.99
        }
      ],
      "init": [],
      "uniq": [
        "E"
      ],
      "pre": 0
    },
    {
      "id": "room_types",
      "n": 3,
      "sheet": "Room Types",
      "file": "worksheets/sheet4.xml",
      "note": "Please update your Property specific Room Category Details. Code can be 3 characters, name can be 30 characters and short name can be 10 characters max. Don't copy the data from Example Table",
      "hdr": 12,
      "start": 13,
      "max": 50,
      "cols": [
        {
          "c": "D",
          "h": "Room Type Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters max",
          "max": 3
        },
        {
          "c": "E",
          "h": "Display Sequence",
          "k": "int",
          "req": true,
          "hint": "Order in which this room type appears in the system (e.g. 1, 2, 3).",
          "min": 0,
          "max": 9999.0
        },
        {
          "c": "F",
          "h": "Name",
          "k": "text",
          "req": true,
          "hint": "Name can be 30 Characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "G",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        },
        {
          "c": "H",
          "h": "Total Rooms",
          "k": "int",
          "req": true,
          "hint": "Enter Total Rooms ",
          "min": 0,
          "max": 999999.0
        },
        {
          "c": "I",
          "h": "Over Booking %",
          "k": "dec",
          "req": false,
          "hint": "Allowed bookings above physical room count, as a percentage. Leave blank if not used.",
          "min": 0,
          "max": 100,
          "pct": true
        },
        {
          "c": "J",
          "h": "Maximum Pax",
          "k": "int",
          "req": true,
          "hint": "Enter maximum pax value",
          "min": 0,
          "max": 9999.0
        },
        {
          "c": "K",
          "h": "Advance %",
          "k": "dec",
          "req": false,
          "hint": "Enter Advance % Value",
          "min": 0,
          "max": 100,
          "pct": true
        },
        {
          "c": "L",
          "h": "Cancellation %",
          "k": "dec",
          "req": false,
          "hint": "Enter Cancellation % Value",
          "min": 0,
          "max": 100,
          "pct": true
        },
        {
          "c": "M",
          "h": "Retention Charge %",
          "k": "dec",
          "req": false,
          "hint": "Enter Retention % Value",
          "min": 0,
          "max": 100,
          "pct": true
        },
        {
          "c": "N",
          "h": "Group Count",
          "k": "int",
          "req": false,
          "hint": "Enter minimum number of rooms for Groups",
          "min": 0,
          "max": 98.0
        }
      ],
      "init": [],
      "uniq": [
        "D",
        "E"
      ],
      "pre": 0
    },
    {
      "id": "room_rate_master",
      "n": 4,
      "sheet": "Room Rate Master",
      "file": "worksheets/sheet5.xml",
      "note": "Please update property specific Room Rates occupancy wise. Code should be numeric. Select Rate Type, Room Type & Meal Plan from Drop Down List.",
      "hdr": 12,
      "start": 13,
      "max": 5000,
      "cols": [
        {
          "c": "D",
          "h": "Rate Code",
          "k": "int",
          "req": true,
          "hint": "Enter Room Rate Code Value",
          "min": 0,
          "max": 9999.0
        },
        {
          "c": "E",
          "h": "Rate Type",
          "k": "list",
          "req": true,
          "hint": "Select Rate Type from List",
          "opts": [
            "Rack",
            "Contract",
            "Package"
          ]
        },
        {
          "c": "F",
          "h": "Description",
          "k": "text",
          "req": false,
          "hint": "Enter Rate Code Description",
          "min": 3,
          "max": 30
        },
        {
          "c": "G",
          "h": "Applicable From",
          "k": "date",
          "req": true,
          "hint": "Enter Applicable From Date DD/MM/YYYY format",
          "min": 45658.0
        },
        {
          "c": "H",
          "h": "Applicable To",
          "k": "date",
          "req": true,
          "hint": "Enter Applicable To Date DD/MM/YYYY format",
          "min": 45658.0
        },
        {
          "c": "I",
          "h": "Currency Code",
          "k": "text",
          "req": true,
          "hint": "Enter Currency Code",
          "min": 3,
          "max": 3
        },
        {
          "c": "J",
          "h": "Room Type",
          "k": "list",
          "req": true,
          "hint": "Select Room Type from List",
          "ref": [
            "room_types",
            "D"
          ]
        },
        {
          "c": "K",
          "h": "Meal Plan",
          "k": "list",
          "req": true,
          "hint": "Select Plan Code from List",
          "ref": [
            "meal_plans",
            "N"
          ]
        },
        {
          "c": "L",
          "h": "Single Rate",
          "k": "dec",
          "req": true,
          "hint": "Enter Single Room Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "M",
          "h": "Dbl Rate",
          "k": "dec",
          "req": true,
          "hint": "Enter Double Room Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "N",
          "h": "Triple Rate",
          "k": "dec",
          "req": false,
          "hint": "Enter Triple Room Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "O",
          "h": "Quad Rate",
          "k": "dec",
          "req": false,
          "hint": "Enter Quadruple Room Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "P",
          "h": "Extra Adult",
          "k": "dec",
          "req": false,
          "hint": "Enter Extra Bed Adult Rate",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "Q",
          "h": "Extra Child",
          "k": "dec",
          "req": false,
          "hint": "Enter Extra Bed Child Rate",
          "min": 0,
          "max": 999999999.99
        }
      ],
      "init": [],
      "uniq": [],
      "pre": 0
    },
    {
      "id": "room_master",
      "n": 5,
      "sheet": "Room Master",
      "file": "worksheets/sheet6.xml",
      "note": "Please update property specific Room Numbers. Room Type & Floor should be selected from List. Block can 3 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 1500,
      "cols": [
        {
          "c": "P",
          "h": "Room#",
          "k": "text",
          "req": true,
          "hint": "Enter Room#",
          "max": 6
        },
        {
          "c": "Q",
          "h": "Room Type",
          "k": "list",
          "req": true,
          "hint": "Select Room Type from List",
          "ref": [
            "room_types",
            "D"
          ]
        },
        {
          "c": "R",
          "h": "Block",
          "k": "text",
          "req": false,
          "hint": "Enter Block Details",
          "max": 3
        },
        {
          "c": "S",
          "h": "Floor",
          "k": "list",
          "req": true,
          "hint": "Select Floor from List",
          "opts": [
            "Basement 01",
            "Basement 02",
            "Basement 03",
            "Ground Floor",
            "1st Floor",
            "2nd Floor",
            "3rd Floor",
            "4th Floor",
            "5th Floor",
            "6th Floor",
            "7th Floor",
            "8th Floor",
            "9th Floor",
            "10th Floor",
            "11th Floor",
            "12th Floor",
            "13th Floor",
            "14th Floor",
            "15th Floor",
            "16th Floor",
            "17th Floor",
            "18th Floor",
            "19th Floor",
            "20th Floor",
            "21st Floor",
            "22nd Floor",
            "23rd Floor",
            "24th Floor",
            "25th Floor",
            "26th Floor",
            "27th Floor",
            "28th Floor",
            "29th Floor",
            "30th Floor",
            "31st Floor",
            "32nd Floor",
            "33rd Floor",
            "34th Floor",
            "35th Floor",
            "36th Floor"
          ]
        },
        {
          "c": "T",
          "h": "Max Pax",
          "k": "int",
          "req": true,
          "hint": "Enter Max Pax",
          "min": 0,
          "max": 9999.0
        }
      ],
      "init": [],
      "uniq": [
        "P"
      ],
      "pre": 0
    },
    {
      "id": "connecting_opposite_rooms",
      "n": 6,
      "sheet": "Connecting-Opposite Rooms",
      "file": "worksheets/sheet7.xml",
      "note": "Link two rooms as Connecting (adjoining/connected) or Opposite (across the corridor). Select the relationship type, then choose both room numbers from Room Master. Enter each relationship once.",
      "hdr": 4,
      "start": 5,
      "max": 1500,
      "cols": [
        {
          "c": "N",
          "h": "Relationship Type",
          "k": "list",
          "req": true,
          "hint": "Select either Connecting or Opposite Rooms",
          "opts": [
            "Connecting Rooms",
            "Opposite Rooms"
          ]
        },
        {
          "c": "O",
          "h": "From Room",
          "k": "list",
          "req": true,
          "hint": "Enter Room Number or Select from List",
          "ref": [
            "room_master",
            "P"
          ]
        },
        {
          "c": "P",
          "h": "Room Type",
          "k": "formula",
          "req": false
        },
        {
          "c": "Q",
          "h": "To Room",
          "k": "list",
          "req": true,
          "hint": "Enter Room Number or Select from List",
          "ref": [
            "room_master",
            "P"
          ]
        },
        {
          "c": "R",
          "h": "Room Type",
          "k": "formula",
          "req": false
        }
      ],
      "init": [],
      "uniq": [],
      "pre": 0
    },
    {
      "id": "room_features",
      "n": 7,
      "sheet": "Room Features",
      "file": "worksheets/sheet8.xml",
      "note": "Please update your property specific Room Feature Details. These can be tagged to individual rooms. Code can be Alpha Numeric and accepts 3 characters max. Description can be 30 characters max and Short name should be 10 characters max",
      "hdr": 4,
      "start": 5,
      "max": 10,
      "cols": [
        {
          "c": "M",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description Can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "N",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "O",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        }
      ],
      "init": [],
      "uniq": [
        "M",
        "N"
      ],
      "pre": 0
    },
    {
      "id": "room_wise_features",
      "n": 8,
      "sheet": "Room Wise Features",
      "file": "worksheets/sheet9.xml",
      "note": "Please update property specific Room Feature details. Select Yes if the Feature is applicable. If feature is not applicable, leave it blank.",
      "hdr": 14,
      "start": 15,
      "max": 1498,
      "cols": [
        {
          "c": "C",
          "h": "Room No",
          "k": "formula",
          "req": false
        },
        {
          "c": "D",
          "h": "Room Type",
          "k": "formula",
          "req": false
        },
        {
          "c": "E",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "F",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "G",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "H",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "I",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "J",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "K",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "L",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "M",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        },
        {
          "c": "N",
          "h": null,
          "k": "check",
          "req": false,
          "hint": "Select Yes if Feature is applicable for this room",
          "opts": [
            "Yes"
          ]
        }
      ],
      "init": [],
      "uniq": [],
      "pre": 62,
      "link": {
        "to": "room_master",
        "show": [
          "P",
          "Q"
        ],
        "map": {
          "C": "P",
          "D": "Q"
        }
      }
    },
    {
      "id": "company_types",
      "n": 9,
      "sheet": "Company Types",
      "file": "worksheets/sheet10.xml",
      "note": "Please update your property specific Company Category Details. Code should be 3 characters & Description can 30 characters max. Type should be selected from List.",
      "hdr": 4,
      "start": 5,
      "max": 15,
      "cols": [
        {
          "c": "M",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Type should be 3 characters",
          "min": 3,
          "max": 3
        },
        {
          "c": "N",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "O",
          "h": "Type",
          "k": "list",
          "req": true,
          "hint": "Select Type from List",
          "opts": [
            "Receivable",
            "Payable"
          ]
        }
      ],
      "init": [],
      "uniq": [
        "M",
        "N"
      ],
      "pre": 0
    },
    {
      "id": "business_sources",
      "n": 10,
      "sheet": "Business Sources",
      "file": "worksheets/sheet11.xml",
      "note": "Please update your property specific Business Sources Details. Code can be 3 characters, Name can be 30 characters and short name can be 10 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 93,
      "cols": [
        {
          "c": "M",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "N",
          "h": "Name",
          "k": "text",
          "req": true,
          "hint": "Name can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "O",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        }
      ],
      "init": [],
      "uniq": [
        "M",
        "N"
      ],
      "pre": 0
    },
    {
      "id": "market_segments",
      "n": 11,
      "sheet": "Market Segments",
      "file": "worksheets/sheet13.xml",
      "note": "Please update your property specific Market Segment Details. Code can be 3 characters, Name can be 30 characters and short name can be 10 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 100,
      "cols": [
        {
          "c": "M",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "N",
          "h": "Name",
          "k": "text",
          "req": true,
          "hint": "Name can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "O",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        }
      ],
      "init": [],
      "uniq": [
        "M",
        "N"
      ],
      "pre": 0
    },
    {
      "id": "guest_status",
      "n": 12,
      "sheet": "Guest Status",
      "file": "worksheets/sheet16.xml",
      "note": "Please update your property specific Guest Status Details. Code can be 3 characters and Description can be 30 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 1000,
      "cols": [
        {
          "c": "L",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "M",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Name can be 30 characters",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        "L"
      ],
      "pre": 0
    },
    {
      "id": "reservation_mode",
      "n": 13,
      "sheet": "Reservation Mode",
      "file": "worksheets/sheet17.xml",
      "note": "Please update your property specific Reservation Mode Details. Code should be 3 characters, Name can be 30 characters and short name can be 10 characters max. Applicable Module should be selected from the drop down list.",
      "hdr": 4,
      "start": 5,
      "max": 54,
      "cols": [
        {
          "c": "M",
          "h": "Mode Code",
          "k": "text",
          "req": true,
          "hint": "Code should be 3 characters",
          "min": 3,
          "max": 3
        },
        {
          "c": "N",
          "h": "Name",
          "k": "text",
          "req": true,
          "hint": "Name can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "O",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        },
        {
          "c": "P",
          "h": "Module",
          "k": "list",
          "req": true,
          "hint": "Select Module from List",
          "opts": [
            "All",
            "Banquets",
            "Front Office",
            "Point of Sale"
          ]
        }
      ],
      "init": [],
      "uniq": [
        "M",
        "N"
      ],
      "pre": 0
    },
    {
      "id": "flight_master",
      "n": 14,
      "sheet": "Flight Master",
      "file": "worksheets/sheet18.xml",
      "note": "Enter each flight route. For Arrival, From / To is the origin; for Departure, it is the destination. Select the flight status and enter the scheduled time.",
      "hdr": 4,
      "start": 5,
      "max": 100,
      "cols": [
        {
          "c": "N",
          "h": "Flight Number",
          "k": "text",
          "req": true,
          "hint": "Flight Number can be max 20 characters",
          "min": 3,
          "max": 20
        },
        {
          "c": "O",
          "h": "Status",
          "k": "list",
          "req": true,
          "hint": "Select Status from List",
          "opts": [
            "Arrival",
            "Departure"
          ]
        },
        {
          "c": "P",
          "h": "Time",
          "k": "time",
          "req": true,
          "hint": "Enter Time",
          "min": 0.0,
          "max": 99.99
        },
        {
          "c": "Q",
          "h": "Route (From / To)",
          "k": "text",
          "req": true,
          "hint": "From / To can be 30 characters max",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        [
          "N",
          "O"
        ]
      ],
      "pre": 0
    },
    {
      "id": "revenue_codes",
      "n": 15,
      "sheet": "Revenue Codes",
      "file": "worksheets/sheet19.xml",
      "note": "Please update your property-specific Revenue Code details. Code can be 3 characters, Description can be 30 characters and short name can be 10 characters max. Use your hotel’s own SAC number from your GST registration; ask your Accounts team if needed.",
      "hdr": 4,
      "start": 5,
      "max": 100,
      "cols": [
        {
          "c": "M",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "N",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "O",
          "h": "Short Name",
          "k": "text",
          "req": true,
          "hint": "Short Name can be 10 characters",
          "min": 3,
          "max": 10
        },
        {
          "c": "P",
          "h": "Tax Details",
          "k": "text",
          "req": true,
          "hint": "Enter applicable Tax Details",
          "max": 30
        },
        {
          "c": "Q",
          "h": "SAC Number",
          "k": "int",
          "req": true,
          "hint": "Use your hotel’s own SAC number from your GST registration. Ask your Accounts team.",
          "min": 990001.0,
          "max": 999999.0
        }
      ],
      "init": [
        [
          "TRV",
          "Travel Desk",
          "TravelDesk",
          "GST @ 5%",
          ""
        ],
        [
          "BSC",
          "Business Center",
          "BusinessCt",
          "GST @ 18%",
          ""
        ],
        [
          "LAU",
          "Laundry",
          "Laundry",
          "GST @ 18%",
          ""
        ],
        [
          "MSC",
          "Miscellaneous Charges",
          "MiscChargs",
          "GST @ 18%",
          ""
        ],
        [
          "DMR",
          "Damage Recovery",
          "DamageChag",
          "GST @ 18%",
          ""
        ],
        [
          "EAR",
          "Early Check-in Charges",
          "EarlyCheck",
          "GST @ 5%",
          ""
        ],
        [
          "LCO",
          "Late Check Out Charges",
          "LateCheckO",
          "GST @ 5%",
          ""
        ],
        [
          "EXT",
          "Extra Person Charges",
          "Ext Person",
          "GST @ 5%",
          ""
        ],
        [
          "EBF",
          "Extra Breakfast",
          "Ext BF",
          "GST @ 5%",
          ""
        ],
        [
          "KBF",
          "Kids Breakfast",
          "Kid BF",
          "GST @ 5%",
          ""
        ],
        [
          "POT",
          "Paid Out",
          "Paid Out",
          "GST @ 5%",
          ""
        ],
        [
          "MBR",
          "Minibar",
          "Minibar",
          "GST @ 5%",
          ""
        ],
        [
          "RCS",
          "Retention Charges",
          "Reten Chrg",
          "GST @ 5%",
          ""
        ]
      ],
      "uniq": [
        "M"
      ],
      "pre": 13
    },
    {
      "id": "billing_instructions",
      "n": 16,
      "sheet": "Billing Instructions",
      "file": "worksheets/sheet20.xml",
      "note": "Please update your property specific Billing Instruction Details. Code should be numeric. Description can be 60 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 1500,
      "cols": [
        {
          "c": "J",
          "h": "Code",
          "k": "int",
          "req": true,
          "hint": "Code should be numeric",
          "min": 0,
          "max": 999.0
        },
        {
          "c": "K",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 60 characters",
          "min": 3,
          "max": 60
        }
      ],
      "init": [],
      "uniq": [
        "J"
      ],
      "pre": 0
    },
    {
      "id": "outlet_settlements",
      "n": 17,
      "sheet": "Outlet Settlements",
      "file": "worksheets/sheet21.xml",
      "note": "Please update your property specific Settlement details. Module / Outlet name can be 30 characters max. If one settlement mode is applicable, select Yes against that Mode. Else select No.",
      "hdr": 14,
      "start": 15,
      "max": 50,
      "cols": [
        {
          "c": "C",
          "h": "Module / Outlet",
          "k": "text",
          "req": true,
          "hint": "Enter Module / Outlet Name",
          "min": 3,
          "max": 30
        },
        {
          "c": "D",
          "h": "Cash",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "E",
          "h": "UPI",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "F",
          "h": "Credit Card",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "G",
          "h": "Company",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "H",
          "h": "Staff",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "I",
          "h": "Room Guest",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "J",
          "h": "Foreign Exchange",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "K",
          "h": "Cheque",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "L",
          "h": "Bill On Hold",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "M",
          "h": "Void",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "N",
          "h": "Coupons",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "O",
          "h": "Complimentary",
          "k": "list",
          "req": true,
          "hint": "Select Yes if Settlement Mode is applicable",
          "opts": [
            "Yes",
            "No"
          ]
        }
      ],
      "init": [],
      "uniq": [],
      "pre": 0
    },
    {
      "id": "pay_modes",
      "n": 18,
      "sheet": "Pay Modes",
      "file": "worksheets/sheet23.xml",
      "note": "Please update your property specific Pay Mode Details. Code can be 3 characters and Description can be 30 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 1000,
      "cols": [
        {
          "c": "L",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "M",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 30 characters",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        "L"
      ],
      "pre": 0
    },
    {
      "id": "paid_out_reasons",
      "n": 19,
      "sheet": "Paid Out Reasons",
      "file": "worksheets/sheet24.xml",
      "note": "Please update your property specific Paid Out Reasons. Code can be 3 characters and Description can be 30 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 1000,
      "cols": [
        {
          "c": "L",
          "h": "Code",
          "k": "text",
          "req": true,
          "hint": "Code can be 3 characters",
          "max": 3
        },
        {
          "c": "M",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 30 characters",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        "L"
      ],
      "pre": 0
    },
    {
      "id": "block_reasons",
      "n": 20,
      "sheet": "Block Reasons",
      "file": "worksheets/sheet25.xml",
      "note": "Please update your property specific Block Reasons. Code should be numeric and Description can be 30 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 1000,
      "cols": [
        {
          "c": "L",
          "h": "Code",
          "k": "int",
          "req": true,
          "hint": "Code should be numeric",
          "min": 0,
          "max": 99.0
        },
        {
          "c": "M",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 30 characters",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        "L"
      ],
      "pre": 0
    },
    {
      "id": "vehicle_definition",
      "n": 21,
      "sheet": "Vehicle Definition",
      "file": "worksheets/sheet26.xml",
      "note": "Please update Vehicle models available at your property for Guest Transport. Code should be numeric. Make & Model of the vehicles can 20 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 50,
      "cols": [
        {
          "c": "M",
          "h": "Sl. No",
          "k": "int",
          "req": true,
          "hint": "Code should be numeric",
          "min": 0,
          "max": 999.0
        },
        {
          "c": "N",
          "h": "Make of the Vehicle",
          "k": "text",
          "req": true,
          "hint": "Enter Make of the Vehicle",
          "min": 2,
          "max": 20
        },
        {
          "c": "O",
          "h": "Model of the Vehicle",
          "k": "text",
          "req": true,
          "hint": "Enter Model of the Vehicle",
          "min": 2,
          "max": 20
        }
      ],
      "init": [],
      "uniq": [
        "M"
      ],
      "pre": 0
    },
    {
      "id": "guest_trace",
      "n": 22,
      "sheet": "Guest Trace",
      "file": "worksheets/sheet27.xml",
      "note": "Please update your property specific Guest Trace details Department Wise. Code should be numeric. Trace Name can be 50 characters max and Department name can be 30 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 100,
      "cols": [
        {
          "c": "K",
          "h": "Code",
          "k": "int",
          "req": true,
          "hint": "Code should be numeric",
          "min": 0,
          "max": 999.0
        },
        {
          "c": "L",
          "h": "Trace Name",
          "k": "text",
          "req": true,
          "hint": "Enter Guest Trace Name",
          "min": 3,
          "max": 50
        },
        {
          "c": "M",
          "h": "Department Name",
          "k": "text",
          "req": true,
          "hint": "Enter Department Name responsible for Guest Trace",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        "K"
      ],
      "pre": 0
    },
    {
      "id": "guest_preferences",
      "n": 23,
      "sheet": "Guest Preferences",
      "file": "worksheets/sheet28.xml",
      "note": "Please update your property specific Guest Preference Details. Code should be numeric. Preference should be selected from List and Description can be 30 characters max.",
      "hdr": 4,
      "start": 5,
      "max": 100,
      "cols": [
        {
          "c": "L",
          "h": "Preference",
          "k": "list",
          "req": true,
          "hint": "Select Preference from List",
          "opts": [
            "Hobbies",
            "Sports",
            "Cuisines",
            "Alcoholic Drinks",
            "Non Alcoholic Drinks",
            "Resturants",
            "Holiday Destinations",
            "Magazines",
            "Newspapers",
            "Spa",
            "Color",
            "Others"
          ]
        },
        {
          "c": "M",
          "h": "Sl. No",
          "k": "int",
          "req": true,
          "hint": "Code should be numeric",
          "min": 0,
          "max": 999.0
        },
        {
          "c": "N",
          "h": "Description",
          "k": "text",
          "req": true,
          "hint": "Description can be 30 characters",
          "min": 3,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        [
          "L",
          "M"
        ]
      ],
      "pre": 0
    },
    {
      "id": "company_profile",
      "n": 24,
      "sheet": "Company Profile",
      "file": "worksheets/sheet29.xml",
      "note": "Please enter property Specific Company Profile Details in Input Table Area. Classification & Credit Allowed should be selected from List.",
      "hdr": 11,
      "start": 12,
      "max": 5000,
      "cols": [
        {
          "c": "B",
          "h": "Title",
          "k": "text",
          "req": false,
          "hint": "TItle can be upto 10 characters",
          "max": 10
        },
        {
          "c": "C",
          "h": "Name",
          "k": "text",
          "req": true,
          "hint": "Company Name can be upto 60 characters",
          "min": 3,
          "max": 60
        },
        {
          "c": "D",
          "h": "Company Type",
          "k": "list",
          "req": true,
          "hint": "Select classification from list",
          "opts": [
            "Companies",
            "Credit Card",
            "Travel Agent",
            "Staff",
            "Government",
            "Airlines",
            "Others",
            "Tour Operators",
            "Individuals",
            "Membership"
          ]
        },
        {
          "c": "E",
          "h": "GST Number",
          "k": "text",
          "req": false,
          "hint": "Enter GST Number / VAT Number",
          "max": 30
        },
        {
          "c": "F",
          "h": "Address",
          "k": "text",
          "req": false,
          "hint": "Enter Address of the Company",
          "min": 3,
          "max": 200
        },
        {
          "c": "G",
          "h": "City",
          "k": "text",
          "req": false,
          "hint": "Enter City Name",
          "max": 50
        },
        {
          "c": "H",
          "h": "State",
          "k": "text",
          "req": false,
          "hint": "Enter State Name",
          "max": 50
        },
        {
          "c": "I",
          "h": "Country",
          "k": "text",
          "req": false,
          "hint": "Enter Country Name",
          "max": 50
        },
        {
          "c": "J",
          "h": "Zip",
          "k": "text",
          "req": false,
          "hint": "Enter Zip Code or Pin Code",
          "max": 30
        },
        {
          "c": "K",
          "h": "Phone#",
          "k": "text",
          "req": false,
          "hint": "Enter Company Phone Number",
          "max": 30
        },
        {
          "c": "L",
          "h": "Mobile#",
          "k": "text",
          "req": false,
          "hint": "Enter Mobile Number",
          "max": 30
        },
        {
          "c": "M",
          "h": "Fax#",
          "k": "text",
          "req": false,
          "hint": "Enter Company Fax Number",
          "max": 30
        },
        {
          "c": "N",
          "h": "Email",
          "k": "text",
          "req": false,
          "hint": "Enter Company Email ID",
          "max": 200,
          "email": true
        },
        {
          "c": "O",
          "h": "Web",
          "k": "text",
          "req": false,
          "hint": "Enter Company Web Address",
          "max": 30
        },
        {
          "c": "P",
          "h": "Contact Title",
          "k": "text",
          "req": false,
          "hint": "TItle can be upto 10 characters",
          "max": 10
        },
        {
          "c": "Q",
          "h": "Contact Name",
          "k": "text",
          "req": false,
          "hint": "Contact Name can be upto 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "R",
          "h": "Contact Designation",
          "k": "text",
          "req": false,
          "hint": "Designation can be upto 30 characters",
          "min": 3,
          "max": 30
        },
        {
          "c": "S",
          "h": "Contact Email ID",
          "k": "text",
          "req": false,
          "hint": "Enter Contact Email ID",
          "max": 200,
          "email": true
        },
        {
          "c": "T",
          "h": "Contact Mobile#",
          "k": "text",
          "req": false,
          "hint": "Enter Contact Mobile Number",
          "max": 30
        },
        {
          "c": "U",
          "h": "Credit Allowed",
          "k": "list",
          "req": true,
          "hint": "Select Yes or No",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "V",
          "h": "Credit Days",
          "k": "int",
          "req": false,
          "hint": "Enter Credit Days Value",
          "min": 0,
          "max": 365.0
        },
        {
          "c": "W",
          "h": "Credit Limit",
          "k": "dec",
          "req": false,
          "hint": "Enter Credit Limit Value",
          "min": 0,
          "max": 999999999.99
        },
        {
          "c": "X",
          "h": "Currency",
          "k": "text",
          "req": false,
          "hint": "Enter Invoice Currency",
          "max": 60
        }
      ],
      "init": [],
      "uniq": [
        "C"
      ],
      "pre": 0
    },
    {
      "id": "reservations_1",
      "n": 25,
      "sheet": "Reservations 1",
      "file": "worksheets/sheet30.xml",
      "note": "Please enter Reservation Details in Input Table.",
      "hdr": 11,
      "start": 12,
      "max": 10000,
      "cols": [
        {
          "c": "B",
          "h": "Reservation Number",
          "k": "int",
          "req": true,
          "hint": "Reservation# can be 6 digits max",
          "min": 1.0,
          "max": 999999.0
        },
        {
          "c": "C",
          "h": "Reference#",
          "k": "text",
          "req": false,
          "hint": "Reference# can be 30 characters",
          "max": 30
        },
        {
          "c": "D",
          "h": "Room Type",
          "k": "list",
          "req": true,
          "hint": "Select Room Type code  from list",
          "ref": [
            "room_types",
            "D"
          ]
        },
        {
          "c": "E",
          "h": "Room Type Name",
          "k": "formula",
          "req": false
        },
        {
          "c": "F",
          "h": "Reservation Date",
          "k": "date",
          "req": false,
          "hint": "Enter Reservation Date",
          "min": 43101.0
        },
        {
          "c": "G",
          "h": "Arrival Date",
          "k": "date",
          "req": true,
          "hint": "Enter Arrival Date",
          "min": 43101.0
        },
        {
          "c": "H",
          "h": "Arrival Time",
          "k": "time",
          "req": false,
          "hint": "Enter Arrival Time",
          "min": 0.0,
          "max": 99.99
        },
        {
          "c": "I",
          "h": "Departure Date",
          "k": "date",
          "req": true,
          "hint": "Enter Departure Date",
          "min": 43101.0
        },
        {
          "c": "J",
          "h": "Departure Time",
          "k": "time",
          "req": false,
          "hint": "Enter Departure Time",
          "min": 0.0,
          "max": 99.99
        },
        {
          "c": "K",
          "h": "Reservation Status",
          "k": "list",
          "req": true,
          "hint": "Select Reservation Status",
          "opts": [
            "Confirmed",
            "Waitlist",
            "Provisional"
          ]
        },
        {
          "c": "L",
          "h": "Single Rooms Booked",
          "k": "int",
          "req": false,
          "hint": "Enter No of Sgl Rooms Booked",
          "min": 0.0,
          "max": 9999.0
        },
        {
          "c": "M",
          "h": "Double Rooms Booked",
          "k": "int",
          "req": false,
          "hint": "Enter No of Dbl Rooms Booked",
          "min": 0.0,
          "max": 9999.0
        },
        {
          "c": "N",
          "h": "Triple Rooms Booked",
          "k": "int",
          "req": false,
          "hint": "Enter No of Tpl Rooms Booked",
          "min": 0.0,
          "max": 9999.0
        },
        {
          "c": "O",
          "h": "Quadruple Rooms Booked",
          "k": "int",
          "req": false,
          "hint": "Enter No of Qdpl Rooms Booked",
          "min": 0.0,
          "max": 9999.0
        },
        {
          "c": "P",
          "h": "Main Pax",
          "k": "int",
          "req": true,
          "hint": "Enter No of Main Pax",
          "min": 1,
          "max": 999.0
        },
        {
          "c": "Q",
          "h": "Extra Pax",
          "k": "int",
          "req": false,
          "hint": "Enter No of Extra Pax",
          "min": 0,
          "max": 999.0
        },
        {
          "c": "R",
          "h": "Contact Name",
          "k": "text",
          "req": false,
          "hint": "Contact Name can be upto 40 characters",
          "max": 40
        },
        {
          "c": "S",
          "h": "Contact #",
          "k": "text",
          "req": false,
          "hint": "Contact# can be upto 30 characters",
          "max": 30
        },
        {
          "c": "T",
          "h": "Contact Email ID",
          "k": "text",
          "req": false,
          "hint": "Enter Contact Email ID",
          "max": 200,
          "email": true
        },
        {
          "c": "U",
          "h": "Tax Inclusive / Exclusive",
          "k": "list",
          "req": true,
          "hint": "Select Inclusive / Exclusive",
          "opts": [
            "Inclusive",
            "Exclusive"
          ]
        },
        {
          "c": "V",
          "h": "Rate Type",
          "k": "list",
          "req": true,
          "hint": "Select Rate Type from List",
          "opts": [
            "Rack",
            "Discount",
            "Contract",
            "Package"
          ]
        },
        {
          "c": "W",
          "h": "Discount %",
          "k": "dec",
          "req": false,
          "hint": "Enter Discount % Value",
          "min": 0.0,
          "max": 99.99
        },
        {
          "c": "X",
          "h": "Currency Code",
          "k": "text",
          "req": true,
          "hint": "Enter Currency Code",
          "min": 3,
          "max": 3
        },
        {
          "c": "Y",
          "h": "Room Rate",
          "k": "dec",
          "req": true,
          "hint": "Enter Room Rate",
          "min": 0.0,
          "max": 99999.99
        },
        {
          "c": "Z",
          "h": "Plan Rate",
          "k": "dec",
          "req": false,
          "hint": "Enter Plan Rate",
          "min": 0.0,
          "max": 99999.99
        },
        {
          "c": "AA",
          "h": "Extra Bed Rate",
          "k": "dec",
          "req": false,
          "hint": "Enter Extra Bed Rate",
          "min": 0.0,
          "max": 99999.99
        },
        {
          "c": "AB",
          "h": "Advance Amount",
          "k": "dec",
          "req": false,
          "hint": "Enter Advance Amount",
          "min": 0.0,
          "max": 99999.99
        }
      ],
      "init": [],
      "uniq": [
        "B"
      ],
      "pre": 0
    },
    {
      "id": "reservations_2",
      "n": 26,
      "sheet": "Reservations 2",
      "file": "worksheets/sheet31.xml",
      "note": "Please enter Reservation Details in Input Table.",
      "hdr": 11,
      "start": 12,
      "max": 10000,
      "cols": [
        {
          "c": "B",
          "h": "Rsvn#",
          "k": "formula",
          "req": false
        },
        {
          "c": "C",
          "h": "Reference#",
          "k": "formula",
          "req": false
        },
        {
          "c": "D",
          "h": "Guest Title",
          "k": "text",
          "req": false,
          "hint": "Enter Guest Title",
          "max": 10
        },
        {
          "c": "E",
          "h": "Last Name",
          "k": "text",
          "req": true,
          "hint": "Enter Guest Last Name",
          "max": 25
        },
        {
          "c": "F",
          "h": "Middle Name",
          "k": "text",
          "req": false,
          "hint": "Enter Guest Middle Name",
          "max": 25
        },
        {
          "c": "G",
          "h": "First Name",
          "k": "text",
          "req": false,
          "hint": "Enter Guest First Name",
          "max": 25
        },
        {
          "c": "H",
          "h": "Company Name",
          "k": "text",
          "req": false,
          "hint": "Enter Company Name",
          "min": 3,
          "max": 60
        },
        {
          "c": "I",
          "h": "Nationality",
          "k": "combo",
          "req": false,
          "hint": "Select Guest Nationality from List",
          "sug": [
            "Afghanistan",
            "Algeria",
            "American Samoa",
            "Belgium",
            "Bangladesh",
            "Bulgaria",
            "Bahrain",
            "Bahamas",
            "Switzerland",
            "Chile",
            "China",
            "India",
            "United States"
          ]
        },
        {
          "c": "J",
          "h": "Plan Code",
          "k": "combo",
          "req": true,
          "hint": "Enter Plan Code",
          "max": 3,
          "ref": [
            "meal_plans",
            "N"
          ]
        },
        {
          "c": "K",
          "h": "Billing Instructions",
          "k": "list",
          "req": true,
          "hint": "Select Billing Instructions from List",
          "ref": [
            "billing_instructions",
            "K"
          ]
        },
        {
          "c": "L",
          "h": "Pay Mode",
          "k": "combo",
          "req": true,
          "hint": "Enter Pay Mode",
          "min": 1,
          "max": 3,
          "ref": [
            "pay_modes",
            "L"
          ]
        },
        {
          "c": "M",
          "h": "Market Segment Name",
          "k": "combo",
          "req": true,
          "hint": "Name can be 30 characters",
          "min": 3,
          "max": 30,
          "ref": [
            "market_segments",
            "N"
          ]
        },
        {
          "c": "N",
          "h": "Business Source Name",
          "k": "combo",
          "req": true,
          "hint": "Business Source can be 30 characters",
          "min": 3,
          "max": 30,
          "ref": [
            "business_sources",
            "N"
          ]
        },
        {
          "c": "O",
          "h": "Reservation Mode",
          "k": "combo",
          "req": true,
          "hint": "Select Reservation Mode from List",
          "ref": [
            "reservation_mode",
            "N"
          ]
        },
        {
          "c": "P",
          "h": "Guest Classification",
          "k": "list",
          "req": true,
          "hint": "Select Guest Classification from List",
          "opts": [
            "Regular",
            "House Guest",
            "Complimentary",
            "Diplomats",
            "Time Share"
          ]
        }
      ],
      "init": [],
      "uniq": [],
      "pre": 0,
      "link": {
        "to": "reservations_1",
        "show": [
          "B",
          "C"
        ],
        "map": {
          "B": "B",
          "C": "C"
        }
      }
    },
    {
      "id": "guest_history_1",
      "n": 27,
      "sheet": "Guest History 1",
      "file": "worksheets/sheet32.xml",
      "note": "Please enter Guest History 1 Details in Input Table.",
      "hdr": 12,
      "start": 13,
      "max": 10000,
      "cols": [
        {
          "c": "B",
          "h": "Code",
          "k": "int",
          "req": true,
          "hint": "Code can be 6 digits max",
          "min": 1.0,
          "max": 999999.0
        },
        {
          "c": "C",
          "h": "Title",
          "k": "text",
          "req": true,
          "hint": "Title can be 10 characters",
          "max": 10
        },
        {
          "c": "D",
          "h": "Last Name",
          "k": "text",
          "req": true,
          "hint": "Last Name can be 25 characters",
          "max": 25
        },
        {
          "c": "E",
          "h": "Middle Name",
          "k": "text",
          "req": false,
          "hint": "Middle Name can be 25 characters",
          "max": 25
        },
        {
          "c": "F",
          "h": "First Name",
          "k": "text",
          "req": true,
          "hint": "First Name can be 25 characters",
          "max": 25
        },
        {
          "c": "G",
          "h": "Address",
          "k": "text",
          "req": false,
          "hint": "Guest Residence Address",
          "min": 1,
          "max": 200
        },
        {
          "c": "H",
          "h": "City",
          "k": "text",
          "req": false,
          "hint": "Guest City",
          "min": 1,
          "max": 30
        },
        {
          "c": "I",
          "h": "State",
          "k": "text",
          "req": false,
          "hint": "Guest State",
          "min": 1,
          "max": 30
        },
        {
          "c": "J",
          "h": "Country",
          "k": "text",
          "req": false,
          "hint": "Guest Country",
          "min": 1,
          "max": 30
        },
        {
          "c": "K",
          "h": "Zipcode",
          "k": "text",
          "req": false,
          "hint": "Guest Pincode / Zipcode",
          "min": 1,
          "max": 30
        },
        {
          "c": "L",
          "h": "Telephone",
          "k": "text",
          "req": false,
          "hint": "Guest Telephone",
          "min": 1,
          "max": 30
        },
        {
          "c": "M",
          "h": "Mobile No",
          "k": "text",
          "req": false,
          "hint": "Guest Mobile#",
          "min": 1,
          "max": 30
        },
        {
          "c": "N",
          "h": "Designation",
          "k": "text",
          "req": false,
          "hint": "Guest Designation",
          "min": 1,
          "max": 30
        },
        {
          "c": "O",
          "h": "Nationality",
          "k": "combo",
          "req": true,
          "hint": "Nationality Code can be 3 characters",
          "min": 1,
          "max": 3,
          "sug": [
            "AFG",
            "ALG",
            "ASM",
            "BEL",
            "BGD",
            "BGR",
            "BHR",
            "BHS",
            "CHE",
            "CHL",
            "CHN",
            "IND",
            "USA"
          ]
        },
        {
          "c": "P",
          "h": "Guest Classification",
          "k": "list",
          "req": true,
          "hint": "Guest Classification should be selected from List",
          "opts": [
            "Regular",
            "House Guest",
            "Complimentary",
            "Diplomat",
            "Time Share"
          ]
        },
        {
          "c": "Q",
          "h": "Gender",
          "k": "list",
          "req": true,
          "hint": "Gender should be selected from List",
          "opts": [
            "Male",
            "Female"
          ]
        },
        {
          "c": "R",
          "h": "Special Instructions",
          "k": "text",
          "req": false,
          "hint": "Special Instructions",
          "min": 1,
          "max": 200
        },
        {
          "c": "S",
          "h": "Room Nights",
          "k": "dec",
          "req": false,
          "hint": "Room Nights",
          "min": 1.0,
          "max": 99999.0
        },
        {
          "c": "T",
          "h": "GST Number",
          "k": "text",
          "req": false,
          "hint": "GST#",
          "min": 15,
          "max": 15
        },
        {
          "c": "U",
          "h": "Company Code",
          "k": "text",
          "req": false,
          "hint": "Company Code should be 7 characters",
          "min": 7,
          "max": 7
        },
        {
          "c": "V",
          "h": "Company Name",
          "k": "text",
          "req": false,
          "hint": "Company Name",
          "min": 1,
          "max": 45
        },
        {
          "c": "W",
          "h": "Company Address",
          "k": "text",
          "req": false,
          "hint": "Company Address",
          "min": 1,
          "max": 200
        },
        {
          "c": "X",
          "h": "Company City",
          "k": "text",
          "req": false,
          "hint": "Company City",
          "min": 1,
          "max": 30
        },
        {
          "c": "Y",
          "h": "Company State",
          "k": "text",
          "req": false,
          "hint": "Company State",
          "min": 1,
          "max": 30
        },
        {
          "c": "Z",
          "h": "Company Country",
          "k": "text",
          "req": false,
          "hint": "Company Country",
          "min": 1,
          "max": 30
        },
        {
          "c": "AA",
          "h": "Company Zipcode",
          "k": "text",
          "req": false,
          "hint": "Company Zip Code / Pin Code",
          "min": 1,
          "max": 30
        },
        {
          "c": "AB",
          "h": "Company Telephone",
          "k": "text",
          "req": false,
          "hint": "Company Telephone",
          "min": 1,
          "max": 30
        },
        {
          "c": "AC",
          "h": "Company Mobile",
          "k": "text",
          "req": false,
          "hint": "Company Telephone",
          "min": 1,
          "max": 30
        },
        {
          "c": "AD",
          "h": "Company Fax",
          "k": "text",
          "req": false,
          "hint": "Company Fax",
          "min": 1,
          "max": 30
        },
        {
          "c": "AE",
          "h": "Company Email",
          "k": "text",
          "req": false,
          "hint": "Company Email",
          "min": 1,
          "max": 200,
          "email": true
        },
        {
          "c": "AF",
          "h": "Date of Anniversary",
          "k": "date",
          "req": false,
          "hint": "Date of Anniversary",
          "min": 1.0
        },
        {
          "c": "AG",
          "h": "Smoking",
          "k": "list",
          "req": false,
          "hint": "Select Yes / No",
          "opts": [
            "Yes",
            "No"
          ]
        },
        {
          "c": "AH",
          "h": "Date of Birth",
          "k": "date",
          "req": false,
          "hint": "Guest Date of Birth",
          "min": 1.0
        },
        {
          "c": "AI",
          "h": "Guest Occupation",
          "k": "text",
          "req": false,
          "hint": "Guest Occupation",
          "min": 1,
          "max": 30
        },
        {
          "c": "AJ",
          "h": "Spouse Name",
          "k": "text",
          "req": false,
          "hint": "Spouse Name",
          "min": 1,
          "max": 40
        },
        {
          "c": "AK",
          "h": "Spouse DOB",
          "k": "date",
          "req": false,
          "hint": "Spouse Date of Birth",
          "min": 1.0
        },
        {
          "c": "AL",
          "h": "Spouse Occupation",
          "k": "text",
          "req": false,
          "hint": "Spouse Occupation",
          "min": 1,
          "max": 30
        }
      ],
      "init": [],
      "uniq": [
        "B"
      ],
      "pre": 1
    },
    {
      "id": "guest_history_2",
      "n": 28,
      "sheet": "Guest History 2",
      "file": "worksheets/sheet33.xml",
      "note": "Please enter Guest History 2 Details in Input Table.",
      "hdr": 12,
      "start": 13,
      "max": 10000,
      "cols": [
        {
          "c": "D",
          "h": "Code",
          "k": "formula",
          "req": false
        },
        {
          "c": "E",
          "h": "Registration Number",
          "k": "formula",
          "req": false
        },
        {
          "c": "F",
          "h": "Arrival Date",
          "k": "date",
          "req": true,
          "hint": "Guest Arrival Date",
          "min": 1.0
        },
        {
          "c": "G",
          "h": "Departure Date",
          "k": "date",
          "req": true,
          "hint": "Guest Departure Date",
          "min": 1.0
        },
        {
          "c": "H",
          "h": "Room #",
          "k": "text",
          "req": true,
          "hint": "Room #",
          "min": 1,
          "max": 6
        },
        {
          "c": "I",
          "h": "Net Amount",
          "k": "dec",
          "req": true,
          "hint": "Net Amount",
          "min": 0.0
        },
        {
          "c": "J",
          "h": "Last Rate",
          "k": "dec",
          "req": true,
          "hint": "Select Last Rate",
          "min": 0.0
        }
      ],
      "init": [],
      "uniq": [],
      "pre": 0,
      "link": {
        "to": "guest_history_1",
        "show": [
          "B",
          "D",
          "F"
        ],
        "map": {
          "D": "B",
          "E": "B"
        }
      }
    }
  ],
  "toc": [
    "Meal Plans",
    "Plan Rate Master",
    "Room Types",
    "Room Rate Master",
    "Room Master",
    "Connecting-Opposite Rooms",
    "Room Features",
    "Room Wise Features",
    "Company Types",
    "Business Sources",
    "Market Segments",
    "Guest Status",
    "Reservation Mode",
    "Flight Master",
    "Revenue Codes",
    "Billing Instructions",
    "Outlet Settlements",
    "Pay Modes",
    "Paid Out Reasons",
    "Block Reasons",
    "Vehicle Definition",
    "Guest Trace",
    "Guest Preferences",
    "Company Profile",
    "Reservations 1",
    "Reservations 2",
    "Guest History 1",
    "Guest History 2"
  ]
};
