window.IDS_CONFIG={
 "modules": [
  {
   "id": "main_heads",
   "n": 1,
   "sheet": "Main Heads",
   "file": "worksheets/sheet2.xml",
   "note": "Please update property Specific Main Heads in Input Table. Code can be 3 characters, Name can be 30 characters & Short Name can be 10 characters. Category should be selected from List.",
   "max": 94,
   "uniq": [
    "L",
    "N"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 999,
     "hint": "Code can be 3 characters",
     "c": "L",
     "h": "Main Head Code",
     "req": true,
     "ex": "100"
    },
    {
     "k": "list",
     "opts": [
      "Assets",
      "Expense",
      "Income",
      "Liability"
     ],
     "hint": "Category should be selected from List",
     "c": "M",
     "h": "Category",
     "req": true,
     "ex": "Assets"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "N",
     "h": "Name",
     "req": true,
     "ex": "Fixed Assets"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "O",
     "h": "Short Name",
     "req": true,
     "ex": "FixedAssts"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "sub_heads",
   "n": 2,
   "sheet": "Sub Heads",
   "file": "worksheets/sheet3.xml",
   "note": "Please update property Specific Sub Heads in Input Table. Code can be 3 characters, Name can be 30 characters & Short Name can be 10 characters. Main Heads should be selected from List.",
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
     "hint": "Code can be 3 characters",
     "c": "L",
     "h": "Sub Head Code",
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
     "ex": "Buildings"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "N",
     "h": "Short Name",
     "req": true,
     "ex": "Buildings"
    },
    {
     "k": "list",
     "ref": [
      "main_heads",
      "N"
     ],
     "hint": "Select Main Head from List",
     "c": "O",
     "h": "Main Head",
     "req": true,
     "ex": "Fixed Assets"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "chart_of_accounts",
   "n": 3,
   "sheet": "Chart of Accounts",
   "file": "worksheets/sheet4.xml",
   "note": "Please update property specific Chart of Accounts Details. Code should be 8 characters. Ledger Name can be 60 characters, short name can be 20 characters. Sub Head Name, Account Type & GL Type should be selected from List.",
   "max": 4980,
   "uniq": [
    "B",
    "D"
   ],
   "cols": [
    {
     "k": "text",
     "min": 8,
     "max": 8,
     "hint": "Code should be 8 characters",
     "c": "B",
     "h": "Account Code",
     "req": true,
     "ex": "11100001"
    },
    {
     "k": "list",
     "ref": [
      "sub_heads",
      "M"
     ],
     "hint": "Select Sub Head Name from List",
     "c": "C",
     "h": "Sub Head Name",
     "req": true,
     "ex": "Cash Balances"
    },
    {
     "k": "text",
     "min": 3,
     "max": 60,
     "hint": "Ledger Name can be upto 60 characters",
     "c": "D",
     "h": "Ledger Name",
     "req": true,
     "ex": "Cash In Hand"
    },
    {
     "k": "text",
     "min": 3,
     "max": 20,
     "hint": "Short Name can be upto 20 characters",
     "c": "E",
     "h": "Short Name",
     "req": true,
     "ex": "CashInHand"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Enter Currency Code",
     "c": "F",
     "h": "Currency",
     "req": true,
     "ex": "INR"
    },
    {
     "k": "list",
     "opts": [
      "Client A/C",
      "Debtors",
      "Payables",
      "Staff A/C",
      "Sub Ledger"
     ],
     "hint": "Select Account Type from List",
     "c": "G",
     "h": "Account Type",
     "req": true,
     "ex": "Client A/c"
    },
    {
     "k": "list",
     "opts": [
      "Cash",
      "Bank",
      "Others"
     ],
     "hint": "Select GL Type from List",
     "c": "H",
     "h": "GL Type",
     "req": true,
     "ex": "Cash"
    }
   ],
   "init": [],
   "hdr": 19,
   "start": 21
  },
  {
   "id": "sub_ledger",
   "n": 4,
   "sheet": "Sub Ledger",
   "file": "worksheets/sheet5.xml",
   "note": "Please update property specific Sub Ledger Details. Code can be 7 characters. Sub Ledger Name can be 60 characters & short name can be 20 characters.",
   "max": 4983,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "text",
     "max": 7,
     "hint": "Code can be 7 characters",
     "c": "B",
     "h": "Account Code",
     "req": true,
     "ex": "3030101"
    },
    {
     "k": "text",
     "min": 3,
     "max": 60,
     "hint": "Ledger Name can be upto 60 characters",
     "c": "C",
     "h": "Sub Ledger Name",
     "req": true,
     "ex": "Local Call Revenue"
    },
    {
     "k": "text",
     "min": 3,
     "max": 20,
     "hint": "Short Name can be upto 20 characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "Local Cal"
    },
    {
     "k": "text",
     "min": 3,
     "max": 60,
     "hint": "Enter Main Ledger Name",
     "c": "E",
     "h": "Main Ledger Name",
     "req": true,
     "ex": "Telephone Revenue"
    }
   ],
   "init": [],
   "hdr": 16,
   "start": 18
  },
  {
   "id": "transaction_types",
   "n": 5,
   "sheet": "Transaction Types",
   "file": "worksheets/sheet6.xml",
   "note": "Please update property specific Transaction Types. Code should be numeric. Name can be 30 characters and Short name can be 10 characters. Book Type, Print Voucher & Particulars Details should be selected from List.",
   "max": 77,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Code should be numeric",
     "c": "B",
     "h": "Transaction Code",
     "req": true
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": true
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be upto 10 characters",
     "c": "D",
     "h": "Short Name",
     "req": true
    },
    {
     "k": "list",
     "opts": [
      "Credit Notes",
      "Debit Note",
      "Exchange",
      "Journals",
      "Payments",
      "Purchase",
      "Receipts",
      "Sales"
     ],
     "hint": "Select Book Type from List",
     "c": "E",
     "h": "Book Type",
     "req": true
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "F",
     "h": "Print Voucher",
     "req": true
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "G",
     "h": "Particulars for Each Entry",
     "req": true
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "H",
     "h": "Particulars Mandatory",
     "req": true
    }
   ],
   "init": [],
   "hdr": 22,
   "start": 24
  }
 ],
 "optional": [
  4,
  5
 ],
 "toc": [],
 "suite": "fin",
 "meta": {
  "title": "FINANCIAL MANAGEMENT",
  "file": "Financial_Management",
  "key": "ids_fin_draft_v1",
  "nice": "Financial Management"
 },
 "side": {
  "main_heads": "Main Heads",
  "sub_heads": "Sub Heads",
  "chart_of_accounts": "Chart of Accounts",
  "sub_ledger": "Sub Ledger",
  "transaction_types": "Transaction Types"
 },
 "info": {
  "transaction_types": "IDS already holds the shell standard transaction types. Add only your own, with a code that is not used by the standard ones."
 }
};
