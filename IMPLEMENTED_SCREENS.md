# Implemented screens

## General Setup

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Property Details | Mandatory | 1 |
| 2 | Auto Email Credentials | Optional | 1 |
| 3 | Departments | Mandatory | 200 |
| 4 | Cost Centers | Mandatory | 200 |
| 5 | Designations | Mandatory | 1000 |
| 6 | Unit of Measurement | Optional | 1000 |
| 7 | Reason Codes | Mandatory | 500 |
| 8 | Currencies | Mandatory | 90 |
| 9 | Exchange Rates | Optional | 100 |
| 10 | Tax Codes | Optional | 26 |
| 11 | Tax Structures | Optional | 50 |
| 12 | Setup Credit Cards | Optional | 30 |
| 13 | Religions | Mandatory | 30 |
| 14 | Occupations | Mandatory | 30 |
| 15 | UPI Mode | Optional | 190 |
| 16 | User Creation 1 | Optional | 100 |
| 17 | User Creation 2 | Optional | 100 |

General Setup supports property-scoped relational server persistence, full-module save/load, and per-screen Save and Next. The tax-rate columns in Tax Structures are stored as typed child rows referencing Tax Codes; browser drafts remain available.

## POS

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Setup Outlets | Mandatory | 33 |
| 2 | Outlet Sessions | Mandatory | 25 |
| 3 | Outlet Order Types | Mandatory | 25 |
| 4 | Link Outlet Sessions | Mandatory | 194 |
| 5 | Link Outlet Order Types | Mandatory | 194 |
| 6 | Departments for NC | Mandatory | 25 |
| 7 | Menu Groups | Mandatory | 294 |
| 8 | Servers or Stewards | Mandatory | 94 |
| 9 | Touch Screen Groups | Mandatory | 294 |
| 10 | Restaurant Table Master | Mandatory | 25 |
| 11 | Kitchens | Mandatory | 25 |
| 12 | Open Item Definition | Optional | 25 |
| 13 | Menu Master | Mandatory | 4981 |
| 14 | Group Modifiers | Optional | 25 |
| 15 | Modifier Master | Optional | 194 |
| 16 | Link Items Groups | Optional | 194 |

## Accounts Receivables

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Company Types | Optional | 44 |
| 2 | Aging Details | Optional | 44 |
| 3 | Collection Executives | Optional | 44 |
| 4 | Company Profile | Optional | 5000 |
| 5 | Opening Balance | Optional | 5000 |

## Financial Management

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Main Heads | Mandatory | 94 |
| 2 | Sub Heads | Mandatory | 494 |
| 3 | Chart of Accounts | Mandatory | 4980 |
| 4 | Sub Ledger | Optional | 4983 |
| 5 | Transaction Types | Optional | 77 |

## Housekeeping & Laundry

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | House Keeping Staff | Mandatory | 42 |
| 2 | Laundry Service Types | Mandatory | 194 |
| 3 | Laundry Rate Types | Mandatory | 194 |
| 4 | Laundry Item Master | Mandatory | 972 |
| 5 | Laundry Rate Master | Mandatory | 4978 |

## Banquets

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Banquet Block Reasons | Mandatory | 55 |
| 2 | Floor | Mandatory | 194 |
| 3 | Item Type | Mandatory | 195 |
| 4 | POS Menu Groups | Mandatory | 294 |
| 5 | Reservation Status | Mandatory | 195 |
| 6 | Banquet Menu Groups | Mandatory | 195 |
| 7 | Category | Optional | 195 |
| 8 | Sub Category | Optional | 495 |
| 9 | Equipment Master | Optional | 581 |
| 10 | Associated Room | Optional | 581 |
| 11 | Function Room Features | Mandatory | 195 |
| 12 | Function Room Setup Style | Mandatory | 594 |
| 13 | Cancellation Policy | Mandatory | 594 |
| 14 | Function Room 1 | Mandatory | 582 |
| 15 | Function Room 2 | Mandatory | 195 |
| 16 | Function Room 3 | Mandatory | 195 |
| 17 | Function Room 4 | Mandatory | 195 |
| 18 | Event Types | Mandatory | 195 |
| 19 | Banquet Menu Master | Optional | 4982 |
| 20 | Item Classification | Optional | 4982 |
| 21 | Service Managers | Mandatory | 32 |

## Materials Management

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Stores Creation | Mandatory | 481 |
| 2 | Item Groups | Mandatory | 494 |
| 3 | Item Locations | Mandatory | 294 |
| 4 | Inventory Master | Mandatory | 4980 |
| 5 | Terms of Payment | Mandatory | 294 |
| 6 | Vendor Master | Optional | 4984 |

Materials Management now supports property-scoped relational server persistence, full-module save/load, per-screen Save and Next, and server-side validation of item-group codes, stores, supplier codes, and references. Browser drafts remain available.

## HR & Payroll

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Bank Definition | Mandatory | 85 |
| 2 | Branch Code Definition | Mandatory | 84 |
| 3 | Language Definition | Mandatory | 25 |
| 4 | Grade Definition | Mandatory | 25 |
| 5 | ED Code Definition | Mandatory | 94 |
| 6 | Attendance Code Definition | Mandatory | 194 |
| 7 | Property Attendance Defn | Mandatory | 194 |
| 8 | Category Code Definition | Mandatory | 84 |
| 9 | Employee Master 1 | Mandatory | 5001 |
| 10 | Employee Master 2 | Mandatory | 5001 |
| 11 | Employee Master 3 | Mandatory | 5001 |
| 12 | Employee Master 4 | Mandatory | 10010 |

## Maintenance Management

| # | Worksheet | Mandatory / Optional | Max rows |
|---|---|---|---|
| 1 | Define Locations | Mandatory | 194 |
| 2 | Define Equipment Category | Mandatory | 194 |
| 3 | Define Cost Category | Mandatory | 194 |
| 4 | Define Shifts | Mandatory | 194 |
| 5 | Define Service Types | Mandatory | 194 |
| 6 | Define Service Rhythms | Mandatory | 194 |
| 7 | Define Skills | Mandatory | 194 |
| 8 | Define Employees | Mandatory | 194 |
| 9 | Def Complaint Priorities | Mandatory | 194 |
| 10 | Complaint Types | Mandatory | 194 |
| 11 | Equipment Master | Mandatory | 4981 |

## Front Office

Approved 26-screen build, including Room Master with Quick Add Multiple Rooms; screen definitions remain intact.

Front Office supports property-scoped server save/load and per-screen Save and Next. Each screen is validated before saving, the final action is Save this table, and stale revisions are rejected.

(Order on the dashboard: General Setup, Front Office, POS, Accounts Receivables, Financial Management, Housekeeping & Laundry, Banquets, Materials Management, HR & Payroll, Maintenance Management.)
