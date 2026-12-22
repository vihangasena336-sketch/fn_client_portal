OPENING THE SERVER-BACKED BUILD: this version requires the API and MySQL database. Follow server\README.md, then open http://localhost:3000 or run START_IDS_NEXT.bat. Do not open index.html directly; Front Office login requires the API.
Photo / PDF reading runs in the browser. Chromium is the tested target; Firefox and Safari are not tested.

Fortune Next - Multi-Module Data Entry (TESTING BUILD - not frozen, not final approval)
=====================================================================================
Modules (icon row, in order): General Setup, Front Office, POS, Accounts Receivables, Financial Management, Housekeeping & Laundry, Banquets, Materials Management, HR & Payroll, Maintenance Management
Front Office is based on the approved build; its screen definitions and data-entry behavior remain intact, with server-backed per-screen saves added to the dashboard workflow.

WINDOWS SETUP
1. Extract the whole ZIP to a folder (e.g. C:\IDS_NEXT). Do not run from inside the ZIP.
2. Install Node.js and MySQL 8.0+. Follow server\README.md to configure the database, environment, migrations, and IDS administrator account.
3. Start the server and open http://localhost:3000. Use the IDS account configured in server\.env; property users have individual accounts created by IDS.

HOW IT WORKS
- Pick a module from the icon row. Only that module's menu, progress, validation and Excel are shown.
- Each module has its own saved data (browser storage), validation and Excel template.
  Errors in one module never block another module's Excel.
- General Setup, Front Office, Financial Management, Maintenance Management, HR & Payroll, POS, Accounts Receivables, Housekeeping & Laundry, Banquets, and Materials Management support property-scoped server persistence. Each module keeps its existing browser draft as a recovery copy.
- Front Office has full-module save/load from the dashboard's Server panel and per-screen Save and Next actions. Each table is validated before saving; the final screen button is Save this table.
- Accounts Receivables has full-module save/load from the dashboard's Server panel and per-screen Save and Next actions. Each screen is validated before saving; the final screen button is Save this table.
- Housekeeping & Laundry has full-module save/load and per-screen Save and Next actions; Laundry Rate Master validates its item, service, and rate-type references.
- Banquets has full-module save/load and per-screen Save and Next actions; function-room, feature, seating, category, item, and venue-license references are validated on the server.
- Materials Management has full-module save/load and per-screen Save and Next actions; item-group prefixes, stores, supplier codes, and cross-screen references are validated on the server.
- General Setup has full-module save/load and per-screen Save and Next actions; field limits, duplicate keys, currency and designation references, and tax-code rates are validated on the server.
- Generate Excel runs that module's validation first; errors list worksheet, row, field, reason and a "Go" link.
- Output file name: <HotelCode>_IDS_General_Setup_Module.xlsx / <HotelCode>_IDS_POS_Module.xlsx
  (Front Office keeps its own approved name). This differs from the names Front_Office_Output.xlsx etc. in the brief.
- Screens: ACR 5, Financial Mgmt 5, Housekeeping 5, Banquets 21, Materials Mgmt 6, HR & Payroll 12 (new, built from their workbooks; see WORKBOOK_NOTES.md). General Setup 17, POS 16 (= data sheets listed in each workbook's TOC; the other
  sheets are kept untouched in the output). See IMPLEMENTED_SCREENS.md, FIELD_MAPPING.md.

MENU MASTER (POS screen 13) - tab "Add menu"  (changed: Excel way-in removed)
Two ways in: Type items / Photo or PDF of the menu (read on this device, clear printed English menus only, ALWAYS check names and prices).
4 steps: 1 Add items - Menu Group, Touch Screen Group (blank = same as Menu Group), Item Name, Menu Type (detected: Food / Soft Drink / Liquor, also Tobacco,
else Food; change it if wrong) and Rate; confirm. 2 Default data - Kitchen, Cost %, Print Order, Default Bill, Discount flag, NC flag, UOM, Currency, mapped to the
groups you tick. 3 Item code range - you decide From/To for each menu group (nothing is filled in automatically). 4 Review every field and Confirm.
Menu Groups (screen 7) and Touch Screen Groups (screen 9) are created from the captured names only when the review opens. Short Name = first 10 characters.
After confirming, the "Edit menu" tab lets you change any item before Generate Excel. The generated Menu Master sheet keeps the shell template's own formatting.

Files: TEST_REPORT.md (what was and was not tested), TESTING_CHECKLIST.md, KNOWN_LIMITATIONS.md

VERSION SELECTION (Fortune Next 7.0)
After the first login the customer chooses Genie, Express or Professional. Only that version's modules show on the dashboard.
  Genie: General Setup, Front Office, POS, Accounts Receivables, Materials Management
  Express: Genie + Banquets, Financial Management, HR & Payroll, Housekeeping & Laundry
  Professional: all 10 (Maintenance Management only here)
"Extra modules you have purchased" (tick boxes) adds any module outside the version. The version button at the top (e.g. "Express v") changes version or add-ons any time. Hidden modules keep their data.
The mapping lives in one place: EDITIONS at the top of suite.js.

LOGINS
  IDS administrator = the bootstrap account configured with SYNC_ADMIN_USERNAME and SYNC_ADMIN_PASSWORD in server\.env. It can configure the property and create property users.
  Property users = individual usernames/passwords created by IDS with explicit grants to the supported modules for the property's edition.
  Passwords are stored as scrypt hashes in MySQL. The browser does not contain a shared login password.

LICENCE COUNTS AND ACTIVATION EXPIRY
- IDS sets edition, Front Office room limit, Banquet venue limit, and activation date. These settings are stored by the server.
- Front Office API access is denied after activation expires. The API also enforces the room limit against Room Master and the Room Types total.
- POS outlet and Banquet venue limits are enforced by the API as well as the existing browser checks.

USERS (created by IDS, per property)
- IDS clicks "Users" and creates property-specific accounts with an individual initial password, restriction date, and module access.
- Block / Unblock immediately revokes the user's active API sessions. IDS can edit account details and reset a password.
- A property user must log in with the property code and their individual account. The server checks property membership, account status, activation, and Front Office permission.
