# Fortune Next – Field Mapping (generated from the shipped config files)

Each table lists the worksheet, the Excel column, header, type, required flag and limits used by the entry screen. Source of truth is the supplied IDS Shell workbook.

# General Setup

## 1. Property Details

Rows: 1 (mandatory) · Unique key: -

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Property Code | text | Yes | 3 | 3 |  |
| K | Property Name | text | Yes | 3 | 30 |  |
| K | Short Name | text | Yes | 3 | 10 |  |
| K | Address Line 1 | text | Yes | 3 | 40 |  |
| K | Address Line 2 | text |  |  | 40 |  |
| K | Address Line 3 | text |  |  | 40 |  |
| K | City | text | Yes |  | 30 |  |
| K | State | text | Yes |  | 30 |  |
| K | Country | text | Yes |  | 30 |  |
| K | Zip Code | text |  |  | 30 |  |
| K | Telephone No | text |  |  | 40 |  |
| K | Email ID | text |  |  | 100 |  |
| K | Web Address | text |  |  | 40 |  |
| K | GST Number | text |  |  | 30 |  |
| K | PAN Number | text |  |  | 30 |  |
| K | TIN Number | text |  |  | 30 |  |
| K | CIN Number | text |  |  | 30 |  |

## 2. Auto Email Credentials

Rows: 1 (optional) · Unique key: -

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Email ID | text | Yes |  |  |  |
| K | Password | text | Yes |  |  |  |
| K | SMTP Address | text | Yes |  |  |  |
| K | Port Number | int | Yes | 1 | 65535 |  |
| K | SSL (True / False) | list | Yes |  |  | 2 values |

## 3. Departments

Rows: 200 (mandatory) · Unique key: N, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Description | text | Yes | 3 | 30 |  |
| N | Code | int | Yes | 0 | 9999 |  |
| O | Short Name | text | Yes | 3 | 10 |  |

## 4. Cost Centers

Rows: 200 (mandatory) · Unique key: N, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Description | text | Yes | 3 | 30 |  |
| N | Code | int | Yes | 0 | 9999 |  |
| O | Short Name | text | Yes | 3 | 10 |  |

## 5. Designations

Rows: 1000 (mandatory) · Unique key: M, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Code | text | Yes |  | 3 |  |
| N | Description | text | Yes | 3 | 30 |  |
| O | Short Name | text | Yes | 3 | 10 |  |
| P | Type | list | Yes |  |  | 3 values |

## 6. Unit of Measurement

Rows: 1000 (optional) · Unique key: O, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Name | text | Yes | 3 | 30 |  |
| O | Code | text | Yes |  | 3 |  |

## 7. Reason Codes

Rows: 500 (mandatory) · Unique key: M,N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Module | list | Yes |  |  | 9 values |
| N | Code | text | Yes |  | 3 |  |
| O | Description | text | Yes | 3 | 30 |  |

## 8. Currencies

Rows: 90 (mandatory) · Unique key: E, F

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| E | Currency Code | text | Yes | 3 | 3 |  |
| F | Name | text | Yes | 3 | 30 |  |
| G | Short Name | text | Yes | 3 | 10 |  |
| H | Type | list | Yes |  |  | 2 values |
| I | Local / Foreign | list | Yes |  |  | 2 values |
| J | Standard Rate | dec | Yes | 0 | 999999999.99 |  |
| K | Million / Lakh | list | Yes |  |  | 2 values |
| L | Text before Decimal | text | Yes |  | 20 |  |
| M | Text after Decimal | text | Yes |  | 20 |  |
| N | Decimal Length | int | Yes | 0 | 9 |  |

## 9. Exchange Rates

Rows: 100 (optional) · Unique key: O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| O | Currency Code | combo | Yes | 3 | 3 | ref currencies,E |
| P | Exchange Rate | dec | Yes | 0 |  |  |

## 10. Tax Codes

Rows: 26 (optional) · Unique key: O, P

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| O | Tax Code | text | Yes |  | 3 |  |
| P | Name | text | Yes | 3 | 30 |  |
| Q | Short Name | text | Yes | 3 | 10 |  |
| R | FOM | list | Yes |  |  | 2 values |
| S | POS | list | Yes |  |  | 2 values |
| T | BQT | list | Yes |  |  | 2 values |
| U | PUR | list | Yes |  |  | 2 values |

## 11. Tax Structures

Rows: 50 (optional) · Unique key: B

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Revenue Name | text | Yes |  | 30 |  |
| C |  | dec |  | 0 | 99.99 |  |
| D |  | dec |  | 0 | 99.99 |  |
| E |  | dec |  | 0 | 99.99 |  |
| F |  | dec |  | 0 | 99.99 |  |
| G |  | dec |  | 0 | 99.99 |  |
| H |  | dec |  | 0 | 99.99 |  |
| I |  | dec |  | 0 | 99.99 |  |
| J |  | dec |  | 0 | 99.99 |  |
| K |  | dec |  | 0 | 99.99 |  |
| L |  | dec |  | 0 | 99.99 |  |
| M |  | dec |  | 0 | 99.99 |  |
| N |  | dec |  | 0 | 99.99 |  |
| O |  | dec |  | 0 | 99.99 |  |
| P |  | dec |  | 0 | 99.99 |  |
| Q |  | dec |  | 0 | 99.99 |  |
| R | SAC Code | text |  |  | 15 |  |

## 12. Setup Credit Cards

Rows: 30 (optional) · Unique key: O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| O | Credit Card Type | text | Yes | 3 | 10 |  |
| P | Floor Limit | dec | Yes | 0 | 99999999999.99 |  |
| Q | CC % | dec | Yes | 0 | 99.99 |  |

## 13. Religions

Rows: 30 (mandatory) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | int | Yes | 0 | 9999 |  |
| O | Description | text | Yes | 3 | 30 |  |

## 14. Occupations

Rows: 30 (mandatory) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | int | Yes | 0 | 9999 |  |
| O | Description | text | Yes | 3 | 30 |  |

## 15. UPI Mode

Rows: 190 (optional) · Unique key: O, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Description | text | Yes | 3 | 30 |  |
| O | Code | text | Yes | 1 | 3 |  |
| P | Short Name | text | Yes | 3 | 10 |  |

## 16. User Creation 1

Rows: 100 (optional) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Name | text | Yes | 3 | 30 |  |
| C | Short Name | text | Yes | 3 | 10 |  |
| D | Designation | list | Yes |  |  | ref designations,N |
| E | FOM | list | Yes |  |  | 3 values |
| F | HSK | list | Yes |  |  | 3 values |
| G | POS | list | Yes |  |  | 3 values |
| H | ACR | list | Yes |  |  | 3 values |
| I | TEL | list | Yes |  |  | 3 values |
| J | S&M | list | Yes |  |  | 3 values |
| K | BNQ | list | Yes |  |  | 3 values |
| L | MEM | list | Yes |  |  | 3 values |
| M | FAS | list | Yes |  |  | 3 values |
| N | INV | list | Yes |  |  | 3 values |
| O | CST | list | Yes |  |  | 3 values |
| P | PAY | list | Yes |  |  | 3 values |
| Q | ENG | list | Yes |  |  | 3 values |
| R | GEN | list | Yes |  |  | 3 values |

## 17. User Creation 2

Rows: 100 (optional) · Unique key: -

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| F | Name | formula |  |  |  |  |
| G | Operation Access | list | Yes |  |  | 3 values |
| H | Reports Access | list | Yes |  |  | 3 values |
| I | Lookup Access | list | Yes |  |  | 3 values |
| J | Setup Access | list | Yes |  |  | 3 values |
| K | Creation of New Users / Give Access to users | list | Yes |  |  | 3 values |

# POS

## 1. Setup Outlets

Rows: 33 (mandatory) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Outlet Code | text | Yes | 3 | 3 |  |
| C | Name | text | Yes |  | 30 |  |
| D | Short Name | text | Yes |  | 10 |  |
| E | Outlet Type | list | Yes |  |  | 6 values |
| F | Link to FO | list | Yes |  |  | 2 values |
| G | Link to Finance | list | Yes |  |  | 2 values |
| H | Round Off Type | list | Yes |  |  | 4 values |
| I | Round Off Amount | int | Yes | 0 | 99 |  |
| J | Department | text | Yes |  |  |  |
| K | Cost Center | text | Yes |  |  |  |
| L | Tax Inclusive | list | Yes |  |  | 2 values |
| M | Multi Currency | list | Yes |  |  | 2 values |
| N | F&B Outlet | list | Yes |  |  | 2 values |

## 2. Outlet Sessions

Rows: 25 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes | 2 | 2 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 3. Outlet Order Types

Rows: 25 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 99 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 4. Link Outlet Sessions

Rows: 194 (mandatory) · Unique key: M,N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Outlet | list | Yes |  |  | ref setup_outlets,B |
| N | Session | list | Yes |  |  | ref outlet_sessions,K |
| O | Order | int | Yes | 0 | 99 |  |
| P | Starting Time | time | Yes |  |  |  |
| Q | Ending Time | time | Yes |  |  |  |

## 5. Link Outlet Order Types

Rows: 194 (mandatory) · Unique key: M,O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Outlet Code | list | Yes |  |  | ref setup_outlets,B |
| N | Outlet Type | formula |  |  |  |  |
| O | KOT Type | list | Yes |  |  | ref outlet_order_types,K |
| P | KOT Name | formula |  |  |  |  |
| Q | KOT# Type | list | Yes |  |  | 3 values |

## 6. Departments for NC

Rows: 25 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 7. Menu Groups

Rows: 294 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 999 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 8. Servers or Stewards

Rows: 94 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 9. Touch Screen Groups

Rows: 294 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 999 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 10. Restaurant Table Master

Rows: 25 (mandatory) · Unique key: L,M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Outlet | list | Yes |  |  | ref setup_outlets,B |
| M | Table # | text | Yes |  | 5 |  |
| N | Maximum Covers | int | Yes | 0 | 99 |  |
| O | Location View | text | Yes |  | 30 |  |

## 11. Kitchens

Rows: 25 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 12. Open Item Definition

Rows: 25 (optional) · Unique key: L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Menu Type | list | Yes |  |  | 5 values |
| M | NC / Cost % | dec | Yes | 0 | 100 |  |
| N | Discount Allowed | list | Yes |  |  | 2 values |
| O | Default Bill | int | Yes | 0 | 99 |  |

## 13. Menu Master

Rows: 4981 (mandatory) · Unique key: B,C,O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Outlet Code | list | Yes |  |  | ref setup_outlets,B |
| C | Item Code | int | Yes | 0 | 9999 |  |
| D | Name | text | Yes |  | 30 |  |
| E | Short Name | text | Yes |  | 10 |  |
| F | Menu Group | list | Yes |  |  | ref menu_groups,L |
| G | Kitchen Code | list | Yes |  |  | ref kitchens,K |
| H | Touch Screen Group | list | Yes |  |  | ref touch_screen_groups,L |
| I | Cost% | dec | Yes | 0 | 100 |  |
| J | Menu Type | list | Yes |  |  | 5 values |
| K | Default Bill | int | Yes | 0 | 100 |  |
| L | Print Order | int | Yes | 0 | 100 |  |
| M | Discount Flag | list | Yes |  |  | 2 values |
| N | NC Flag | list | Yes |  |  | 2 values |
| O | Description | text |  | 3 | 10 |  |
| P | UOM | text | Yes |  | 30 |  |
| Q | Currency | text | Yes | 3 | 3 |  |
| R | Rate | dec | Yes | 0 | 9999999.99 |  |

## 14. Group Modifiers

Rows: 25 (optional) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Code | int | Yes | 0 | 998 |  |
| K | Description | text | Yes | 3 | 30 |  |

## 15. Modifier Master

Rows: 194 (optional) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Modifier Code | int | Yes | 0 | 9998 |  |
| M | Modifier Name | text | Yes | 3 | 20 |  |
| N | Charge | dec | Yes | 0 |  |  |
| O | Group | list | Yes |  |  | ref group_modifiers,K |

## 16. Link Items Groups

Rows: 194 (optional) · Unique key: M,O,Q

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Outlet Code | list | Yes |  |  | ref setup_outlets,B |
| N | Outlet Name | formula |  |  |  |  |
| O | Item Code | list | Yes |  |  | ref menu_master,C |
| P | Item Name | formula |  |  |  |  |
| Q | Group | list | Yes |  |  | ref group_modifiers,K |

# Accounts Receivables

## 1. Company Types

Rows: 44 (optional) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | text | Yes | 3 | 3 |  |
| O | Description | text | Yes | 3 | 30 |  |
| P | Type | list | Yes |  |  | 2 values |

## 2. Aging Details

Rows: 44 (optional) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | From Days | int | Yes | 0 | 9999 |  |
| O | To Days | int | Yes | 0 | 9999 |  |
| P | Aging Description | text | Yes | 1 | 15 |  |

## 3. Collection Executives

Rows: 44 (optional) · Unique key: O, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Executive Name | text | Yes | 3 | 30 |  |
| O | Code | text | Yes | 1 | 3 |  |
| P | Short Name | text | Yes | 1 | 10 |  |

## 4. Company Profile

Rows: 5000 (optional) · Unique key: C,F

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Title | text |  |  | 10 |  |
| C | Name | text | Yes | 3 | 60 |  |
| D | Classification | list | Yes |  |  | 10 values |
| E | GST Number | text |  |  | 30 |  |
| F | Address | text | Yes | 3 | 200 |  |
| G | City | text | Yes |  | 50 |  |
| H | State | text | Yes |  | 50 |  |
| I | Country | text | Yes |  | 50 |  |
| J | Zip | text |  |  | 30 |  |
| K | Phone# | text |  |  | 30 |  |
| L | Mobile# | text |  |  | 30 |  |
| M | Fax# | text |  |  | 30 |  |
| N | Email | text |  |  | 200 |  |
| O | Web | text |  |  | 30 |  |
| P | Contact Title | text |  |  | 10 |  |
| Q | Contact Name | text |  | 3 | 30 |  |
| R | Contact Designation | text |  | 3 | 30 |  |
| S | Contact Email ID | text |  |  | 200 |  |
| T | Contact Mobile# | text |  |  | 30 |  |
| U | Credit Allowed | list | Yes |  |  | 2 values |
| V | Credit Days | int |  | 0 | 365 |  |
| W | Currency | text | Yes | 3 | 3 |  |
| X | Credit Limit | dec | Yes | 0 | 999999999.99 |  |

## 5. Opening Balance

Rows: 5000 (optional) · Unique key: -

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| F | Type | list | Yes |  |  | 2 values |
| G | Company Code | text | Yes | 7 | 7 |  |
| H | Outlet | text |  | 3 | 30 |  |
| I | Bill / Receipt Number | int |  | 0 | 999999 |  |
| J | Bill / Receipt Date | date |  |  |  |  |
| K | Description | text | Yes |  | 50 |  |
| L | Currency | text | Yes | 3 | 3 |  |
| M | Transaction Amount | dec | Yes | 1 | 999999999999.999 |  |

# Financial Management

## 1. Main Heads

Rows: 94 (mandatory) · Unique key: L, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Main Head Code | int | Yes | 0 | 999 |  |
| M | Category | list | Yes |  |  | 4 values |
| N | Name | text | Yes | 3 | 30 |  |
| O | Short Name | text | Yes | 3 | 10 |  |

## 2. Sub Heads

Rows: 494 (mandatory) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Sub Head Code | int | Yes | 0 | 999 |  |
| M | Name | text | Yes | 3 | 30 |  |
| N | Short Name | text | Yes | 3 | 30 |  |
| O | Main Head | list | Yes |  |  | ref main_heads,N |

## 3. Chart of Accounts

Rows: 4980 (mandatory) · Unique key: B, D

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Account Code | text | Yes | 8 | 8 |  |
| C | Sub Head Name | list | Yes |  |  | ref sub_heads,M |
| D | Ledger Name | text | Yes | 3 | 60 |  |
| E | Short Name | text | Yes | 3 | 20 |  |
| F | Currency | text | Yes | 3 | 3 |  |
| G | Account Type | list | Yes |  |  | 5 values |
| H | GL Type | list | Yes |  |  | 3 values |

## 4. Sub Ledger

Rows: 4983 (optional) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Account Code | text | Yes |  | 7 |  |
| C | Sub Ledger Name | text | Yes | 3 | 60 |  |
| D | Short Name | text | Yes | 3 | 20 |  |
| E | Main Ledger Name | text | Yes | 3 | 60 |  |

## 5. Transaction Types

Rows: 77 (optional) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Transaction Code | int | Yes | 0 | 99 |  |
| C | Name | text | Yes | 3 | 30 |  |
| D | Short Name | text | Yes | 3 | 10 |  |
| E | Book Type | list | Yes |  |  | 8 values |
| F | Print Voucher | list | Yes |  |  | 2 values |
| G | Particulars for Each Entry | list | Yes |  |  | 2 values |
| H | Particulars Mandatory | list | Yes |  |  | 2 values |

# Housekeeping & Laundry

## 1. House Keeping Staff

Rows: 42 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Code | text | Yes |  | 3 |  |
| K | Name | text | Yes | 3 | 30 |  |

## 2. Laundry Service Types

Rows: 194 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Code | int | Yes | 0 | 99 |  |
| K | Name | text | Yes | 3 | 15 |  |

## 3. Laundry Rate Types

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 5 |  |
| L | Name | text | Yes | 3 | 15 |  |
| M | Service Duration | text | Yes |  |  |  |

## 4. Laundry Item Master

Rows: 972 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 9998 |  |
| L | Name | text | Yes | 3 | 40 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 5. Laundry Rate Master

Rows: 4978 (mandatory) · Unique key: D,F,G,H

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| D | Code | list | Yes |  |  | ref laundry_item_master,K |
| E | Name | formula |  |  |  |  |
| F | Service Type | list | Yes |  |  | ref laundry_service_types,K |
| G | Category | list | Yes |  |  | 4 values |
| H | Rate Type | list | Yes |  |  | ref laundry_rate_types,L |
| I | Currency | text | Yes | 3 | 3 |  |
| J | Rate | dec | Yes | 0 | 10000 |  |
| K | Tax Applicable | list | Yes |  |  | 2 values |

# Banquets

## 1. Banquet Block Reasons

Rows: 55 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Code | int | Yes | 0 | 9999 |  |
| K | Description | text | Yes | 3 | 30 |  |

## 2. Floor

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 9999 |  |
| L | Long Name | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 15 |  |

## 3. Item Type

Rows: 195 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Code | int | Yes | 0 | 9999 |  |
| K | Description | text | Yes | 3 | 25 |  |

## 4. POS Menu Groups

Rows: 294 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 999 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 5. Reservation Status

Rows: 195 (mandatory) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Code | int | Yes | 0 | 9999 |  |
| M | Long Name | text | Yes | 3 | 30 |  |
| N | Type | list | Yes |  |  | 4 values |
| O | Colour | color |  |  |  |  |

## 6. Banquet Menu Groups

Rows: 195 (mandatory) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Code | int | Yes | 0 | 9999 |  |
| M | Long Name | text | Yes | 3 | 30 |  |
| N | Short Name | text | Yes | 3 | 25 |  |
| O | Display Sequence | int | Yes | 0 | 9999 |  |

## 7. Category

Rows: 195 (optional) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Code | int | Yes | 0 | 9999 |  |
| M | Category Name | text | Yes | 3 | 30 |  |

## 8. Sub Category

Rows: 495 (optional) · Unique key: L, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Code | int | Yes | 0 | 9999 |  |
| M | Category | list | Yes |  |  | ref category,M |
| N | Sub Category Name | text | Yes | 3 | 30 |  |

## 9. Equipment Master

Rows: 581 (optional) · Unique key: C, F

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| C | Code | int | Yes | 0 | 9999 |  |
| D | Category | list | Yes |  |  | ref category,M |
| E | Sub Category Name | list | Yes |  |  | ref sub_category,N |
| F | Equipment Name | text | Yes | 3 | 30 |  |
| G | Inhouse Quantity | int | Yes | 0 |  |  |
| H | Inhouse Rate | dec | Yes | 0 |  |  |
| I | Tax Details | text | Yes | 3 | 30 |  |

## 10. Associated Room

Rows: 581 (optional) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Code | int | Yes | 0 | 9999 |  |
| C | Associated Room Name | text | Yes | 3 | 30 |  |
| D | Short Name | text | Yes | 3 | 15 |  |
| E | Location | text | Yes | 3 | 30 |  |
| F | Floor | list | Yes |  |  | ref floor,L |
| G | Green Room | list | Yes |  |  | 2 values |
| H | Storage Room | list | Yes |  |  | 2 values |
| I | Pre-Function Area | list | Yes |  |  | 2 values |
| J | Units | text | Yes |  | 3 |  |
| K | Length | dec | Yes | 0 |  |  |
| L | Breadth | dec | Yes | 0 |  |  |
| M | Height | dec | Yes | 0 |  |  |
| N | Area | text | Yes | 0 |  |  |

## 11. Function Room Features

Rows: 195 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Code | int | Yes | 0 | 9999 |  |
| K | Description | text | Yes | 3 | 30 |  |

## 12. Function Room Setup Style

Rows: 594 (mandatory) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | int | Yes | 0 | 9999 |  |
| O | Long Name | text | Yes | 3 | 30 |  |
| P | Short Name | text | Yes | 3 | 15 |  |
| Q | Setup | list | Yes |  |  | 6 values |
| R | Minimum Pax | int | Yes | 1 |  |  |
| S | Maximum Pax | int | Yes | 1 |  |  |

## 13. Cancellation Policy

Rows: 594 (mandatory) · Unique key: N,P

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | int | Yes | 0 | 9999 |  |
| O | Description | text | Yes | 3 | 30 |  |
| P | Days From | int | Yes | 1 |  |  |
| Q | Days To | int | Yes | 1 |  |  |
| R | Type | list | Yes |  |  | 2 values |
| S | % Amount / Value Amount | dec | Yes | 0 |  |  |

## 14. Function Room 1

Rows: 582 (mandatory) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Code | int | Yes | 0 | 9999 |  |
| C | Long Name | text | Yes | 3 | 30 |  |
| D | Short Name | text | Yes | 3 | 15 |  |
| E | Location | text | Yes | 3 | 30 |  |
| F | Floor | list | Yes |  |  | ref floor,L |
| G | Security Type | list | Yes |  |  | 2 values |
| H | Units | text | Yes |  | 3 |  |
| I | Length | dec | Yes | 0 |  |  |
| J | Breadth | dec | Yes | 0 |  |  |
| K | Height | dec | Yes | 0 |  |  |
| L | Area | text | Yes | 0 |  |  |
| M | Doors | list | Yes |  |  | 15 values |

## 15. Function Room 2

Rows: 195 (mandatory) · Unique key: L,M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 9999 |  |
| L | Function Room | list | Yes |  |  | ref function_room_1,C |
| M | Associated Room | list | Yes |  |  | ref associated_room,C |

## 16. Function Room 3

Rows: 195 (mandatory) · Unique key: L,M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 9999 |  |
| L | Function Room | list | Yes |  |  | ref function_room_1,C |
| M | Features | list | Yes |  |  | ref function_room_features,K |

## 17. Function Room 4

Rows: 195 (mandatory) · Unique key: M,N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Code | int | Yes | 0 | 9999 |  |
| M | Function Room | list | Yes |  |  | ref function_room_1,C |
| N | Seating Style | list | Yes |  |  | ref function_room_setup_style,O |
| O | Capacity | int | Yes | 1 |  |  |

## 18. Event Types

Rows: 195 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | int | Yes | 0 | 9999 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Type | list | Yes |  |  | 5 values |

## 19. Banquet Menu Master

Rows: 4982 (optional) · Unique key: B,C,M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Item Code | int | Yes | 0 | 9999 |  |
| C | Name | text | Yes |  | 30 |  |
| D | Short Name | text | Yes |  | 10 |  |
| E | Menu Group | list | Yes |  |  | ref pos_menu_groups,L |
| F | Kitchen Code | text | Yes | 3 | 3 |  |
| G | Cost% | dec | Yes | 0 | 100 |  |
| H | Menu Type | list | Yes |  |  | 5 values |
| I | Default Bill | int | Yes | 0 | 100 |  |
| J | Print Order | int | Yes | 0 | 100 |  |
| K | Discount Flag | list | Yes |  |  | 2 values |
| L | NC Flag | list | Yes |  |  | 2 values |
| M | Description | text |  | 3 | 10 |  |
| N | UOM | text | Yes |  | 30 |  |
| O | Currency | text | Yes | 3 | 3 |  |
| P | Rate | dec | Yes | 0 | 9999999.99 |  |

## 20. Item Classification

Rows: 4982 (optional) · Unique key: B

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Item Code | int | Yes | 0 | 9999 |  |
| C | Name | formula |  |  |  |  |
| D | POS Menu Group | formula |  |  |  |  |
| E | Banquet Menu Group | list | Yes |  |  | ref banquet_menu_groups,M |
| F | Item Type | list | Yes |  |  | ref item_type,K |
| G | Food Classification | list | Yes |  |  | 2 values |
| H | Catering Type | list | Yes |  |  | 2 values |

## 21. Service Managers

Rows: 32 (mandatory) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Code | int | Yes | 0 | 9999 |  |
| C | Name | text | Yes |  | 30 |  |
| D | Designation | text | Yes |  | 30 |  |
| E | Department | text | Yes |  | 30 |  |
| F | Email ID | text | Yes |  | 200 |  |
| G | Alternate Email | text |  |  | 200 |  |
| H | Mobile Number | text | Yes |  | 30 |  |
| I | Alternate Contact# | text |  |  | 30 |  |

# Materials Management

## 1. Stores Creation

Rows: 481 (mandatory) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Store Code | text | Yes | 3 | 3 |  |
| C | Name | text | Yes | 3 | 30 |  |
| D | Short Name | text | Yes | 3 | 10 |  |
| E | Store Type | list | Yes |  |  | 3 values |
| F | Rate Calculation | list | Yes |  |  | 3 values |
| G | Main Store | list |  |  |  | ref stores_creation,C |

## 2. Item Groups

Rows: 494 (mandatory) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Group Code | int | Yes | 0 | 999 |  |
| M | Name | text | Yes | 3 | 30 |  |
| N | Short Name | text | Yes | 3 | 10 |  |
| O | Group Type | list | Yes |  |  | 7 values |

## 3. Item Locations

Rows: 294 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Location Code | text | Yes |  | 3 |  |
| K | Description | text | Yes | 3 | 30 |  |

## 4. Inventory Master

Rows: 4980 (mandatory) · Unique key: B

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Item Code | int | Yes | 10000001 | 99999999 |  |
| C | Store Name | list | Yes |  |  | ref stores_creation,C |
| D | Name | text | Yes | 3 | 50 |  |
| E | Item Group | list | Yes |  |  | ref item_groups,M |
| F | Item Type | list | Yes |  |  | 4 values |
| G | Conversion Factor | dec | Yes | 0 | 99999.999 |  |
| H | Conv Factor UOM | text | Yes |  | 3 |  |
| I | Issue UOM | text | Yes |  | 3 |  |

## 5. Terms of Payment

Rows: 294 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Long Name | text | Yes | 3 | 60 |  |
| M | Sequence | int | Yes | 0 | 99 |  |

## 6. Vendor Master

Rows: 4984 (optional) · Unique key: B, D

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Supplier Code | text | Yes | 7 | 7 |  |
| C | Title | text |  |  | 10 |  |
| D | Name | text | Yes | 3 | 60 |  |
| E | Address | text | Yes | 3 | 100 |  |
| F | City | text | Yes |  | 30 |  |
| G | State | text | Yes |  | 30 |  |
| H | Country | text | Yes |  | 30 |  |
| I | Currency | text | Yes | 3 | 3 |  |

# HR & Payroll

## 1. Bank Definition

Rows: 85 (mandatory) · Unique key: B, C

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Code | text | Yes |  | 3 |  |
| C | Name | text | Yes | 3 | 30 |  |
| D | Short Name | text | Yes | 3 | 10 |  |
| E | Address 1 | text | Yes | 3 | 30 |  |
| F | Address 2 | text |  |  | 30 |  |
| G | City | text | Yes |  | 30 |  |
| H | State | text | Yes |  | 30 |  |
| I | Zip Code | text | Yes |  | 30 |  |
| J | Country | text | Yes |  | 30 |  |
| K | Telephone 1 | text | Yes |  | 15 |  |
| L | Telephone 2 | text |  |  | 15 |  |
| M | Fax | text |  |  | 30 |  |
| N | Email | text |  |  | 200 |  |

## 2. Branch Code Definition

Rows: 84 (mandatory) · Unique key: B,D

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Bank Code | list | Yes |  |  | ref bank_definition,B |
| C | Bank Name | formula |  |  |  |  |
| D | Branch Code | text | Yes |  | 3 |  |
| E | Branch Name | text | Yes | 3 | 30 |  |
| F | Short Name | text | Yes | 3 | 10 |  |
| G | Address 1 | text | Yes | 3 | 30 |  |
| H | Address 2 | text |  |  | 30 |  |
| I | City | text | Yes |  | 30 |  |
| J | State | text | Yes |  | 30 |  |
| K | Zip Code | text | Yes |  | 30 |  |
| L | Country | text | Yes |  | 30 |  |
| M | Telephone 1 | text | Yes |  | 15 |  |
| N | Telephone 2 | text |  |  | 15 |  |
| O | Fax | text |  |  | 30 |  |
| P | Email | text |  |  | 200 |  |

## 3. Language Definition

Rows: 25 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 4. Grade Definition

Rows: 25 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 5. ED Code Definition

Rows: 94 (mandatory) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | text | Yes |  | 3 |  |
| O | Name | text | Yes | 3 | 30 |  |
| P | Short Name | text | Yes | 3 | 10 |  |
| Q | ED Type | list | Yes |  |  | 7 values |
| R | Print Sequence | int | Yes | 0 | 1000 |  |
| S | Employer # | text |  |  | 20 |  |

## 6. Attendance Code Definition

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Description | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 7. Property Attendance Defn

Rows: 194 (mandatory) · Unique key: N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | list | Yes |  |  | ref attendance_code_definition,K |
| O | Description | formula |  |  |  |  |
| P | Leave Code | list | Yes |  |  | 2 values |
| Q | Consider Paid Days | list | Yes |  |  | 2 values |
| R | Hourly Flag | list | Yes |  |  | 2 values |
| S | Is it Workday | list | Yes |  |  | 2 values |

## 8. Category Code Definition

Rows: 84 (mandatory) · Unique key: B, D

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Category Code | text | Yes | 3 | 10 |  |
| C | Calculation Method | list | Yes |  |  | 4 values |
| D | Name | text | Yes | 3 | 30 |  |
| E | Short Name | text | Yes | 3 | 10 |  |
| F | Take Home % | dec | Yes | 0 | 100 |  |
| G | Work Hours | dec | Yes | 0 | 100 |  |
| H | Round Off Type | list | Yes |  |  | 4 values |
| I | Round Off Amount | dec | Yes | 0 | 100 |  |

## 9. Employee Master 1

Rows: 5001 (mandatory) · Unique key: B

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Employee ID | int | Yes | 1 | 9999999 |  |
| C | Title | text | Yes | 1 | 10 |  |
| D | Last Name | text | Yes | 1 | 30 |  |
| E | Middle Name | text |  |  | 30 |  |
| F | First Name | text | Yes |  | 30 |  |
| G | Date of Birth | date | Yes |  |  |  |
| H | Birth Place | text |  |  | 30 |  |
| I | Father Name | text |  |  | 40 |  |
| J | Gender | list | Yes |  |  | 2 values |
| K | Marital Status | list | Yes |  |  | 2 values |
| L | Height in CM | int |  | 0 | 200 |  |
| M | Weight in KG | dec |  | 0 | 500 |  |
| N | Nationality | text | Yes |  | 30 |  |
| O | Religion | text |  |  | 30 |  |
| P | Caste | text |  |  | 40 |  |
| Q | Sub Caste | list |  |  |  | 7 values |
| R | Residential Address 1 | text | Yes | 1 | 30 |  |
| S | Residential Address 2 | text |  | 1 | 30 |  |
| T | Residential City | text | Yes | 1 | 30 |  |
| U | Residential State | text | Yes | 1 | 30 |  |
| V | Residential Country | text | Yes | 1 | 30 |  |
| W | Residential Pin Code | text | Yes | 1 | 15 |  |
| X | Residential Telephone | text |  | 1 | 15 |  |
| Y | Residential Email ID | text |  | 1 | 100 |  |
| Z | Residential Mobile | text | Yes | 1 | 30 |  |
| AA | Permanent Address 1 | text |  | 1 | 30 |  |
| AB | Permanent Address 2 | text |  | 1 | 30 |  |
| AC | Permanent City | text |  | 1 | 30 |  |
| AD | Permanent State | text |  | 1 | 30 |  |
| AE | Permanent Country | text |  | 1 | 30 |  |
| AF | Permanent Pin Code | text |  | 1 | 15 |  |
| AG | Permanent Telephone | text |  | 1 | 15 |  |
| AH | Permanent Email ID | text |  | 1 | 100 |  |
| AI | Additional Info | text |  | 1 | 100 |  |

## 10. Employee Master 2

Rows: 5001 (mandatory) · Unique key: -

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Employee ID | formula |  |  |  |  |
| C | Employee Name | formula |  |  |  |  |
| D | Date of Joining | date | Yes |  |  |  |
| E | On Contract | list | Yes |  |  | 2 values |
| F | Date of Probation | date |  |  |  |  |
| G | Date of Confirmation | date |  |  |  |  |
| H | Pay Mode | list | Yes |  |  | 4 values |
| I | Bank Name | list |  |  |  | ref bank_definition,C |
| J | Branch Name | list |  |  |  | ref branch_code_definition,E |
| K | Account# | text |  |  | 40 |  |
| L | Blood Group | list |  |  |  | 8 values |

## 11. Employee Master 3

Rows: 5001 (mandatory) · Unique key: -

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| D | Employee ID | formula |  |  |  |  |
| E | Employee Name | formula |  |  |  |  |
| F | Designation | text | Yes | 3 | 30 |  |
| G | Grade | list | Yes |  |  | ref grade_definition,L |
| H | Department | text | Yes | 3 | 30 |  |
| I | Cost Center | text | Yes | 3 | 30 |  |
| J | Category | list | Yes |  |  | ref category_code_definition,D |

## 12. Employee Master 4

Rows: 10010 (mandatory) · Unique key: L,N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Employee Code | list | Yes |  |  | ref employee_master_1,B |
| M | Employee Name | formula |  |  |  |  |
| N | ED Code | list | Yes |  |  | ref ed_code_definition,N |
| O | Fixed Amount | dec | Yes | 0 |  |  |

# Maintenance Management

## 1. Define Locations

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 6 |  |
| L | Long Name | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 2. Define Equipment Category

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Long Name | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 3. Define Cost Category

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Long Name | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 4. Define Shifts

Rows: 194 (mandatory) · Unique key: N, O

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| N | Code | text | Yes |  | 3 |  |
| O | Long Name | text | Yes | 3 | 30 |  |
| P | Short Name | text | Yes | 3 | 10 |  |
| Q | Start Time | time | Yes |  |  |  |
| R | End Time | time | Yes |  |  |  |
| S | Order | int | Yes | 0 | 100 |  |

## 5. Define Service Types

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Long Name | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 6. Define Service Rhythms

Rows: 194 (mandatory) · Unique key: L, M

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Code | text | Yes |  | 3 |  |
| M | Long Name | text | Yes | 3 | 30 |  |
| N | Short Name | text | Yes | 3 | 10 |  |
| O | Days | int | Yes | 0 | 100 |  |

## 7. Define Skills

Rows: 194 (mandatory) · Unique key: K, L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| K | Code | text | Yes |  | 3 |  |
| L | Long Name | text | Yes | 3 | 30 |  |
| M | Short Name | text | Yes | 3 | 10 |  |

## 8. Define Employees

Rows: 194 (mandatory) · Unique key: L

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| L | Employee Number | int | Yes | 0 | 9999999 |  |
| M | Employee Name | text | Yes | 3 | 30 |  |
| N | Designation | text | Yes | 3 | 30 |  |
| O | Skill | list | Yes |  |  | ref skills,L |

## 9. Def Complaint Priorities

Rows: 194 (mandatory) · Unique key: M, N

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| M | Code | text | Yes |  | 3 |  |
| N | Long Name | text | Yes | 3 | 30 |  |
| O | Short Name | text | Yes | 3 | 10 |  |
| P | Priority Order | int | Yes | 0 | 99 |  |
| Q | Color | color | Yes |  |  |  |

## 10. Complaint Types

Rows: 194 (mandatory) · Unique key: J, K

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| J | Sl No | text | Yes |  | 3 |  |
| K | Description | text | Yes | 3 | 30 |  |

## 11. Equipment Master

Rows: 4981 (mandatory) · Unique key: B

| Col | Header | Type | Req | Min | Max | List |
|---|---|---|---|---|---|---|
| B | Code | text | Yes |  | 8 |  |
| C | Name | text | Yes |  | 30 |  |
| D | Category | list | Yes |  |  | ref equipment_category,L |
| E | Location | list | Yes |  |  | ref locations,L |
| F | Room No | text | Yes |  | 6 |  |
| G | Manufacturer | text | Yes |  | 30 |  |
| H | Make Model No | text | Yes |  | 30 |  |
| I | Serial No | text | Yes |  | 30 |  |
| J | Instalaltion Date | date | Yes |  |  |  |
| K | Vendor Name | text | Yes |  | 30 |  |
| L | Address | text | Yes |  | 200 |  |
| M | City | text | Yes |  | 30 |  |
| N | Country | text | Yes |  | 30 |  |
| O | Currency | text | Yes | 3 | 3 |  |
| P | Value | dec | Yes | 0 | 9999999999 |  |
| Q | Remarks | text | Yes |  | 60 |  |

