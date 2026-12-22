import type { RelationalFieldKind } from "../relational-schema.js";

export interface HrField {
  key: string;
  column: string;
  kind: RelationalFieldKind;
  required: boolean;
  maxLength?: number;
  precision?: number;
  scale?: number;
  minLength?: number;
  min?: number;
  max?: number;
  choices?: readonly string[];
}

export interface HrReference {
  field: string;
  screen: string;
  key: string;
}

export interface HrScreen {
  model: string;
  table: string;
  primaryKey: string[];
  displayName: string;
  maxRows: number;
  fields: HrField[];
  unique: string[][];
  references?: HrReference[];
}

function snakeCase(value: string): string {
  return value
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Za-z])([0-9])/g, "$1_$2")
    .toLowerCase();
}

function text(key: string, maxLength: number, required = false, minLength?: number): HrField {
  return { key, column: snakeCase(key), kind: "string", required, maxLength, minLength };
}

function integer(key: string, required = false, min?: number, max?: number): HrField {
  return { key, column: snakeCase(key), kind: "int", required, min, max };
}

function decimal(
  key: string,
  required = false,
  min?: number,
  max?: number,
  precision = 18,
  scale = 2
): HrField {
  return { key, column: snakeCase(key), kind: "decimal", required, min, max, precision, scale };
}

function date(key: string, required = false): HrField {
  return { key, column: snakeCase(key), kind: "date", required };
}

function choice(key: string, choices: readonly string[], required = false): HrField {
  return { key, column: snakeCase(key), kind: "string", required, maxLength: 30, choices };
}

export const HR_SCHEMA: Record<string, HrScreen> = {
  bank_definition: {
    model: "HrBankDefinitions",
    table: "hr_bank_definitions",
    primaryKey: ["Code"],
    displayName: "Bank Definition",
    maxRows: 85,
    unique: [["Code"], ["Name"]],
    fields: [
      text("Code", 3, true),
      text("Name", 30, true, 3),
      text("ShortName", 10, true, 3),
      text("Address1", 30, true, 3),
      text("Address2", 30),
      text("City", 30, true),
      text("State", 30, true),
      text("ZipCode", 30, true),
      text("Country", 30, true),
      text("Telephone1", 15, true),
      text("Telephone2", 15),
      text("Fax", 30),
      text("Email", 200)
    ]
  },
  branch_code_definition: {
    model: "HrBranchCodeDefinitions",
    table: "hr_branch_code_definitions",
    primaryKey: ["BankCode", "BranchCode"],
    displayName: "Branch Code Definition",
    maxRows: 84,
    unique: [["BankCode", "BranchCode"]],
    references: [{ field: "BankCode", screen: "bank_definition", key: "Code" }],
    fields: [
      text("BankCode", 3, true),
      text("BranchCode", 3, true),
      text("BranchName", 30, true, 3),
      text("ShortName", 10, true, 3),
      text("Address1", 30, true, 3),
      text("Address2", 30),
      text("City", 30, true),
      text("State", 30, true),
      text("ZipCode", 30, true),
      text("Country", 30, true),
      text("Telephone1", 15, true),
      text("Telephone2", 15),
      text("Fax", 30),
      text("Email", 200)
    ]
  },
  language_definition: {
    model: "HrLanguageDefinitions",
    table: "hr_language_definitions",
    primaryKey: ["Code"],
    displayName: "Language Definition",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  grade_definition: {
    model: "HrGradeDefinitions",
    table: "hr_grade_definitions",
    primaryKey: ["Code"],
    displayName: "Grade Definition",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  ed_code_definition: {
    model: "HrEdCodeDefinitions",
    table: "hr_ed_code_definitions",
    primaryKey: ["Code"],
    displayName: "ED Code Definition",
    maxRows: 94,
    unique: [["Code"], ["Name"]],
    fields: [
      text("Code", 3, true),
      text("Name", 30, true, 3),
      text("ShortName", 10, true, 3),
      choice("EDType", ["Earning", "Regular Deduction", "Loan Deduction", "Number Deduction", "Temporary", "Cumulative YTD", "Provision"], true),
      integer("PrintSequence", true, 0, 1000),
      text("Employer", 20)
    ]
  },
  attendance_code_definition: {
    model: "HrAttendanceCodeDefinitions",
    table: "hr_attendance_code_definitions",
    primaryKey: ["Code"],
    displayName: "Attendance Code Definition",
    maxRows: 194,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  property_attendance_defn: {
    model: "HrPropertyAttendanceDefinitions",
    table: "hr_property_attendance_definitions",
    primaryKey: ["Code"],
    displayName: "Property Attendance Defn",
    maxRows: 194,
    unique: [["Code"]],
    references: [{ field: "Code", screen: "attendance_code_definition", key: "Code" }],
    fields: [
      text("Code", 3, true),
      choice("LeaveCode", ["Yes", "No"], true),
      choice("ConsiderPaidDays", ["Yes", "No"], true),
      choice("HourlyFlag", ["Yes", "No"], true),
      choice("IsItWorkday", ["Yes", "No"], true)
    ]
  },
  category_code_definition: {
    model: "HrCategoryCodeDefinitions",
    table: "hr_category_code_definitions",
    primaryKey: ["CategoryCode"],
    displayName: "Category Code Definition",
    maxRows: 84,
    unique: [["CategoryCode"], ["Name"]],
    fields: [
      text("CategoryCode", 10, true, 3),
      choice("CalculationMethod", ["Daily", "Weekly", "Fortnight", "Monthly"], true),
      text("Name", 30, true, 3),
      text("ShortName", 10, true, 3),
      decimal("TakeHome", true, 0, 100, 5),
      decimal("WorkHours", true, 0, 100, 5),
      choice("RoundOffType", ["None", "Nearer", "Higher", "Lower"], true),
      decimal("RoundOffAmount", true, 0, 100, 5)
    ]
  },
  employee_master_1: {
    model: "HrEmployeeMaster1",
    table: "hr_employee_master1",
    primaryKey: ["EmployeeID"],
    displayName: "Employee Master 1",
    maxRows: 5001,
    unique: [["EmployeeID"]],
    fields: [
      integer("EmployeeID", true, 1, 9999999),
      text("Title", 10, true, 1),
      text("LastName", 30, true, 1),
      text("MiddleName", 30),
      text("FirstName", 30, true, 1),
      date("DateOfBirth", true),
      text("BirthPlace", 30),
      text("FatherName", 40),
      choice("Gender", ["Male", "Female"], true),
      choice("MaritalStatus", ["Single", "Married"], true),
      integer("HeightInCM", false, 0, 200),
      decimal("WeightInKG", false, 0, 500, 8),
      text("Nationality", 30, true),
      text("Religion", 30),
      text("Caste", 40),
      choice("SubCaste", ["N/A", "OBC", "MBC", "OC", "SC", "ST", "GEN"]),
      text("ResidentialAddress1", 30, true, 1),
      text("ResidentialAddress2", 30, false, 1),
      text("ResidentialCity", 30, true, 1),
      text("ResidentialState", 30, true, 1),
      text("ResidentialCountry", 30, true, 1),
      text("ResidentialPinCode", 15, true, 1),
      text("ResidentialTelephone", 15, false, 1),
      text("ResidentialEmailID", 100, false, 1),
      text("ResidentialMobile", 30, true, 1),
      text("PermanentAddress1", 30, false, 1),
      text("PermanentAddress2", 30, false, 1),
      text("PermanentCity", 30, false, 1),
      text("PermanentState", 30, false, 1),
      text("PermanentCountry", 30, false, 1),
      text("PermanentPinCode", 15, false, 1),
      text("PermanentTelephone", 15, false, 1),
      text("PermanentEmailID", 100, false, 1),
      text("AdditionalInfo", 100, false, 1)
    ]
  },
  employee_master_2: {
    model: "HrEmployeeMaster2",
    table: "hr_employee_master2",
    primaryKey: ["EmployeeID"],
    displayName: "Employee Master 2",
    maxRows: 5001,
    unique: [["EmployeeID"]],
    references: [
      { field: "EmployeeID", screen: "employee_master_1", key: "EmployeeID" },
      { field: "BankName", screen: "bank_definition", key: "Name" },
      { field: "BranchName", screen: "branch_code_definition", key: "BranchName" }
    ],
    fields: [
      integer("EmployeeID", true, 1, 9999999),
      date("DateOfJoining", true),
      choice("OnContract", ["Yes", "No"], true),
      date("DateOfProbation"),
      date("DateOfConfirmation"),
      choice("PayMode", ["Cash", "Bank", "Draft", "Transfer"], true),
      text("BankName", 30),
      text("BranchName", 30),
      text("Account", 40),
      choice("BloodGroup", ["A +ve", "A -ve", "AB +ve", "AB -ve", "B +ve", "B -ve", "O +ve", "O -ve"])
    ]
  },
  employee_master_3: {
    model: "HrEmployeeMaster3",
    table: "hr_employee_master3",
    primaryKey: ["EmployeeID"],
    displayName: "Employee Master 3",
    maxRows: 5001,
    unique: [["EmployeeID"]],
    references: [
      { field: "EmployeeID", screen: "employee_master_1", key: "EmployeeID" },
      { field: "Grade", screen: "grade_definition", key: "Description" },
      { field: "Category", screen: "category_code_definition", key: "Name" }
    ],
    fields: [
      integer("EmployeeID", true, 1, 9999999),
      text("Designation", 30, true, 3),
      text("Grade", 30, true),
      text("Department", 30, true, 3),
      text("CostCenter", 30, true, 3),
      text("Category", 30, true)
    ]
  },
  employee_master_4: {
    model: "HrEmployeeMaster4",
    table: "hr_employee_master4",
    primaryKey: ["EmployeeCode", "EDCode"],
    displayName: "Employee Master 4",
    maxRows: 10010,
    unique: [["EmployeeCode", "EDCode"]],
    references: [
      { field: "EmployeeCode", screen: "employee_master_1", key: "EmployeeID" },
      { field: "EDCode", screen: "ed_code_definition", key: "Code" }
    ],
    fields: [
      integer("EmployeeCode", true, 1, 9999999),
      text("EDCode", 3, true),
      decimal("FixedAmount", true, 0)
    ]
  }
};

export const HR_SCREEN_ORDER = Object.keys(HR_SCHEMA);
