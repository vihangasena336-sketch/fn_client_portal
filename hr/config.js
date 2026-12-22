window.IDS_CONFIG={
 "modules": [
  {
   "id": "bank_definition",
   "n": 1,
   "sheet": "Bank Definition",
   "file": "worksheets/sheet2.xml",
   "note": "Please update property specific Bank Details. Code can be 3 characters, Name, Address 1, Address 2, City, Zip, State, Country, Fax can be 30 characters max. Telephone 1 & Telephone 2 can be 15 characters max, Short Name can be 10 characters and Email can be 200 characters Max.",
   "max": 85,
   "uniq": [
    "B",
    "C"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Bank Code can be 3 characters",
     "c": "B",
     "h": "Code",
     "req": true,
     "ex": "FED"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Federal Bank"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "D",
     "h": "Short Name",
     "req": true,
     "ex": "Federal Bank"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Address 1 can be 30 characters",
     "c": "E",
     "h": "Address 1",
     "req": true,
     "ex": "#20, 3rd Floor, Sadana Bldg"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Address 2 can be 30 characters",
     "c": "F",
     "h": "Address 2",
     "req": false,
     "ex": "RT Nagar Main Road"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "City can be 30 characters",
     "c": "G",
     "h": "City",
     "req": true,
     "ex": "Bangalore"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "State can be 30 characters",
     "c": "H",
     "h": "State",
     "req": true,
     "ex": "Karnataka"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Zip Code can be 30 characters",
     "c": "I",
     "h": "Zip Code",
     "req": true,
     "ex": "560032"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Country can be 30 characters",
     "c": "J",
     "h": "Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "max": 15,
     "hint": "Telephone 1 can be 15 characters",
     "c": "K",
     "h": "Telephone 1",
     "req": true,
     "ex": "8056852483"
    },
    {
     "k": "text",
     "max": 15,
     "hint": "Telephone 2 can be 15 characters",
     "c": "L",
     "h": "Telephone 2",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Fax can be 30 characters",
     "c": "M",
     "h": "Fax",
     "req": false,
     "ex": "8056852484"
    },
    {
     "k": "text",
     "max": 200,
     "hint": "Email can be 200 characters",
     "c": "N",
     "h": "Email",
     "req": false,
     "ex": "fedrt@gmail.com",
     "emails": true
    }
   ],
   "init": [],
   "hdr": 14,
   "start": 16
  },
  {
   "id": "branch_code_definition",
   "n": 2,
   "sheet": "Branch Code Definition",
   "file": "worksheets/sheet3.xml",
   "note": "Please update property specific Branch Details. Bank code can be selected from Drop Down List. Bank Name is No Input Field. Branch Code can be 3 characters, Name, Address 1, Address 2, City, Zip, State, Country, Fax can be 30 characters max. Telephone 1 & Telephone 2 can be 15 characters max, Short Name can be 10 characters and Email can be 200 characters Max.",
   "max": 84,
   "uniq": [
    [
     "B",
     "D"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "bank_definition",
      "B"
     ],
     "hint": "Select Bank Code from List",
     "c": "B",
     "h": "Bank Code",
     "req": true,
     "ex": "FED"
    },
    {
     "k": "formula",
     "hint": "Name can be 30 characters",
     "c": "C",
     "h": "Bank Name",
     "req": false,
     "ex": "Federal Bank",
     "lk": {
      "src": "B",
      "mod": "bank_definition",
      "key": "B",
      "ret": "C"
     }
    },
    {
     "k": "text",
     "max": 3,
     "hint": "Bank Code can be 3 characters",
     "c": "D",
     "h": "Branch Code",
     "req": true,
     "ex": "RTB"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "E",
     "h": "Branch Name",
     "req": true,
     "ex": "RT Nagar Branch"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "F",
     "h": "Short Name",
     "req": true,
     "ex": "RT Nagar Branch"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Address 1 can be 30 characters",
     "c": "G",
     "h": "Address 1",
     "req": true,
     "ex": "#20, 3rd Floor, Sadana Bldg"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Address 2 can be 30 characters",
     "c": "H",
     "h": "Address 2",
     "req": false,
     "ex": "RT Nagar Main Road"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "City can be 30 characters",
     "c": "I",
     "h": "City",
     "req": true,
     "ex": "Bangalore"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "State can be 30 characters",
     "c": "J",
     "h": "State",
     "req": true,
     "ex": "Karnataka"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Zip Code can be 30 characters",
     "c": "K",
     "h": "Zip Code",
     "req": true,
     "ex": "560032"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Country can be 30 characters",
     "c": "L",
     "h": "Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "max": 15,
     "hint": "Telephone 1 can be 15 characters",
     "c": "M",
     "h": "Telephone 1",
     "req": true,
     "ex": "8056852483"
    },
    {
     "k": "text",
     "max": 15,
     "hint": "Telephone 2 can be 15 characters",
     "c": "N",
     "h": "Telephone 2",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Fax can be 30 characters",
     "c": "O",
     "h": "Fax",
     "req": false,
     "ex": "8056852484"
    },
    {
     "k": "text",
     "max": 200,
     "hint": "Email can be 200 characters",
     "c": "P",
     "h": "Email",
     "req": false,
     "ex": "fedrt@gmail.com",
     "emails": true
    }
   ],
   "init": [],
   "hdr": 15,
   "start": 17
  },
  {
   "id": "language_definition",
   "n": 3,
   "sheet": "Language Definition",
   "file": "worksheets/sheet4.xml",
   "note": "Please update property specific Language Definition Details in Input Table Area. Code can be 3 Characters, Description can be 30 Characters & Short Name can be 10 Characters.",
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
     "ex": "ENG"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "English"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "English"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "grade_definition",
   "n": 4,
   "sheet": "Grade Definition",
   "file": "worksheets/sheet5.xml",
   "note": "Please update property specific Grade Definition Details in Input Table Area. Code can be 3 Characters, Description can be 30 Characters & Short Name can be 10 Characters.",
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
     "ex": "A1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "A1 Grade"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "A1 Grade"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "ed_code_definition",
   "n": 5,
   "sheet": "ED Code Definition",
   "file": "worksheets/sheet6.xml",
   "note": "Please update property specific ED Code Definition Details in Input Table Area. Code can be 3 Characters, Name can be 30 Characters, Short Name can be 10 Characters, ED Type should be selected from List and Print Sequence shoud be numeric.",
   "max": 94,
   "uniq": [
    "N",
    "O"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 Characters",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "BAS"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters.",
     "c": "O",
     "h": "Name",
     "req": true,
     "ex": "Basic"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters.",
     "c": "P",
     "h": "Short Name",
     "req": true,
     "ex": "Basic"
    },
    {
     "k": "list",
     "opts": [
      "Earning",
      "Regular Deduction",
      "Loan Deduction",
      "Number Deduction",
      "Temporary",
      "Cumulative YTD",
      "Provision"
     ],
     "hint": "Select ED Type from List",
     "c": "Q",
     "h": "ED Type",
     "req": true,
     "ex": "Earning"
    },
    {
     "k": "int",
     "min": 0,
     "max": 1000,
     "hint": "Enter Print Sequence",
     "c": "R",
     "h": "Print Sequence",
     "req": true,
     "ex": "1"
    },
    {
     "k": "text",
     "max": 20,
     "hint": "Employer# can be 20 characters",
     "c": "S",
     "h": "Employer #",
     "req": false,
     "ex": ""
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "attendance_code_definition",
   "n": 6,
   "sheet": "Attendance Code Definition",
   "file": "worksheets/sheet7.xml",
   "note": "Please update property specific Attendance Code Definition Details in Input Table Area. Code can be 3 Characters, Description can be 30 Characters & Short Name can be 10 Characters.",
   "max": 194,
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
     "ex": "WKD"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Description can be 30 characters.",
     "c": "L",
     "h": "Description",
     "req": true,
     "ex": "Work Days"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters.",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Work Days"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "property_attendance_defn",
   "n": 7,
   "sheet": "Property Attendance Defn",
   "file": "worksheets/sheet8.xml",
   "note": "Please update property specific Property Attendance Definition Details in Input Table Area. Code should be selected from List. Yes or No to be selected fr Leave Code, Consider Paid Days, Hourly Flag & Is It Workday. Description is no input area.",
   "max": 194,
   "uniq": [
    "N"
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "attendance_code_definition",
      "K"
     ],
     "hint": "Select Code from Drop Down List",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "WKD"
    },
    {
     "k": "formula",
     "hint": "No Input required",
     "c": "O",
     "h": "Description",
     "req": false,
     "ex": "Work Days",
     "lk": {
      "src": "N",
      "mod": "attendance_code_definition",
      "key": "K",
      "ret": "L"
     }
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "P",
     "h": "Leave Code",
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
     "c": "Q",
     "h": "Consider Paid Days",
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
     "c": "R",
     "h": "Hourly Flag",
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
     "c": "S",
     "h": "Is it Workday",
     "req": true,
     "ex": "Yes"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "category_code_definition",
   "n": 8,
   "sheet": "Category Code Definition",
   "file": "worksheets/sheet9.xml",
   "note": "Please update property specific Category Code Definition Details. Code & Short Name can be 10 characters. Calculation Method & Round Off type should be selected from List. Name can be 30 characters max. Take Home%, Work Hours & Round Off Amount should be numeric.",
   "max": 84,
   "uniq": [
    "B",
    "D"
   ],
   "cols": [
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Code can be 10 characters",
     "c": "B",
     "h": "Category Code",
     "req": true,
     "ex": "MANAGER"
    },
    {
     "k": "list",
     "opts": [
      "Daily",
      "Weekly",
      "Fortnight",
      "Monthly"
     ],
     "hint": "Calculation Method should be selected from List",
     "c": "C",
     "h": "Calculation Method",
     "req": true,
     "ex": "Monthly"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Name can be 30 characters",
     "c": "D",
     "h": "Name",
     "req": true,
     "ex": "Manager Category"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "E",
     "h": "Short Name",
     "req": true,
     "ex": "Manager"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 100,
     "hint": "Take Home% should be numeric",
     "c": "F",
     "h": "Take Home %",
     "req": true,
     "ex": "30"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 100,
     "hint": "Work Hours should be numeric",
     "c": "G",
     "h": "Work Hours",
     "req": true,
     "ex": "8"
    },
    {
     "k": "list",
     "opts": [
      "None",
      "Nearer",
      "Higher",
      "Lower"
     ],
     "hint": "Round Off Type should be selected from List",
     "c": "H",
     "h": "Round Off Type",
     "req": true,
     "ex": "Nearer"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 100,
     "hint": "Round Off Amount should be numeric",
     "c": "I",
     "h": "Round Off Amount",
     "req": true,
     "ex": "1"
    }
   ],
   "init": [],
   "hdr": 15,
   "start": 17
  },
  {
   "id": "employee_master_1",
   "n": 9,
   "sheet": "Employee Master 1",
   "file": "worksheets/sheet10.xml",
   "note": "Applicant has good experience in Accounts",
   "max": 5001,
   "uniq": [
    "B"
   ],
   "cols": [
    {
     "k": "int",
     "min": 1,
     "max": 9999999,
     "hint": "Employee Number can be 7 digits Max",
     "c": "B",
     "h": "Employee ID",
     "req": true,
     "ex": "1012"
    },
    {
     "k": "text",
     "min": 1,
     "max": 10,
     "hint": "Title can be 10 characters",
     "c": "C",
     "h": "Title",
     "req": true,
     "ex": "Mr"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Last Name can be 30 characters",
     "c": "D",
     "h": "Last Name",
     "req": true,
     "ex": "Thapa"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Middle Name can be 30 characters",
     "c": "E",
     "h": "Middle Name",
     "req": false,
     "ex": "Kumar"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "First Name can be 30 characters",
     "c": "F",
     "h": "First Name",
     "req": true,
     "ex": "Manoj"
    },
    {
     "k": "date",
     "hint": "Enter Employee Date of Birth",
     "c": "G",
     "h": "Date of Birth",
     "req": true,
     "ex": "1985-03-27"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Birth Place can be 30 characters",
     "c": "H",
     "h": "Birth Place",
     "req": false,
     "ex": "Nainital"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Father's Name can be 40 characters",
     "c": "I",
     "h": "Father Name",
     "req": false,
     "ex": "Ramesh Thapa"
    },
    {
     "k": "list",
     "opts": [
      "Male",
      "Female"
     ],
     "hint": "Select Gender from List",
     "c": "J",
     "h": "Gender",
     "req": true,
     "ex": "Male"
    },
    {
     "k": "list",
     "opts": [
      "Single",
      "Married"
     ],
     "hint": "Select Marital Status from List",
     "c": "K",
     "h": "Marital Status",
     "req": true,
     "ex": "Single"
    },
    {
     "k": "int",
     "min": 0,
     "max": 200,
     "hint": "Enter Height in CM",
     "c": "L",
     "h": "Height in CM",
     "req": false,
     "ex": "172"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 500,
     "hint": "Enter Weight in KGs",
     "c": "M",
     "h": "Weight in KG",
     "req": false,
     "ex": "67"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Nationality can be 30 characters",
     "c": "N",
     "h": "Nationality",
     "req": true,
     "ex": "Indian"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Religion can be 30 characters",
     "c": "O",
     "h": "Religion",
     "req": false,
     "ex": "Hindu"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Caste can be 40 characters",
     "c": "P",
     "h": "Caste",
     "req": false,
     "ex": ""
    },
    {
     "k": "list",
     "opts": [
      "N/A",
      "OBC",
      "MBC",
      "OC",
      "SC",
      "ST",
      "GEN"
     ],
     "hint": "Select Classification / Sub Caste From List",
     "c": "Q",
     "h": "Sub Caste",
     "req": false,
     "ex": "OBC"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Address 1 can be 30 characters",
     "c": "R",
     "h": "Residential Address 1",
     "req": true,
     "ex": "No 20, Jennifer St"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Address 2 can be 30 characters",
     "c": "S",
     "h": "Residential Address 2",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "City can be 30 characters",
     "c": "T",
     "h": "Residential City",
     "req": true,
     "ex": "Ranchi"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Sate can be 30 characters",
     "c": "U",
     "h": "Residential State",
     "req": true,
     "ex": "Jharkhand"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Country can be 30 characters",
     "c": "V",
     "h": "Residential Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "min": 1,
     "max": 15,
     "hint": "Pin Code can be 15 characters",
     "c": "W",
     "h": "Residential Pin Code",
     "req": true,
     "ex": "586932"
    },
    {
     "k": "text",
     "min": 1,
     "max": 15,
     "hint": "Telephone# can be 15 characters",
     "c": "X",
     "h": "Residential Telephone",
     "req": false,
     "ex": "253689"
    },
    {
     "k": "text",
     "min": 1,
     "max": 100,
     "hint": "Email ID can be 100 characters",
     "c": "Y",
     "h": "Residential Email ID",
     "req": false,
     "ex": "thapam@gmail.com",
     "email": true
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Mobile# can be 30 characters",
     "c": "Z",
     "h": "Residential Mobile",
     "req": true,
     "ex": "9857412251"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Address 1 can be 30 characters",
     "c": "AA",
     "h": "Permanent Address 1",
     "req": false,
     "ex": "Same"
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Address 2 can be 30 characters",
     "c": "AB",
     "h": "Permanent Address 2",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "City can be 30 characters",
     "c": "AC",
     "h": "Permanent City",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Sate can be 30 characters",
     "c": "AD",
     "h": "Permanent State",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 30,
     "hint": "Country can be 30 characters",
     "c": "AE",
     "h": "Permanent Country",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 15,
     "hint": "Pin Code can be 15 characters",
     "c": "AF",
     "h": "Permanent Pin Code",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 15,
     "hint": "Telephone# can be 15 characters",
     "c": "AG",
     "h": "Permanent Telephone",
     "req": false,
     "ex": ""
    },
    {
     "k": "text",
     "min": 1,
     "max": 100,
     "hint": "Email ID can be 100 characters",
     "c": "AH",
     "h": "Permanent Email ID",
     "req": false,
     "ex": "",
     "email": true
    },
    {
     "k": "text",
     "min": 1,
     "max": 100,
     "hint": "Additional Info can be 100 characters",
     "c": "AI",
     "h": "Additional Info",
     "req": false,
     "ex": "Applicant has good experience in Accounts"
    }
   ],
   "init": [],
   "hdr": 14,
   "start": 16
  },
  {
   "id": "employee_master_2",
   "n": 10,
   "sheet": "Employee Master 2",
   "file": "worksheets/sheet11.xml",
   "note": "Please update property specific Employee Master 2 Details",
   "max": 5001,
   "uniq": [],
   "cols": [
    {
     "k": "formula",
     "hint": "No Input Requied",
     "c": "B",
     "h": "Employee ID",
     "req": false,
     "ex": "1012"
    },
    {
     "k": "formula",
     "hint": "No Input Required",
     "c": "C",
     "h": "Employee Name",
     "req": false,
     "ex": "Mr Thapa Kumar Manoj"
    },
    {
     "k": "date",
     "hint": "Enter Employee Date of Joining",
     "c": "D",
     "h": "Date of Joining",
     "req": true,
     "ex": "2011-05-01"
    },
    {
     "k": "list",
     "opts": [
      "Yes",
      "No"
     ],
     "hint": "Select Yes or No",
     "c": "E",
     "h": "On Contract",
     "req": true,
     "ex": "Yes"
    },
    {
     "k": "date",
     "hint": "Enter Employee Date of Probabtion",
     "c": "F",
     "h": "Date of Probation",
     "req": false,
     "ex": "2011-05-01"
    },
    {
     "k": "date",
     "hint": "Enter Employee Date of Confirmation",
     "c": "G",
     "h": "Date of Confirmation",
     "req": false,
     "ex": "2011-05-01"
    },
    {
     "k": "list",
     "opts": [
      "Cash",
      "Bank",
      "Draft",
      "Transfer"
     ],
     "hint": "Select Mode of Payment from List",
     "c": "H",
     "h": "Pay Mode",
     "req": true,
     "ex": "Cash"
    },
    {
     "k": "list",
     "ref": [
      "bank_definition",
      "C"
     ],
     "hint": "Select Bank from List",
     "c": "I",
     "h": "Bank Name",
     "req": false,
     "ex": "Federal Bank"
    },
    {
     "k": "list",
     "ref": [
      "branch_code_definition",
      "E"
     ],
     "hint": "Select Branch Name from List",
     "c": "J",
     "h": "Branch Name",
     "req": false,
     "ex": "RT Nagar Branch"
    },
    {
     "k": "text",
     "max": 40,
     "hint": "Account# can be 40 Characters",
     "c": "K",
     "h": "Account#",
     "req": false,
     "ex": "30315269752"
    },
    {
     "k": "list",
     "opts": [
      "A +ve",
      "A -ve",
      "AB +ve",
      "AB -ve",
      "B +ve",
      "B -ve",
      "O +ve",
      "O -ve"
     ],
     "hint": "Blood Group should be selected from List",
     "c": "L",
     "h": "Blood Group",
     "req": false,
     "ex": "A+"
    }
   ],
   "init": [],
   "hdr": 14,
   "start": 16,
   "link": {
    "to": "employee_master_1",
    "show": [
     "B",
     "F",
     "D"
    ],
    "fml": {
     "B": "'Employee Master 1'!B{r}",
     "C": "CONCATENATE('Employee Master 1'!C{r},\" \",'Employee Master 1'!D{r},\" \",'Employee Master 1'!E{r},\" \",'Employee Master 1'!F{r})"
    },
    "calc": {
     "B": [
      "B"
     ],
     "C": [
      "C",
      "D",
      "E",
      "F"
     ]
    }
   }
  },
  {
   "id": "employee_master_3",
   "n": 11,
   "sheet": "Employee Master 3",
   "file": "worksheets/sheet12.xml",
   "note": "Please update property specific Employee Master 3 Details",
   "max": 5001,
   "uniq": [],
   "cols": [
    {
     "k": "formula",
     "hint": "No Input Requied",
     "c": "D",
     "h": "Employee ID",
     "req": false,
     "ex": "1012"
    },
    {
     "k": "formula",
     "hint": "No Input Required",
     "c": "E",
     "h": "Employee Name",
     "req": false,
     "ex": "Mr Thapa Kumar Manoj"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Designation Can be 30 Characters",
     "c": "F",
     "h": "Designation",
     "req": true,
     "ex": "Manager"
    },
    {
     "k": "list",
     "ref": [
      "grade_definition",
      "L"
     ],
     "hint": "Grade can be selected from List",
     "c": "G",
     "h": "Grade",
     "req": true,
     "ex": "Grade 1"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Department Can be 30 Characters",
     "c": "H",
     "h": "Department",
     "req": true,
     "ex": "Front Office"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Cost Center Can be 30 Characters",
     "c": "I",
     "h": "Cost Center",
     "req": true,
     "ex": "Reservations"
    },
    {
     "k": "list",
     "ref": [
      "category_code_definition",
      "D"
     ],
     "hint": "Category can be selected from List",
     "c": "J",
     "h": "Category",
     "req": true,
     "ex": "Manager"
    }
   ],
   "init": [],
   "hdr": 14,
   "start": 16,
   "link": {
    "to": "employee_master_1",
    "show": [
     "B",
     "F",
     "D"
    ],
    "fml": {
     "D": "'Employee Master 1'!B{r}",
     "E": "CONCATENATE('Employee Master 1'!C{r},\" \",'Employee Master 1'!D{r},\" \",'Employee Master 1'!E{r},\" \",'Employee Master 1'!F{r})"
    },
    "calc": {
     "D": [
      "B"
     ],
     "E": [
      "C",
      "D",
      "E",
      "F"
     ]
    }
   }
  },
  {
   "id": "employee_master_4",
   "n": 12,
   "sheet": "Employee Master 4",
   "file": "worksheets/sheet13.xml",
   "note": "Please update property specific Employee Master 4 Details",
   "max": 10010,
   "uniq": [
    [
     "L",
     "N"
    ]
   ],
   "cols": [
    {
     "k": "list",
     "ref": [
      "employee_master_1",
      "B"
     ],
     "hint": "Enter Employee ID or Select from List",
     "c": "L",
     "h": "Employee Code",
     "req": true,
     "ex": "1012"
    },
    {
     "k": "formula",
     "hint": "No Input Field",
     "c": "M",
     "h": "Employee Name",
     "req": false,
     "ex": "Mr Thapa Kumar Manoj",
     "lk": {
      "src": "L",
      "mod": "employee_master_1",
      "key": "B",
      "ret": [
       "C",
       "D",
       "E",
       "F"
      ]
     }
    },
    {
     "k": "list",
     "ref": [
      "ed_code_definition",
      "N"
     ],
     "hint": "Select ED Code/Name from List",
     "c": "N",
     "h": "ED Code",
     "req": true,
     "ex": "BAS"
    },
    {
     "k": "dec",
     "min": 0,
     "hint": "Enter Amount",
     "c": "O",
     "h": "Fixed Amount",
     "req": true,
     "ex": "15600"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  }
 ],
 "optional": [],
 "toc": [],
 "suite": "hr",
 "meta": {
  "title": "HR & PAYROLL",
  "file": "HR_Payroll",
  "key": "ids_hr_draft_v1",
  "nice": "HR & Payroll"
 },
 "side": {
  "branch_code_definition": "Branch Codes",
  "ed_code_definition": "ED Codes",
  "attendance_code_definition": "Attendance Codes",
  "property_attendance_defn": "Property Attendance",
  "category_code_definition": "Category Codes",
  "employee_master_1": "Employee Master 1 (Personal)",
  "employee_master_2": "Employee Master 2 (Joining & Pay)",
  "employee_master_3": "Employee Master 3 (Job)",
  "employee_master_4": "Employee Master 4 (ED Amounts)"
 },
 "info": {
  "employee_master_2": "One row appears for every employee you entered on Employee Master 1. Fill in joining and pay details.",
  "employee_master_3": "One row appears for every employee you entered on Employee Master 1. Fill in the job details.",
  "employee_master_4": "Choose the employee and the earning / deduction code, then enter the fixed amount. An employee can have many rows."
 }
};
window.HR_CONFIG = window.IDS_CONFIG;
