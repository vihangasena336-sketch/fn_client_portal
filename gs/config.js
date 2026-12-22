window.IDS_CONFIG={
 "modules": [
  {
   "id": "property_details",
   "n": 1,
   "sheet": "Property Details",
   "file": "worksheets/sheet3.xml",
   "note": "Please update your property specific Code, Name, Address & Statutory Numbers. It is for reference only.",
   "max": 1,
   "uniq": [],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Code should be 3 characters",
     "c": "K",
     "r": 4,
     "h": "Property Code",
     "req": true,
     "ex": "IDS"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "K",
     "r": 5,
     "h": "Property Name",
     "req": true,
     "ex": "IDSNext Business Solutions P L"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "K",
     "r": 6,
     "h": "Short Name",
     "req": true,
     "ex": "IDS Next"
    },
    {
     "k": "text",
     "min": 3,
     "max": 40,
     "hint": "Address 1 can be 40 characters",
     "c": "K",
     "r": 7,
     "h": "Address Line 1",
     "req": true,
     "ex": "2nd Floor, MFAR Building, Manyata Tech"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Address 2 can be 40 characters",
     "c": "K",
     "r": 8,
     "h": "Address Line 2",
     "req": false,
     "ex": "Park, Nagavara"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Address 3 can be 40 characters",
     "c": "K",
     "r": 9,
     "h": "Address Line 3",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "max": 30,
     "hint": "City can be 30 characters",
     "c": "K",
     "r": 10,
     "h": "City",
     "req": true,
     "ex": "Bengaluru"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "State can be 30 characters",
     "c": "K",
     "r": 11,
     "h": "State",
     "req": true,
     "ex": "Karnataka"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Country can be 30 characters",
     "c": "K",
     "r": 12,
     "h": "Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Zip Code / Pin Code can be 30 characters",
     "c": "K",
     "r": 13,
     "h": "Zip Code",
     "req": false,
     "ex": "560001"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Tel# can be 40 characters",
     "c": "K",
     "r": 14,
     "h": "Telephone No",
     "req": false,
     "ex": "080 4646 3000"
    },
    {
     "k": "text",
     "max": 100,
     "hint": "Enter Email ID of the property",
     "c": "K",
     "r": 15,
     "h": "Email ID",
     "req": false,
     "email": true,
     "ex": "implementations@idsnext.com"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Web can be 40 characters",
     "c": "K",
     "r": 16,
     "h": "Web Address",
     "req": false,
     "ex": "www.idsnext.com"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Property GST#",
     "c": "K",
     "r": 17,
     "h": "GST Number",
     "req": false,
     "ex": "29GGGGG1314R9Z6"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter PAN Number of the Property",
     "c": "K",
     "r": 18,
     "h": "PAN Number",
     "req": false,
     "ex": "ERTUE76534O"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter TIN Number of the Property",
     "c": "K",
     "r": 19,
     "h": "TIN Number",
     "req": false,
     "ex": "27EKXOC0001"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter CIN Number of the Property",
     "c": "K",
     "r": 20,
     "h": "CIN Number",
     "req": false,
     "ex": "L01631KA2010PTC096843"
    }
   ],
   "init": [],
   "form": true,
   "hdr": 4,
   "start": 4
  },
  {
   "id": "auto_email",
   "n": 2,
   "sheet": "Auto Email Credentials",
   "file": "worksheets/sheet4.xml",
   "note": "Please update your property specific Email ID from which auto mails would be sent like Reservation Vouchers, Night Audit Report, Welcome / Thanks You Letters etc. It is for reference only.",
   "max": 1,
   "uniq": [],
   "cols": [
    {
     "k": "text",
     "c": "K",
     "r": 4,
     "h": "Email ID",
     "req": true,
     "email": true,
     "ex": "sales@idsnext.com"
    },
    {
     "k": "text",
     "c": "K",
     "r": 5,
     "h": "Password",
     "req": true,
     "ex": "Ids@1234#"
    },
    {
     "k": "text",
     "c": "K",
     "r": 6,
     "h": "SMTP Address",
     "req": true,
     "ex": "smtp.gmail.com"
    },
    {
     "k": "int",
     "c": "K",
     "r": 7,
     "h": "Port Number",
     "req": true,
     "min": 1,
     "max": 65535,
     "hint": "Port number, e.g. 587",
     "ex": "1433"
    },
    {
     "k": "list",
     "c": "K",
     "r": 8,
     "h": "SSL (True / False)",
     "req": true,
     "opts": [
      "True",
      "False"
     ],
     "ex": "Bengaluru"
    }
   ],
   "init": [],
   "form": true,
   "hdr": 4,
   "start": 4
  },
  {
   "id": "departments",
   "n": 3,
   "sheet": "Departments",
   "file": "worksheets/sheet5.xml",
   "note": "Please update your property specific Department Details. Code should be Numeric. Description can be 30 characters max and Short name can be 10 characters max.",
   "max": 200,
   "uniq": [
    "N",
    "M"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "M",
     "h": "Description",
     "req": true,
     "ex": "Rooms"
    },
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
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "O",
     "h": "Short Name",
     "req": true,
     "ex": "Rooms"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "cost_centers",
   "n": 4,
   "sheet": "Cost Centers",
   "file": "worksheets/sheet6.xml",
   "note": "Please update your property specific Cost Center Details. Code should be Numeric. Description can be 30 characters max and Short Name can be 10 characters max",
   "max": 200,
   "uniq": [
    "N",
    "M"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "M",
     "h": "Description",
     "req": true,
     "ex": "Front Office"
    },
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
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "O",
     "h": "Short Name",
     "req": true,
     "ex": "FrontOffic"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "designations",
   "n": 5,
   "sheet": "Designations",
   "file": "worksheets/sheet7.xml",
   "note": "Please update your property specific Designation Details. Code can be Alpha Numeric. Description can be 30 characters max and Short name can be 10 characters max. Type should be selected from drop down list.",
   "max": 1000,
   "uniq": [
    "M",
    "N"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "M",
     "h": "Code",
     "req": true,
     "ex": "AC"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "N",
     "h": "Description",
     "req": true,
     "ex": "Ac Technician"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "O",
     "h": "Short Name",
     "req": true,
     "ex": "Ac Technic"
    },
    {
     "k": "list",
     "opts": [
      "Front Office",
      "Payroll",
      "Sales"
     ],
     "hint": "Select Type from List",
     "c": "P",
     "h": "Type",
     "req": true,
     "ex": "Payroll"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "uom",
   "n": 6,
   "sheet": "Unit of Measurement",
   "file": "worksheets/sheet8.xml",
   "note": "Please update your property specific Unit of Measurement Details. Code can be Alpha Numeric. Description can be 30 characters max.",
   "max": 1000,
   "uniq": [
    "O",
    "N"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "N",
     "h": "Name",
     "req": true,
     "ex": "Bag"
    },
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "O",
     "h": "Code",
     "req": true,
     "ex": "BAG"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "reason_codes",
   "n": 7,
   "sheet": "Reason Codes",
   "file": "worksheets/sheet9.xml",
   "note": "Please update your property specific Reason Codes Module wise. Code can be Alpha Numeric and should 3 characters. Description can be 30 characters max.",
   "max": 500,
   "uniq": [
    [
     "M",
     "N"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "opts": [
      "Banquets",
      "Finance",
      "Front Office",
      "Gift Shop",
      "Laundry(S)",
      "Membership",
      "Point of Sale",
      "Purchase",
      "Sales"
     ],
     "hint": "Select Module from List",
     "c": "M",
     "h": "Module",
     "req": true,
     "ex": "Banquets"
    },
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "GRQ"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "O",
     "h": "Description",
     "req": true,
     "ex": "Guest Request"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "currencies",
   "n": 8,
   "sheet": "Currencies",
   "file": "worksheets/sheet11.xml",
   "note": "Please update your property specific Currency Details. Code should be 3 characters.  Name can be 30 characters max and short name can be 10 characters max. Select Type, Local/Foreign, Million/Lakh from Drop Down List.",
   "max": 90,
   "uniq": [
    "E",
    "F"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code should be 3 characters",
     "c": "E",
     "h": "Currency Code",
     "req": true,
     "ex": "EUR",
     "min": 3
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "F",
     "h": "Name",
     "req": true,
     "ex": "Euro"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "G",
     "h": "Short Name",
     "req": true,
     "ex": "Euro"
    },
    {
     "k": "list",
     "opts": [
      "Currency",
      "Travellers Cheque"
     ],
     "hint": "Select Type from List",
     "c": "H",
     "h": "Type",
     "req": true,
     "ex": "Currency"
    },
    {
     "k": "list",
     "opts": [
      "Local",
      "Foreign"
     ],
     "hint": "Select Local or Foreign",
     "c": "I",
     "h": "Local / Foreign",
     "req": true,
     "ex": "Foreign"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 999999999.99,
     "hint": "Enter Standard Exchange Rate",
     "c": "J",
     "h": "Standard Rate",
     "req": true,
     "ex": "89"
    },
    {
     "k": "list",
     "opts": [
      "Millions",
      "Lakhs"
     ],
     "hint": "Select Million or Lakhs",
     "c": "K",
     "h": "Million / Lakh",
     "req": true,
     "ex": "Millions"
    },
    {
     "k": "text",
     "max": 20,
     "hint": "Type the text before decimal",
     "c": "L",
     "h": "Text before Decimal",
     "req": true,
     "ex": "€"
    },
    {
     "k": "text",
     "max": 20,
     "hint": "Type the text after decimal",
     "c": "M",
     "h": "Text after Decimal",
     "req": true,
     "ex": "Cents"
    },
    {
     "k": "int",
     "min": 0,
     "max": 9,
     "hint": "Enter Decimal Length",
     "c": "N",
     "h": "Decimal Length",
     "req": true,
     "ex": "2"
    }
   ],
   "init": [],
   "hdr": 13,
   "start": 14
  },
  {
   "id": "exchange_rates",
   "n": 9,
   "sheet": "Exchange Rates",
   "file": "worksheets/sheet12.xml",
   "note": "Please update your property specific Currency Exchange Rates. Code should be 3 characters and Exchange Rate should be numeric.",
   "max": 100,
   "uniq": [
    "O"
   ],
   "cols": [
    {
     "k": "combo",
     "min": 3,
     "max": 3,
     "hint": "Enter Currency Code",
     "c": "O",
     "h": "Currency Code",
     "req": true,
     "ex": "EUR",
     "ref": [
      "currencies",
      "E"
     ]
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Currency Exchange Rate",
     "c": "P",
     "h": "Exchange Rate",
     "req": true,
     "ex": "90"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "tax_codes",
   "n": 10,
   "sheet": "Tax Codes",
   "file": "worksheets/sheet13.xml",
   "note": "Please update your property specific Tax details. Code can be Alpha Numeric and can be 3 characters max. Description can be 30 characters max and short name can be 10 characters max. Select Yes or NO for applicable Modules",
   "max": 26,
   "uniq": [
    "O",
    "P"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "O",
     "h": "Tax Code",
     "req": true,
     "ex": "CGT"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "P",
     "h": "Name",
     "req": true,
     "ex": "Central GST"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "Q",
     "h": "Short Name",
     "req": true,
     "ex": "CGST"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "R",
     "h": "FOM",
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
     "c": "S",
     "h": "POS",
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
     "c": "T",
     "h": "BQT",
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
     "c": "U",
     "h": "PUR",
     "req": true,
     "ex": "Yes"
    }
   ],
   "init": [
    [
     "CGT",
     "Central GST",
     "CGST",
     "Yes",
     "Yes",
     "Yes",
     "Yes"
    ],
    [
     "SGT",
     "State GST",
     "SGST",
     "Yes",
     "Yes",
     "Yes",
     "Yes"
    ],
    [
     "IGT",
     "Integrated GST",
     "IGST",
     "No",
     "No",
     "No",
     "No"
    ],
    [
     "SCH",
     "Service Charge",
     "ServCharge",
     "No",
     "Yes",
     "Yes",
     "No"
    ],
    [
     "VAT",
     "Value Added Tax",
     "VAT",
     "No",
     "No",
     "No",
     "No"
    ],
    [
     "CES",
     "Cess",
     "Cess",
     "No",
     "Yes",
     "Yes",
     "Yes"
    ],
    [
     "TPC",
     "Transport Charges",
     "Transport",
     "Yes",
     "No",
     "Yes",
     "Yes"
    ],
    [
     "DLY",
     "Delivery Charges",
     "Delivery",
     "No",
     "Yes",
     "Yes",
     "Yes"
    ],
    [
     "PKC",
     "Packing Charges",
     "Packing",
     "Yes",
     "Yes",
     "Yes",
     "Yes"
    ]
   ],
   "hdr": 4,
   "start": 6
  },
  {
   "id": "tax_structures",
   "n": 11,
   "sheet": "Tax Structures",
   "file": "worksheets/sheet14.xml",
   "note": "Please update your property specific Tax Structure details revenue wise. Enter correct tax % values against each revenue & tax codes.",
   "max": 50,
   "uniq": [
    "B"
   ],
   "cols": [
    {
     "k": "text",
     "max": 30,
     "hint": "Please Enter Revenue Name",
     "c": "B",
     "h": "Revenue Name",
     "req": true,
     "ex": "Tariff"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "C",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "6"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "D",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "6"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "E",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "F",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "G",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "H",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "I",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "J",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "K",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "L",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "M",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "N",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "O",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "P",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter Tax % Value for respective Revenue Name against tax codes.",
     "c": "Q",
     "h": "",
     "req": false,
     "pct": true,
     "ex": "0"
    },
    {
     "k": "text",
     "max": 15,
     "hint": "Enter SAC Code against each revenue name.",
     "c": "R",
     "h": "SAC Code",
     "req": false,
     "ex": "996311"
    }
   ],
   "init": [
    [
     "Tariff",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Extra Bed",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Meal Plan",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Food",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Liquor",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Softdrinks",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Tobacco",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Others",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Laundry",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Telephone",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Travel Desk",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "Hall Rent",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    [
     "AV Equipments",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ]
   ],
   "hdr": 13,
   "start": 14,
   "dyn": {
    "mod": "tax_codes",
    "col": "O",
    "first": "C",
    "last": "Q"
   }
  },
  {
   "id": "credit_cards",
   "n": 12,
   "sheet": "Setup Credit Cards",
   "file": "worksheets/sheet15.xml",
   "note": "Please update your property specific Credit Card Types. Type can be 10 characters max. Floor Limit & CC% are numeric.",
   "max": 30,
   "uniq": [
    "O"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "CC type can be 10 characters",
     "c": "O",
     "h": "Credit Card Type",
     "req": true,
     "ex": "AMEX"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99999999999.99,
     "hint": "Enter maximum amount that can be accepted per CC Type.",
     "c": "P",
     "h": "Floor Limit",
     "req": true,
     "ex": "99999999999"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99.99,
     "hint": "Enter CC % Value",
     "c": "Q",
     "h": "CC %",
     "req": true,
     "ex": "0"
    }
   ],
   "init": [
    [
     "AMEX",
     "99999999999",
     "0"
    ],
    [
     "MASTER",
     "99999999999",
     "0"
    ],
    [
     "VISA",
     "99999999999",
     "0"
    ]
   ],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "religions",
   "n": 13,
   "sheet": "Religions",
   "file": "worksheets/sheet16.xml",
   "note": "Please update your property specific Religion details. Code should be numeric and Description can be 30 characters max.",
   "max": 30,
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
     "hint": "Description can be 30 characters",
     "c": "O",
     "h": "Description",
     "req": true,
     "ex": "Muslim"
    }
   ],
   "init": [
    [
     "1",
     "Muslim"
    ],
    [
     "2",
     "Hindu"
    ],
    [
     "3",
     "Christian"
    ],
    [
     "4",
     "Budhist"
    ],
    [
     "5",
     "Sikh"
    ],
    [
     "6",
     "Jorastrian"
    ]
   ],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "occupations",
   "n": 14,
   "sheet": "Occupations",
   "file": "worksheets/sheet17.xml",
   "note": "Please update your property specific Occupation details. Code should be numeric and Description can be 30 characters max.",
   "max": 30,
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
     "hint": "Description can be 30 characters",
     "c": "O",
     "h": "Description",
     "req": true,
     "ex": "Doctor"
    }
   ],
   "init": [
    [
     "1",
     "Doctor"
    ],
    [
     "2",
     "Engineer"
    ],
    [
     "3",
     "Lawyer"
    ],
    [
     "4",
     "Software Engineer"
    ],
    [
     "5",
     "Accountant"
    ]
   ],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "upi_mode",
   "n": 15,
   "sheet": "UPI Mode",
   "file": "worksheets/sheet18.xml",
   "note": "Please update your property specific UPI Mode Details. Code can be Alpha Numeric. Description can be 30 characters max and Short name can be 10 characters max.",
   "max": 190,
   "uniq": [
    "O",
    "N"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "N",
     "h": "Description",
     "req": true,
     "ex": "Google Pay"
    },
    {
     "k": "text",
     "min": 1,
     "max": 3,
     "hint": "Code can be Alpha Number. 3 Characters Max.",
     "c": "O",
     "h": "Code",
     "req": true,
     "ex": "GPY"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "P",
     "h": "Short Name",
     "req": true,
     "ex": "Gpay"
    }
   ],
   "init": [
    [
     "Google Pay",
     "GPY",
     "Gpay"
    ],
    [
     "Phone Pe",
     "PHP",
     "Phone Pe"
    ],
    [
     "PayTM",
     "PTM",
     "PayTM"
    ],
    [
     "WhatsApp Pay",
     "WHT",
     "WhatsApp"
    ],
    [
     "Amazon Pay",
     "AMZ",
     "Amazon"
    ]
   ],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "user_creation_1",
   "n": 16,
   "sheet": "User Creation 1",
   "file": "worksheets/sheet19.xml",
   "note": "Please update your property specific Users Details. Name can be 30 characters & short name can be 10 characters max. Designation should be selected from Drop Down List. Select Yes or No or N/A for Module Wise Access.",
   "max": 100,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Enter User's Full Name (between 3 to 30 characters)",
     "c": "B",
     "h": "Name",
     "req": true,
     "ex": "Surya Prakash Goteti"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Enter User's Shot Name (between 3 to 10 characters)",
     "c": "C",
     "h": "Short Name",
     "req": true,
     "ex": "Surya"
    },
    {
     "k": "list",
     "ref": [
      "designations",
      "N"
     ],
     "hint": "Select Desgination from Drop Down List",
     "c": "D",
     "h": "Designation",
     "req": true,
     "ex": "General Manager"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "E",
     "h": "FOM",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "F",
     "h": "HSK",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "G",
     "h": "POS",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "H",
     "h": "ACR",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "I",
     "h": "TEL",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "J",
     "h": "S&M",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "K",
     "h": "BNQ",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "L",
     "h": "MEM",
     "req": true,
     "ex": "N/A"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "M",
     "h": "FAS",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "N",
     "h": "INV",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "O",
     "h": "CST",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "P",
     "h": "PAY",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "Q",
     "h": "ENG",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "R",
     "h": "GEN",
     "req": true,
     "ex": "Yes"
    }
   ],
   "init": [],
   "hdr": 13,
   "start": 14
  },
  {
   "id": "user_creation_2",
   "n": 17,
   "sheet": "User Creation 2",
   "file": "worksheets/sheet20.xml",
   "note": "Please update Users specific access Details. Select Yes or No or N/A for option wise access.",
   "max": 100,
   "uniq": [],
   "cols": [
    {
     "k": "formula",
     "c": "F",
     "h": "Name",
     "req": false,
     "ex": ""
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "G",
     "h": "Operation Access",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "H",
     "h": "Reports Access",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "I",
     "h": "Lookup Access",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "J",
     "h": "Setup Access",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No",
      "N/A"
     ],
     "hint": "Select Yes, No or N/A",
     "c": "K",
     "h": "Creation of New Users / Give Access to users",
     "req": true,
     "ex": "Yes"
    }
   ],
   "init": [],
   "hdr": 13,
   "start": 14,
   "link": {
    "to": "user_creation_1",
    "show": [
     "B"
    ]
   }
  }
 ],
 "optional": [
  2,
  6,
  9,
  10,
  11,
  12,
  15,
  16,
  17
 ],
 "toc": [
  [
   1,
   "Property Details"
  ],
  [
   2,
   "Auto Email Credentials"
  ],
  [
   3,
   "Departments"
  ],
  [
   4,
   "Cost Centers"
  ],
  [
   5,
   "Designations"
  ],
  [
   6,
   "Unit of Measurements"
  ],
  [
   7,
   "Reason Codes"
  ],
  [
   8,
   "Currencies"
  ],
  [
   9,
   "Exchange Rates"
  ],
  [
   10,
   "Tax Codes"
  ],
  [
   11,
   "Tax Structures"
  ],
  [
   12,
   "Setup Credit Cards"
  ],
  [
   13,
   "Religions"
  ],
  [
   14,
   "Occupations"
  ],
  [
   15,
   "UPI Mode"
  ],
  [
   16,
   "User Creation 1"
  ],
  [
   17,
   "User Creation 2"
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
 "suite": "gs"
};
