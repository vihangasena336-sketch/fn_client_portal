# Known limitations
- Testing build; new modules not frozen. Not opened in real Microsoft Excel or the IDS importer.
- Photo / scan reading (OCR, bundled tesseract.js, English only, runs on the device, needs the local server / http): works on clear printed pages. Decorative, coloured or tilted designs, dark photos, handwriting and Odia/Hindi text are NOT read reliably (a colourful design test image returned 0 items). Names and PRICES can be misread (a phone-like photo test: 8 of 12 exactly right; wrong examples: 'Fish Finge 30', 'Veg Biryam 210', 'Lime Soda 99'). The warning mark on a line is a hint only: in tests it missed some wrong lines and marked some correct ones. The customer must check every line. First read takes a few seconds (about 9 MB of OCR files). Text PDFs use the normal PDF reader; scanned PDFs (up to 12 pages) use OCR.
- Screens: 17 (GS) / 16 (POS) taken from each workbook's TOC, not 20; TOC, hidden Property Codes/List and POS Sheet1/Sheet2 are preserved untouched.
- Output file names differ from Front_Office_Output.xlsx etc. (hotel-code based).
- Property Details Hotel Logo image is not captured.
- Tax Structures shows only the first 15 Tax Codes (template header range).
- Shipped sample rows for Exchange Rates and Open Item Definition were not pre-loaded (invalid/partial).
- Template inconsistencies handled: Credit Card floor limit max loosened; SAC code DV (whole<=15) treated as text<=15; UOM note corrected to 30 chars.
- Restaurant Table Master is not restricted to Normal outlets.
- Login is client-side only. Offline (service worker) works after the app has been opened once and fully loaded;
  in automated tests an immediate offline reload right after first load failed in some runs (precache race, ~3 of 8).
- START_IDS_NEXT.bat untested on Windows.
- Open decisions: SEND_TO_EMAIL / SEND_TO_WA values, Room Types vs Room Master rule, IDS acceptance of rows 995-1000.
- GS/POS have Front Office's "Not applicable to our hotel", scroll hint, Hide help and "Upload your own Excel file" (new, tested on Departments only). FO's "Show more columns" toggle and Room Master bulk tools are FO-specific and not copied.
- POS Setup Outlets: Department and Cost Center are dropdowns fed from General Setup (Departments / Cost Centers) in the same browser. If General Setup has none (or the screen is marked not applicable), the POS screen shows "Add them in General Setup first". Tested with one department and one cost center only. If a GS entry is later renamed or removed, the outlet row is flagged until re-selected.
- POS Restaurant Table Master now has "Quick Add Multiple Tables" (outlet + prefix + start + count, per-table covers/location in preview). The screen is still limited to 25 tables in total, because the IDS template has only 25 input rows (7-31); raising it needs your decision. Tested by script with one outlet only.
- Menu Master: after an Excel upload the software auto-fills codes, short names and defaults (Default Bill 1, Print Order 1, Discount Yes, NC Yes, Currency INR, UOM Portions). NC Flag = Yes was your decision; please confirm in IDS what it means. Cost % comes from the file (no default). Item Code blocks: 100 per Menu Group from 1001 (bigger if a group has more items). "Group range" = order of the Menu Groups screen. Soft Drinks in a file is read as Soft Drink. Tested by script only; the template drop-downs were checked with openpyxl and LibreOffice, not in Microsoft Excel.

- New Menu Master flow (demo build, awaiting the customer's decision): the Menu Groups (screen 7) and Touch Screen Groups (screen 9) are ADDED AUTOMATICALLY from the menu's group names when 'Review menu' is pressed, with codes 1, 2, 3... (next free number) and Short Name = first 10 characters of the group name. If the customer then edits a group name in the review, the first name stays in screens 7 and 9. Whether IDS accepts these auto codes is NOT tested. Touch Screen Group = Menu Group name (no separate touch groups).
- Short Name of an item = first 10 characters of its name (so 'Sweet Corn Veg Soup' becomes 'Sweet Corn'); it can be edited in step 1.
- Paste text, the category table, the rules table and the 5-card screen were removed from the customer screen (the old tests are in tools/tests/retired and no longer apply).
- Menu Type, Kitchen and Cost % are chosen per ticked group in step 2; a customer who forgets a group is stopped with a message at 'Review menu'.

- Blank rows (fix after user report): bulk actions (Confirm in Menu Master, Confirm & Generate Tables, Excel/paste into any screen) now remove ALL empty rows, and an empty row is also removed when you leave a screen that has data. The grey 'eg ... Example only' row is now hidden in Menu Master and Table Master once they hold data (it still shows on empty screens and on all other screens). While you are typing, pressing Enter in the last row still adds a new empty row; it disappears when you leave the screen. In the Menu Master 'Add menu' list an empty row is dropped when you press Next. The generated Excel was checked: no extra row (Table Master rows 7-11 for 5 tables, Menu Master first item at row 19).

- Double-click mode (no install, file://): Photo / PDF reading, Excel upload, Menu Master and all other screens were tested with Chromium opened from a file and gave the same results as over http (mm5 32, blank5 14, tables 9, suite 47 all pass). Because browsers block Workers and file reads from local files, the reader engines are carried inside two script files (lib/ocr/ocr_bundle.js about 10 MB and lib/pdf_bundle.js about 1.7 MB) and started from memory. They load only when a photo or PDF is chosen; the first photo takes a few seconds longer. NOT tested: real Chrome / Edge on Windows, Firefox, Safari, phones, very old PCs.
- Under double-click, Front Office's own 'Save & exit' button cannot be routed to the suite login (the browser blocks access to the Front Office page); it shows Front Office's own lock screen instead. Use the suite's top-bar 'Save & exit' (suite3 C-FO7 fails only in this mode). The offline cache (service worker) works only over http(s), not from a file.
- Menu Master photo reading no longer needs the START file or Python.

- Dashboard: the module row shows ICONS ONLY; the module name appears when the mouse rests on the icon (and in the heading under the row once selected). On a touch screen there is no hover, so the heading is the only name. Which modules are shown for which IDS version, and letting the customer choose which modules appear, are NOT built yet (to be decided later).

- NEW MODULES (ACR, Financial, Housekeeping, Banquets, Materials, HR & Payroll): built from the workbooks by a generic engine; automated Chromium tests + openpyxl + LibreOffice only. NOT tested: real Excel, IDS importer, real Windows Chrome/Edge, Firefox, Safari, phones, file:// mode and the offline service worker for these modules. On a touch screen module icons have no hover name. See WORKBOOK_NOTES.md for workbook inconsistencies to confirm.
- Version-wise module display and the customer's module chooser on the dashboard are still NOT built (decide last).
- VERSION / ADD-ON SELECTION is a convenience filter only (no backend): a customer can choose any version or tick any add-on. A real licence lock would need a licence code or a server. The choice is stored per browser. Maintenance Management is in Professional only (add-on possible in Genie/Express). Mapping is in EDITIONS in suite.js.
- Brand on screen renamed from IDS NEXT to Fortune Next (dashboard, login, module headers, wordmark, page titles). Front Office: only that visible brand text changed (sed at build time), nothing else.

- MENU MASTER NEW FLOW (this build): Excel way-in and its 3-column template were REMOVED from "Add menu" (other screens still have "Upload your own Excel file"). 4 steps: items (with Touch Screen Group and auto Menu Type), default data, item code range per group, review. Menu Type detection is keyword based (English names): Food (default), Soft Drink (soda, cola, juice, water, tea, coffee, shakes, lassi, beverages, mocktails...), Liquor (whisky, rum, vodka, gin, beer, wine, brandy, cocktails...), Tobacco (cigarette, cigar, hookah). Tea/coffee/juice/water counted as Soft Drink - ASSUMPTION, confirm with IDS. Names that look like drinks inside a food group (e.g. "Beer Battered Fish" under Main Course) stay Food; a drink with no clear group may be wrong - always check the Menu Type column.
- Item codes: the old "FD001" codes seen on screen came from an uploaded customer Excel file whose Item Code column was copied as it was. The shell says Item Code must be numeric (max 9999); the software's own codes are numbers from the ranges chosen in step 3 (chosen by the customer for every group; nothing is suggested or filled automatically).
- Photo/PDF reading was re-tested with a text PDF only in this build; the OCR path for photos is unchanged and was not re-tested.
- LOGINS / ROLES: IDS (full control, sets version + add-ons) and one login per module (GS, FO, POS, ACR, FIN, HK, BQT, MM, HR, MNT; password dbshipment for all). A module login sees only its own module, only if the version/add-ons set by IDS include it; if the version is not set yet it asks the customer to contact IDS. This is a FRONT-END filter only: usernames and the common password are visible in the page code, the version is stored in the browser of that PC, and a technical person can bypass it (e.g. open a module's folder URL directly or edit the code). It stops casual use, not a determined one. Real control needs a server (Phase 2).

## Licence counts and expiry
- Front-end only: counts and expiry date live in that PC's browser storage (ids_suite_license, ids_suite_expiry). A technical user can edit them; expiry uses the PC clock. Real enforcement needs the server (Phase 2).
- Counts/expiry are per browser, not per property; set them again on each PC.
- Front Office was changed only for the room-limit check (Room Master, Room Types, bulk add).

## Users
- Users are stored in this PC's browser (ids_suite_users), not on a server: another PC does not see them and a technical user can edit them. Create them again on each PC or wait for the server phase.
- One password (dbshipment) for all users; users cannot change it. No user delete button (use Block).
- The old module logins (FO, POS ...) were removed on request; users created earlier by those names do not exist.

## Top-row module buttons
- The top-row buttons press the hidden buttons inside the module, refreshed about 3 times a second. Front Office (frozen) keeps its own header and buttons. The left list label of the other modules now says SCREENS (it said FRONT OFFICE MODULES).
- Top-row module buttons now talk to the module by message (works from file:// too). The module header is hidden only while the dashboard is talking to it; if that stops, the module's own buttons show again. Layout test also run from file://.
