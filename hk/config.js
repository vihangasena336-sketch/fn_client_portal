window.IDS_CONFIG={
 "modules": [
  {
   "id": "house_keeping_staff",
   "n": 1,
   "sheet": "House Keeping Staff",
   "file": "worksheets/sheet2.xml",
   "note": "Please update your property specific Housekeeping Staff Details. Code should be 3 characters. Name can be 30 characters max.",
   "max": 42,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "J",
     "h": "Code",
     "req": true,
     "ex": "JHN"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "K",
     "h": "Name",
     "req": true,
     "ex": "John"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "laundry_service_types",
   "n": 2,
   "sheet": "Laundry Service Types",
   "file": "worksheets/sheet3.xml",
   "note": "Please update your property specific Laundry Service Type Details. Code should be numeric and Name can be 15 characters max.",
   "max": 194,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Code should be numeric. Max Code can be 99.",
     "c": "J",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 15,
     "hint": "Name can be 15 characters",
     "c": "K",
     "h": "Name",
     "req": true,
     "ex": "Laundry"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "laundry_rate_types",
   "n": 3,
   "sheet": "Laundry Rate Types",
   "file": "worksheets/sheet4.xml",
   "note": "Please update your property specific Laundry Rate Type Details. Code should be numeric and Name can be 15 characters max.",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 5,
     "hint": "Code should be numeric.",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 15,
     "hint": "Name can be 15 characters",
     "c": "L",
     "h": "Name",
     "req": true,
     "ex": "Standard"
    },
    {
     "k": "text",
     "hint": "Please Enter Service Duration Time.",
     "c": "M",
     "h": "Service Duration",
     "req": true,
     "ex": "24 Hrs"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "laundry_item_master",
   "n": 4,
   "sheet": "Laundry Item Master",
   "file": "worksheets/sheet5.xml",
   "note": "Please update your property specific Laundry Item Master Details. Code should be numeric, Name can be 40 characters max and Short can be 10 characters max.",
   "max": 972,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9998,
     "hint": "Code should be numeric.",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 40,
     "hint": "Name can be 40 characters",
     "c": "L",
     "h": "Name",
     "req": true,
     "ex": "Shirt"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Shirt"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "laundry_rate_master",
   "n": 5,
   "sheet": "Laundry Rate Master",
   "file": "worksheets/sheet6.xml",
   "note": "Please enter property Specific Laundry Rate Details. Code, Service Type, Category, Rate type & Tax Applicable should be selected from Drop Down Box. Name is No Input field. Currency Code should be 3 characters and Rate should be numeric.",
   "max": 4978,
   "uniq": [
    [
     "D",
     "F",
     "G",
     "H"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "laundry_item_master",
      "K"
     ],
     "hint": "Select Item Code from List",
     "c": "D",
     "h": "Code",
     "req": true,
     "ex": "1"
    },
    {
     "k": "formula",
     "hint": "No Input Required",
     "c": "E",
     "h": "Name",
     "req": false,
     "ex": "Shirt",
     "lk": {
      "src": "D",
      "mod": "laundry_item_master",
      "key": "K",
      "ret": "L"
     }
    },
    {
     "k": "list",
     "ref": [
      "laundry_service_types",
      "K"
     ],
     "hint": "Select Service Type from Drop Down List",
     "c": "F",
     "h": "Service Type",
     "req": true,
     "ex": "Laundry"
    },
    {
     "k": "list",
     "opts": [
      "Gentleman",
      "Ladies",
      "Children",
      "General"
     ],
     "hint": "Select Category from List",
     "c": "G",
     "h": "Category",
     "req": true,
     "ex": "Gentleman"
    },
    {
     "k": "list",
     "ref": [
      "laundry_rate_types",
      "L"
     ],
     "hint": "Select Rate Type from List",
     "c": "H",
     "h": "Rate Type",
     "req": true,
     "ex": "Standard"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Enter Currency Code",
     "c": "I",
     "h": "Currency",
     "req": true,
     "ex": "EUR"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 10000,
     "hint": "Enter Item rate",
     "c": "J",
     "h": "Rate",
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
     "c": "K",
     "h": "Tax Applicable",
     "req": true,
     "ex": "No"
    }
   ],
   "init": [],
   "hdr": 17,
   "start": 19
  }
 ],
 "optional": [],
 "toc": [],
 "suite": "hk",
 "meta": {
  "title": "HOUSEKEEPING & LAUNDRY",
  "file": "Housekeeping_Laundry",
  "key": "ids_hk_draft_v1",
  "nice": "Housekeeping & Laundry"
 },
 "side": {
  "house_keeping_staff": "Housekeeping Staff",
  "laundry_service_types": "Service Types",
  "laundry_rate_types": "Rate Types",
  "laundry_item_master": "Item Master",
  "laundry_rate_master": "Rate Master"
 },
 "info": {
  "laundry_rate_master": "Choose the item, service type, category and rate type from your own earlier screens. The item name fills in by itself."
 }
};
window.HK_CONFIG = window.IDS_CONFIG;
