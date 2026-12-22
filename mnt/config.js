window.IDS_CONFIG={
 "modules": [
  {
   "id": "locations",
   "n": 1,
   "sheet": "Define Locations",
   "file": "worksheets/sheet2.xml",
   "note": "Please update your property specific Location Details. Code can be 6 Characters Max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 6,
     "hint": "Code can be 6 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "1F"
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
     "max": 10,
     "hint": "Short Name can be 10 characters",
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
   "id": "equipment_category",
   "n": 2,
   "sheet": "Define Equipment Category",
   "file": "worksheets/sheet3.xml",
   "note": "Please update your property specific Equipment Category Details. Code can be 3 characters max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "ELC"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "L",
     "h": "Long Name",
     "req": true,
     "ex": "Electricals"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Eletricals"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "cost_category",
   "n": 3,
   "sheet": "Define Cost Category",
   "file": "worksheets/sheet4.xml",
   "note": "Please update your property specific Cost Category Details. Code can be 3 characters max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "SPR"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "L",
     "h": "Long Name",
     "req": true,
     "ex": "Spare Parts Purchase"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Spar Parts"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "shifts",
   "n": 4,
   "sheet": "Define Shifts",
   "file": "worksheets/sheet5.xml",
   "note": "Please update your property specific Shift Details. Code can be 3 characters max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
   "uniq": [
    "N",
    "O"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "N",
     "h": "Code",
     "req": true,
     "ex": "1ST"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "O",
     "h": "Long Name",
     "req": true,
     "ex": "First Shift"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "P",
     "h": "Short Name",
     "req": true,
     "ex": "First Shift"
    },
    {
     "k": "time",
     "hint": "Enter Shift Start Time",
     "c": "Q",
     "h": "Start Time",
     "req": true,
     "ex": "07:00"
    },
    {
     "k": "time",
     "hint": "Enter Shift End Time",
     "c": "R",
     "h": "End Time",
     "req": true,
     "ex": "15:00"
    },
    {
     "k": "int",
     "min": 0,
     "max": 100,
     "hint": "Enter Shift Order / Sequence",
     "c": "S",
     "h": "Order",
     "req": true,
     "ex": "1"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "service_types",
   "n": 5,
   "sheet": "Define Service Types",
   "file": "worksheets/sheet6.xml",
   "note": "Please update your property specific Service Type Details. Code can be 3 characters max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "OVH"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "L",
     "h": "Long Name",
     "req": true,
     "ex": "Overhauling"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Ovrhauling"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "service_rhythms",
   "n": 6,
   "sheet": "Define Service Rhythms",
   "file": "worksheets/sheet7.xml",
   "note": "Please update your property specific Service Rhythm Details. Code can be 3 characters max, Long Name can be 30 characters max , Short name can be 10 characters max and Days should be numeric.",
   "max": 194,
   "uniq": [
    "L",
    "M"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "L",
     "h": "Code",
     "req": true,
     "ex": "DLY"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "M",
     "h": "Long Name",
     "req": true,
     "ex": "Daily"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "N",
     "h": "Short Name",
     "req": true,
     "ex": "Daily"
    },
    {
     "k": "int",
     "min": 0,
     "max": 100,
     "hint": "Enter No of Days taken for a Service",
     "c": "O",
     "h": "Days",
     "req": true,
     "ex": "1"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "skills",
   "n": 7,
   "sheet": "Define Skills",
   "file": "worksheets/sheet8.xml",
   "note": "Please update your property specific Skill Details. Code can be 3 characters max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
   "uniq": [
    "K",
    "L"
   ],
   "cols": [
    {
     "k": "text",
     "max": 3,
     "hint": "Code can be 3 characters",
     "c": "K",
     "h": "Code",
     "req": true,
     "ex": "PLB"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "L",
     "h": "Long Name",
     "req": true,
     "ex": "Plumbing"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "M",
     "h": "Short Name",
     "req": true,
     "ex": "Plumbing"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "employees",
   "n": 8,
   "sheet": "Define Employees",
   "file": "worksheets/sheet9.xml",
   "note": "Please update your property specific Maintenance Employee Details. Employee Number should be numeric, Name can be 30 characters max , Designation can be 30 characters max and Skill should be selected from Drop Down List.",
   "max": 194,
   "uniq": [
    "L"
   ],
   "cols": [
    {
     "k": "int",
     "min": 0,
     "max": 9999999,
     "hint": "Enter Employee Number",
     "c": "L",
     "h": "Employee Number",
     "req": true,
     "ex": "124"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Employee Name can be 30 characters",
     "c": "M",
     "h": "Employee Name",
     "req": true,
     "ex": "John Bush"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Designation can be 30 characters",
     "c": "N",
     "h": "Designation",
     "req": true,
     "ex": "Eng Assistant"
    },
    {
     "k": "list",
     "ref": [
      "skills",
      "L"
     ],
     "hint": "Select Skil from List",
     "c": "O",
     "h": "Skill",
     "req": true,
     "ex": "Plumber"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "complaint_priorities",
   "n": 9,
   "sheet": "Def Complaint Priorities",
   "file": "worksheets/sheet10.xml",
   "note": "Please update your property specific Complaint Priority Details. Code can be 3 characters max, Long Name can be 30 characters max, Short name can be 10 characters max, Priority Order should be numeric and Cell should be formatted with required Color.",
   "max": 194,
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
     "ex": "NOR"
    },
    {
     "k": "text",
     "min": 3,
     "max": 30,
     "hint": "Long Name can be 30 characters",
     "c": "N",
     "h": "Long Name",
     "req": true,
     "ex": "Normal"
    },
    {
     "k": "text",
     "min": 3,
     "max": 10,
     "hint": "Short Name can be 10 characters",
     "c": "O",
     "h": "Short Name",
     "req": true,
     "ex": "Normal"
    },
    {
     "k": "int",
     "min": 0,
     "max": 99,
     "hint": "Enter Priority Value",
     "c": "P",
     "h": "Priority Order",
     "req": true,
     "ex": "4",
     "gen": true
    },
    {
     "k": "color",
     "hint": "Format the Cell with required color as per Priority",
     "c": "Q",
     "h": "Color",
     "req": true,
     "ex": ""
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "complaint_types",
   "n": 10,
   "sheet": "Complaint Types",
   "file": "worksheets/sheet11.xml",
   "note": "Please update your property specific Skill Details. Code can be 3 characters max, Long Name can be 30 characters max and Short name can be 10 characters max",
   "max": 194,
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
     "h": "Sl No",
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
     "ex": "AC Complaints"
    }
   ],
   "init": [],
   "hdr": 5,
   "start": 7
  },
  {
   "id": "equipment_master",
   "n": 11,
   "sheet": "Equipment Master",
   "file": "worksheets/sheet12.xml",
   "note": "Please update property specific Equipment Master Details in Input Table Area. Equipment Category & Location should be selected from Drop Down List. Code can be 8 characters & Room No can be 6 characters. Name, Manufacturer, Model No, serial No, Vendor Name, City & Country can be 30 characters max. Address can be 200 characters max & remarks can be 60 characters max. Currency should be 3 characters.",
   "max": 4981,
   "uniq": [
    "B"
   ],
   "cols": [
    {
     "k": "text",
     "max": 8,
     "hint": "Enter Unique Equipment Code",
     "c": "B",
     "h": "Code",
     "req": true,
     "ex": "GEN01"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Name can be upto 30 characters",
     "c": "C",
     "h": "Name",
     "req": true,
     "ex": "Generator"
    },
    {
     "k": "list",
     "ref": [
      "equipment_category",
      "L"
     ],
     "hint": "Select Category from List",
     "c": "D",
     "h": "Category",
     "req": true,
     "ex": "Electricals"
    },
    {
     "k": "list",
     "ref": [
      "locations",
      "L"
     ],
     "hint": "Select Location from List",
     "c": "E",
     "h": "Location",
     "req": true,
     "ex": "Ground Floor"
    },
    {
     "k": "text",
     "max": 6,
     "hint": "Enter Room No if Equipment Placed in a Room",
     "c": "F",
     "h": "Room No",
     "req": true,
     "ex": ""
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Manufacturer Name (30 Characters Max)",
     "c": "G",
     "h": "Manufacturer",
     "req": true,
     "ex": "Generac"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Make / Model No can be 30 characters",
     "c": "H",
     "h": "Make Model No",
     "req": true,
     "ex": "ABU8734V"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Equipment Serial Number",
     "c": "I",
     "h": "Serial No",
     "req": true,
     "ex": "34253534"
    },
    {
     "k": "date",
     "hint": "Enter Equipment Installation Date",
     "c": "J",
     "h": "Instalaltion Date",
     "req": true,
     "ex": "1979-07-25"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Vendor Name from whom Equipment purchased",
     "c": "K",
     "h": "Vendor Name",
     "req": true,
     "ex": "Elec Home Suppliers"
    },
    {
     "k": "text",
     "max": 200,
     "hint": "Enter Vendor Address",
     "c": "L",
     "h": "Address",
     "req": true,
     "ex": "MG Road"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Vendor City",
     "c": "M",
     "h": "City",
     "req": true,
     "ex": "Bangalore"
    },
    {
     "k": "text",
     "max": 30,
     "hint": "Enter Vendor Country",
     "c": "N",
     "h": "Country",
     "req": true,
     "ex": "India"
    },
    {
     "k": "text",
     "min": 3,
     "max": 3,
     "hint": "Enter Currency Code",
     "c": "O",
     "h": "Currency",
     "req": true,
     "ex": "INR"
    },
    {
     "k": "dec",
     "min": 0,
     "max": 9999999999,
     "hint": "Enter Equipment Value",
     "c": "P",
     "h": "Value",
     "req": true,
     "ex": "2367983"
    },
    {
     "k": "text",
     "max": 60,
     "hint": "Enter Equipment Maintenace, Installation and other Instructions",
     "c": "Q",
     "h": "Remarks",
     "req": true,
     "ex": "Maintenance to be done every month"
    }
   ],
   "init": [],
   "hdr": 14,
   "start": 16
  }
 ],
 "optional": [],
 "toc": [],
 "suite": "mnt",
 "meta": {
  "title": "MAINTENANCE MANAGEMENT",
  "file": "Maintenance_Management",
  "key": "ids_mnt_draft_v1",
  "nice": "Maintenance Management"
 },
 "side": {},
 "info": {}
};
