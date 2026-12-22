window.IDS_CONFIG={
 "modules": [
  {
   "id": "stores_creation",
   "n": 1,
   "sheet": "Stores Creation",
   "file": "worksheets/sheet2.xml",
   "note": "Please update property specific Store Details. Code should be 3 characters, Name can be 30 characters, Short Name can be 10 characters. Store Type & Rate Calculation should be selected from List.",
   "max": 481,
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
     "h": "Store Code",
     "req": true,
     "ex": "FST"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Food Store"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be upto 10 characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "Food Store"
    },
    {
     "k": "list",
     "opts": [
      "Independent Store",
      "Main Store",
      "Sub Store"
     ],
     "hint": "Select Type from List",
     "c": "E",
     "h": "Store Type",
     "req": true,
     "ex": "Independent Store"
    },
    {
     "k": "list",
     "opts": [
      "Weighted Average",
      "Last Price",
      "FIFO"
     ],
     "hint": "Select Rate Calculation Type from List",
     "c": "F",
     "h": "Rate Calculation",
     "req": true,
     "ex": "Weighted Average"
    },
    {
     "k": "list",
     "hint": "Only for a Sub Store: choose its Main Store",
     "c": "G",
     "h": "Main Store",
     "req": false,
     "ex": "",
     "ref": [
      "stores_creation",
      "C"
     ]
    }
   ],
   "init": [],
   "hdr": 19,
   "start": 21
  },
  {
   "id": "item_groups",
   "n": 2,
   "sheet": "Item Groups",
   "file": "worksheets/sheet3.xml",
   "note": "Please update property specific Inventory Group Details. Code should be numeric. Name can be 30 characters & Short name can be 10 characters. Group Type should be selected from List.",
   "max": 494,
   "uniq": [
    "L",
    "M"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 999,
     "hint": "Code should be numeric",
     "c": "L",
     "h": "Group Code",
     "req": true,
     "ex": "101"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "M",
     "h": "Name",
     "req": true,
     "ex": "Fruits"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "N",
     "h": "Short Name",
     "req": true,
     "ex": "Fruits"
    },
    {
     "k": "list",
     "opts": [
      "Food",
      "Liquor",
      "Soft Drink",
      "Tobacco",
      "Butchery",
      "Confectionary",
      "Misc/Others"
     ],
     "hint": "Select Group Type from List",
     "c": "O",
     "h": "Group Type",
     "req": true,
     "ex": "Food"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "item_locations",
   "n": 3,
   "sheet": "Item Locations",
   "file": "worksheets/sheet4.xml",
   "note": "Please update property specific Item Storage Location Details. Code can be 3 characters & Description can be 30 characters.",
   "max": 294,
   "uniq": [
    "J",
    "K"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": " Code can be 3 characters",
     "c": "J",
     "h": "Location Code",
     "req": true,
     "ex": "RK1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "K",
     "h": "Description",
     "req": true,
     "ex": "Rack 1"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "inventory_master",
   "n": 4,
   "sheet": "Inventory Master",
   "file": "worksheets/sheet5.xml",
   "note": "Please update property specific Inventory Master details. Code should be 8 digits with first 3 digits representing the Item Group Code. Name can be 50 characters. Item Groups & Item Type should be selected from List. UOM can be 3 characters.",
   "max": 4980,
   "uniq": [
    "B"
   ],
   "cols": [
    {
     "k": "int",
     "min": 10000001,
     "max": 99999999,
     "hint": "Code should be 8 digits with first 3 digits representing the group code",
     "c": "B",
     "h": "Item Code",
     "req": true,
     "ex": "10100001"
    },
    {
     "k": "list",
     "ref": [
      "stores_creation",
      "C"
     ],
     "hint": "Select Store Name from List",
     "c": "C",
     "h": "Store Name",
     "req": true,
     "ex": "Food Store"
    },
    {
     "k": "text",
     "min": 3,
     "max": 50,
     "hint": "Name can be upto 50 characters",
     "c": "D",
     "h": "Name",
     "req": true,
     "ex": "Apple"
    },
    {
     "k": "list",
     "ref": [
      "item_groups",
      "M"
     ],
     "hint": "Group should be selected from List",
     "c": "E",
     "h": "Item Group",
     "req": true,
     "ex": "Fruits"
    },
    {
     "k": "list",
     "opts": [
      "Stockable",
      "Non-Stockable",
      "Cash Purchase",
      "Butchery"
     ],
     "hint": "Select Type from List",
     "c": "F",
     "h": "Item Type",
     "req": true,
     "ex": "Non-Stockable"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 99999.999,
     "hint": "Enter Conversion Value",
     "c": "G",
     "h": "Conversion Factor",
     "req": true,
     "ex": "1000"
    },
    {
     "k": "text",
     "max": 3,
     "hint": "Enter Conversion Factor UOM. It can be upto 3 characters",
     "c": "H",
     "h": "Conv Factor UOM",
     "req": true,
     "ex": "GMS"
    },
    {
     "k": "text",
     "max": 3,
     "hint": "Enter Issue UOM. It can be upto 3 characters",
     "c": "I",
     "h": "Issue UOM",
     "req": true,
     "ex": "KG"
    }
   ],
   "init": [],
   "hdr": 19,
   "start": 21,
   "rules": [
    {
     "t": "prefix",
     "col": "B",
     "by": "E",
     "mod": "item_groups",
     "key": "M",
     "ret": "L",
     "n": 3,
     "msg": "The first 3 digits of the item code must be the Group Code of the selected Item Group"
    }
   ]
  },
  {
   "id": "terms_of_payment",
   "n": 5,
   "sheet": "Terms of Payment",
   "file": "worksheets/sheet6.xml",
   "note": "Please update property specific Payments Terms in addition to Shell Standard Values. Code can be 3 characters. Long name can be 60 characters & sequence should be numeric.",
   "max": 294,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": " Code can be 3 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "100"
    },
    {
     "k": "text",
     "min": 3,
     "max": 60,
     "hint": "Long Name can be 60 characters",
     "c": "L",
     "h": "Long Name",
     "req": true,
     "ex": "100% Advance"
    },
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Enter Sequence Value",
     "c": "M",
     "h": "Sequence",
     "req": true,
     "ex": "10"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "vendor_master",
   "n": 6,
   "sheet": "Vendor Master",
   "file": "worksheets/sheet7.xml",
   "note": "Please update property specific Vendor Master Details. Code should be 3 characters. First 3 characters should be \"SUP\". Title can be 10 characters. Name can be 60 characters. Address can be 100 characters. City, State & Country can be 30 characters.",
   "max": 4984,
   "uniq": [
    "B",
    "D"
   ],
   "cols": [
    {
     "k": "text",
     "min": 7,
     "max": 7,
     "hint": "7 characters. First 3 must be SUP, e.g. SUPA001",
     "c": "B",
     "h": "Supplier Code",
     "req": true,
     "ex": "SUPA001",
     "starts": "SUP"
    },
    {
     "k": "text",
     "max": 10,
     "hint": "Title can be 10 characters",
     "c": "C",
     "h": "Title",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 3,
     "max": 60,
     "hint": "Name can be upto 60 characters",
     "c": "D",
     "h": "Name",
     "req": true,
     "ex": "Anand Agro Limited"
    },
    {
     "k": "text",
     "min": 3,
     "max": 100,
     "hint": "Address can be upto 100 characters",
     "c": "E",
     "h": "Address",
     "req": true,
     "ex": "No 20, Bairav Reddy Colony"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "City can be upto 30 characters",
     "c": "F",
     "h": "City",
     "req": true,
     "ex": "Mangalore"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "State can be upto 30 characters",
     "c": "G",
     "h": "State",
     "req": true,
     "ex": "Karnataka"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Country can be upto 30 characters",
     "c": "H",
     "h": "Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Currency code should be 3characters",
     "c": "I",
     "h": "Currency",
     "req": true,
     "ex": "INR"
    }
   ],
   "init": [],
   "hdr": 15,
   "start": 17
  }
 ],
 "optional": [
  6
 ],
 "toc": [],
 "suite": "mm",
 "meta": {
  "title": "MATERIALS MANAGEMENT",
  "file": "Materials_Management",
  "key": "ids_mm_draft_v1",
  "nice": "Materials Management"
 },
 "side": {
  "stores_creation": "Stores",
  "item_groups": "Item Groups",
  "item_locations": "Item Locations",
  "inventory_master": "Inventory Master",
  "terms_of_payment": "Terms of Payment",
  "vendor_master": "Vendor Master"
 },
 "info": {
  "terms_of_payment": "IDS already holds the shell standard terms (100, 10D, 15D, 30D ...). Add only your own, with a new code.",
  "inventory_master": "Item code has 8 digits. The first 3 digits are the Group Code of the Item Group you choose."
 }
};
window.MM_CONFIG = window.IDS_CONFIG;
