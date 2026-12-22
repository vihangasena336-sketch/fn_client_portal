# Testing checklist (tick as you test)
## Dashboard
- [ ] Order: General Setup, Front Office, POS; only active module menu shown; Logout returns to login
## General Setup (17 screens)
- [ ] Mandatory screens fail when blank; optional (2,6,9,10,11,12,15,16,17) pass when blank
- [ ] Starting an optional row but leaving it incomplete blocks Generate
- [ ] Tax Structures headers follow Tax Codes; User Creation 2 follows User Creation 1
- [ ] Generate -> open in Excel: 20 sheets, formulas/dropdowns intact, data in right cells
## Front Office
- [ ] Everything as previously approved incl. Room Master bulk + floor override (Basement 01-03)
## POS (16 screens)
- [ ] Optional 12,14,15,16; others mandatory
- [ ] Outlet -> Sessions / Order Types; Menu Master groups/kitchens/touch groups dropdowns; modifier mappings
- [ ] Menu Master (new 4-step flow): photo/PDF/manual capture; Menu Type auto (Food / Soft Drink / Liquor); default data; item code range per group; review; confirm; opens in Excel with the shell's formatting
- [ ] Generate -> open in Excel and in IDS importer
## Isolation
- [ ] Break POS: GS and FO still generate; no data from one module in another's file

## New modules - what to test by hand
- Each of ACR / Financial / Housekeeping / Banquets / Materials / HR: fill a few rows on every screen, Check my entries, Generate Excel, open in real Excel and import in IDS.
- Optional ("if applicable") screens: ACR 1-5, Financial 4-5, Banquets 7,8,9,10,19,20, Materials 6. Others are mandatory.
- HR: Employee Master 2/3 rows follow Employee Master 1; Employee Master 4 shows the employee name.
- Banquets Reservation Status: colour must appear as the cell colour in Excel.
- Confirm items in WORKBOOK_NOTES.md.

## Version selection
- First login: version screen appears; choose Genie -> 5 icons; Express -> 9; Professional -> 10.
- Genie + tick Financial Management -> 6 icons. Reload / logout-login: choice stays.
- Version button (top right) changes version; hidden module data returns when shown again.
