window.IDS_CONFIG={
 "modules": [
  {
   "id": "company_types",
   "n": 1,
   "sheet": "Company Types",
   "file": "worksheets/sheet2.xml",
   "note": "Please update your property specific Company Category Details in addition to Shell Standard. Code should be 3 characters and Type should be selected from List.",
   "max": 44,
   "uniq": [
    "N",
    "O"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Type should be 3 characters",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "COM"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters",
     "c": "O",
     "h": "Description",
     "req": true,
     "ex": "Company"
    },
    {
     "k": "list",
     "opts": [
      "Receivable",
      "Payable"
     ],
     "hint": "Select Type from List",
     "c": "P",
     "h": "Type",
     "req": true,
     "ex": "Receivable"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "aging_details",
   "n": 2,
   "sheet": "Aging Details",
   "file": "worksheets/sheet3.xml",
   "note": "Please update your property specific Aging Details. From Days & To Days should be numeric and Description can be 15 characters.",
   "max": 44,
   "uniq": [
    "N",
    "O"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Enter From Days",
     "c": "N",
     "h": "From Days",
     "req": true,
     "ex": "0"
    },
    {
     "k": "int",
     "min": 0,
     "max": 9999,
     "hint": "Enter To Days",
     "c": "O",
     "h": "To Days",
     "req": true,
     "ex": "30"
    },
    {
     "k": "text",
     "min": 1,
     "max": 15,
     "hint": "Enter Aging Description",
     "c": "P",
     "h": "Aging Description",
     "req": true,
     "ex": "30 Days"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5,
   "rules": [
    {
     "t": "lte",
     "a": "N",
     "b": "O",
     "msg": "To Days must be the same as or more than From Days."
    }
   ]
  },
  {
   "id": "collection_executives",
   "n": 3,
   "sheet": "Collection Executives",
   "file": "worksheets/sheet4.xml",
   "note": "Please update your property specific Collection Executive or Credit Executive Details. Code can be 3 characters, Name can be 30 characters & Short Name can be 10 characters.",
   "max": 44,
   "uniq": [
    "O",
    "N"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Enter Collection Executive Name",
     "c": "N",
     "h": "Executive Name",
     "req": true,
     "ex": "Srinivas"
    },
    {
     "k": "text",
     "min": 1,
     "max": 3,
     "hint": "Enter Collection Executive Code",
     "c": "O",
     "h": "Code",
     "req": true,
     "ex": "SRN"
    },
    {
     "k": "text",
     "min": 1,
     "max": 10,
     "hint": "Enter Executive Short Name",
     "c": "P",
     "h": "Short Name",
     "req": true,
     "ex": "Srinivas"
    }
   ],
   "init": [],
   "hdr": 4,
   "start": 5
  },
  {
   "id": "company_profile",
   "n": 4,
   "sheet": "Company Profile",
   "file": "worksheets/sheet5.xml",
   "note": "Please enter property Specific Company Profile Details in Input Table Area. Classification & Credit Allowed should be selected from List.",
   "max": 5000,
   "uniq": [
    [
     "C",
     "F"
    ]
   ],
   "cols": [
    {
     "k": "text",
     "max": 10,
     "hint": "TItle can be upto 10 characters",
     "c": "B",
     "h": "Title",
     "req": false,
     "ex": "M/s"
    },
    {
     "k": "text",
     "min": 3,
     "max": 60,
     "hint": "Company Name can be upto 60 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Balaji Enterprises"
    },
    {
     "k": "list",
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
     ],
     "hint": "Select classification from list",
     "c": "D",
     "h": "Classification",
     "req": true,
     "ex": "Companies"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter GST Number / VAT Number",
     "c": "E",
     "h": "GST Number",
     "req": false,
     "ex": "33AAACH7409R1Z8"
    },
    {
     "k": "text",
     "min": 3,
     "max": 200,
     "hint": "Enter Address of the Company",
     "c": "F",
     "h": "Address",
     "req": true,
     "ex": "No 15, Jennifer St, Anna Nagar"
    },
    {
     "k": "text",
     "max": 50,
     "hint": "Enter City Name",
     "c": "G",
     "h": "City",
     "req": true,
     "ex": "Chennai"
    },
    {
     "k": "text",
     "max": 50,
     "hint": "Enter State Name",
     "c": "H",
     "h": "State",
     "req": true,
     "ex": "Tamil Nadu"
    },
    {
     "k": "text",
     "max": 50,
     "hint": "Enter Country Name",
     "c": "I",
     "h": "Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Zip Code or Pin Code",
     "c": "J",
     "h": "Zip",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Company Phone Number",
     "c": "K",
     "h": "Phone#",
     "req": false,
     "ex": "044-34223232"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Mobile Number",
     "c": "L",
     "h": "Mobile#",
     "req": false,
     "ex": "918976543276"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Company Fax Number",
     "c": "M",
     "h": "Fax#",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "max": 200,
     "hint": "Enter Company Email ID",
     "c": "N",
     "h": "Email",
     "req": false,
     "ex": "balaji@gmail.com",
     "emails": true
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Company Web Address",
     "c": "O",
     "h": "Web",
     "req": false,
     "ex": "www.balajienterprises.com"
    },
    {
     "k": "text",
     "max": 10,
     "hint": "TItle can be upto 10 characters",
     "c": "P",
     "h": "Contact Title",
     "req": false,
     "ex": "Mr."
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Contact Name can be upto 30 characters",
     "c": "Q",
     "h": "Contact Name",
     "req": false,
     "ex": "Raghu Ram"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Designation can be upto 30 characters",
     "c": "R",
     "h": "Contact Designation",
     "req": false,
     "ex": "Accounts Manager"
    },
    {
     "k": "text",
     "max": 200,
     "hint": "Enter Contact Email ID",
     "c": "S",
     "h": "Contact Email ID",
     "req": false,
     "ex": "balajiaccounts@gmail.com",
     "emails": true
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Contact Mobile Number",
     "c": "T",
     "h": "Contact Mobile#",
     "req": false,
     "ex": "8976345632"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "U",
     "h": "Credit Allowed",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "int",
     "min": 0,
     "max": 365,
     "hint": "Enter Credit Days Value",
     "c": "V",
     "h": "Credit Days",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "max": 3,
     "hint": "3-letter currency code, e.g. INR",
     "c": "W",
     "h": "Currency",
     "req": true,
     "ex": "INR",
     "min": 3
    },
    {
     "k": "dec",
     "min": 0,
     "max": 999999999.99,
     "hint": "Enter Credit Limit Value",
     "c": "X",
     "h": "Credit Limit",
     "req": true,
     "ex": "50000"
    }
   ],
   "init": [],
   "hdr": 11,
   "start": 12
  },
  {
   "id": "opening_balance",
   "n": 5,
   "sheet": "Opening Balance",
   "file": "worksheets/sheet6.xml",
   "note": "Please enter Opening Balance details. Type should be either Debit or Credit. Company Code should be as defined in the Database. Outlet should be either Front Office or actual Outlet name for which Opening Balance being entered.",
   "max": 5000,
   "uniq": [],
   "cols": [
    {
     "k": "list",
     "opts": [
      "Debit",
      "Credit"
     ],
     "hint": "Enter Tye of Transaction (Debit or Credit)",
     "c": "F",
     "h": "Type",
     "req": true,
     "ex": "Debit"
    },
    {
     "k": "text",
     "min": 7,
     "max": 7,
     "hint": "Company code as defined in the IDS database (7 characters, e.g. COMC001)",
     "c": "G",
     "h": "Company Code",
     "req": true,
     "ex": "COMC001"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Front Office or the outlet name",
     "c": "H",
     "h": "Outlet",
     "req": false,
     "ex": ""
    },
    {
     "k": "int",
     "min": 0,
     "max": 999999,
     "hint": "Enter Bill / Receipt Number",
     "c": "I",
     "h": "Bill / Receipt Number",
     "req": false,
     "ex": "458"
    },
    {
     "k": "date",
     "hint": "Enter Bill / Receipt Date",
     "c": "J",
     "h": "Bill / Receipt Date",
     "req": false,
     "ex": "2018-05-01"
    },
    {
     "k": "text",
     "max": 50,
     "hint": "Enter Description",
     "c": "K",
     "h": "Description",
     "req": true,
     "ex": "Mr Ganesh Thakur"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Enter Currency",
     "c": "L",
     "h": "Currency",
     "req": true,
     "ex": "INR"
    },
    {
     "k": "dec",
     "min": 1,
     "max": 999999999999.999,
     "hint": "Enter Transaction Amount",
     "c": "M",
     "h": "Transaction Amount",
     "req": true,
     "ex": "1572"
    }
   ],
   "init": [],
   "hdr": 12,
   "start": 13
  }
 ],
 "optional": [
  1,
  2,
  3,
  4,
  5
 ],
 "toc": [],
 "suite": "acr",
 "meta": {
  "title": "ACCOUNTS RECEIVABLES",
  "file": "Accounts_Receivables",
  "key": "ids_acr_draft_v1",
  "nice": "Accounts Receivables"
 },
 "side": {
  "company_types": "Company Types",
  "aging_details": "Aging Details",
  "collection_executives": "Collection Executives",
  "company_profile": "Company Profile",
  "opening_balance": "Opening Balance"
 },
 "info": {
  "opening_balance": "Opening balances are optional. Type is Debit or Credit. The company code must already exist in the IDS database."
 }
};
window.ACR_CONFIG = window.IDS_CONFIG;
