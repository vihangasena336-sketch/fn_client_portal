# Test report (automated Chromium/Playwright on Linux + LibreOffice + openpyxl)
## Passed
- suite 47/0, suite2 19/0, suite3 10/0, menu_e2e 14/0 (dashboard, switching, mandatory/optional rules, partial optional blocking,
  negative validations, linked dropdowns, Tax Structures, User Creation link, persistence, draft, 390px mobile, FO regression smoke, performance: 4,981 menu rows ~1.9 s)
- Output structure (verify_xlsx): GS and POS 20 sheets each, formulas 115->115 / 776->776, DV 91->91, no structural differences, fullCalcOnLoad set; both open in LibreOffice
- Field-to-cell mapping checked with openpyxl; isolation: POS/FO errors do not block GS; reports list only own sheets
- Front Office files byte-identical to approved build (13 files); FO opens, 26 screens, Quick Add Rooms Basement 01-03, workbook builds, Save & exit
- file:// loads all modules (PDF import degrades with a message)
## Partly passed
- Offline reload via service worker: passed 5/6 and 3/8 in two repeated runs (flaky right after first load)
## NOT performed
- Real Microsoft Excel, IDS importer, real phones, Safari/Firefox, Windows .bat, https PWA install, real phone camera photos, OCR on real restaurant menus (only 4 synthetic samples tested), full FO UAT rerun, human screen-by-screen UAT
## Added later (FO feature parity in GS/POS)
- Not applicable button/pill/banner on optional screens (excluded from validation and Excel), scroll hint, Hide help, Upload Excel (column mapping + preview): parity.js 14/0, parity2 NA check; suite 47/0, suite2 19/0, suite3 10/0, menu_e2e 14/0 re-run. Upload tested with one file on Departments only.
- Table Master bulk add (t/tables.js 9/0): preview, per-table override, duplicate skip, 25-row cap, 5-char Table # limit.
- POS Outlet Department / Cost Center dropdowns from General Setup (t/xref.js 3/0).
- Easy-entry helpers (t/easy.js 11/0): template opens in openpyxl, paste text -> 4 items (multi-price line skipped), category defaults apply + undo, row copy, Enter to next row. Regression: suite 47, suite2 19, suite3 10, menu_e2e 14, tables 9, all 0 failures.
- Simplified Menu Master (t/mm2.js 14/0, t/mm3.js 10/0): photo/blank-item removed, paste/Excel/PDF/manual, outlet, category->group map, code ranges (overlap / too small), rules, prepare, review, confirm, Excel builds. The older Menu Master tests (menu_e2e, easy) were retired because the screen changed.
- Menu Master Excel template (Item Name, Menu Group, Touch Screen Group, Kitchen, Cost %, Rate): t/mm4.js 8/0. Menu Type is not in the template; choose it with 'Same for all' in step 2.
- Menu Master Excel flow (t/mm4.js 14/0): 8-column template with drop-downs, sample upload -> auto items/codes/defaults, 0 issues, confirm, Edit menu tab. t/mm2 14/0, t/mm3 10/0, suite 47, suite2 19, suite3 10, tables 9 - all 0 failures.
- Template re-ordered (Outlet Code, Item Code, Item Name, Menu Group, Touch Screen Group, Kitchen, Menu Type, Cost %, Rate): t/mm4.js 15/0 with codes filled and with codes blank; all other suites 0 failures.

- OCR (t/ocr.js, Chromium on Linux, synthetic samples made by us): clean printed PNG 12 of 13 names+prices right; scanned PDF (image only) 12 of 13; phone-like photo (rotated, blurred, shadow, noise) 8 of 12 right; coloured designed menu 0 items. Regression after adding OCR: suite 47, suite2 19, suite3 10, tables 9, mm2 14, mm3 10, mm4 15, all 0 fail. Demo video shows a full photo -> correct -> confirm run (13 items).

- New Menu Master (t/mm5.js 32/0, t/ocr2.js 8/0, Chromium on Linux): 3 ways only; Excel (3 columns, auto-match, case-merge of groups); manual entry (Enter adds a row with the same group, short name auto); defaults mapped group-wise in two rounds; code ranges (typed and automatic, no clashes across batches); groups created in screens 7 and 9; review shows 0 issues; Menu Master valid. Photo/PDF: clean PNG, scanned PDF, phone-like photo, two files at once. Regression after the change: suite 47, suite2 19, suite3 10, tables 9, all 0 fail. OCR accuracy as before (clean 12 of 13, phone-like 8 of 12, coloured design 0).

- Blank-row fix (t/blank5.js 14/0): paste / Quick Add Tables / Menu Master Confirm leave no blank row; Enter-added row is pruned on leaving the screen; empty list row dropped on Next; example row hidden once data exists; generated Excel checked with openpyxl. Regression: suite 47, suite2 19, suite3 10, tables 9, mm5 32, ocr2 all 0 fail.

- No-install mode (BASE=file://): photo (clean, phone-like), scanned PDF and text PDF all read (13 items each); mm5 32/0, blank5 14/0, tables 9/0, suite 47/0, suite3 9/1 (C-FO7, see limitations). Same checks over http: all pass.

- Icon-only module row (hover shows name): suite 47, suite2 19, suite3 10, mm5 32, all 0 fail after updating test A1. Checked with a screenshot in Chromium only.

- NEW MODULES (6): nm_e2e per module (sample rows generated from each config, entered via paste/typing, Check, Excel downloaded) + verify_new.py: acr, fin, hk, bqt, mm, hr all ALL OK (HR also with 60 employees; link formulas and cached values correct; files open in LibreOffice). nm_rules 30/0 (negative rules, optional/mandatory, links, 390px mobile), nm_upload 4/0 (Excel upload incl. dates). Regression: suite 47, suite2 19, suite3 10, tables 9, mm5 32, blank5 14, all 0 fail. nm_smoke 'FAIL' on HR Employee Master 2/3 is expected (they stay empty until Employee Master 1 has data).
- NOT performed for new modules: real Excel, IDS importer, file://, service worker offline, Firefox/Safari, phones, human UAT.

- MAINTENANCE MANAGEMENT (11 screens): nm_e2e + verify_new ALL OK (156 cells, times, colour fill, priority order as number), opens in LibreOffice. nm_rules 31/0 (mnt added to the 390px check), suite 47 (10 icons), suite2 19, suite3 10, tables 9, mm5 32, blank5 14, nm_upload 4, e2e of the other six modules re-run ALL OK after the number-format change. NOT tested: real Excel, IDS importer, file://, offline, other browsers, phones.

- VERSION SELECTION: t/ver.js 21 pass / 0 fail (picker after first login, Genie/Express/Professional module sets, add-on Finance for Genie, persistence across reload and re-login, Esc cancel, active module hidden -> moves, hidden module not openable, hidden module data kept and restored, 390px phone, no JS errors). Regression after the change: suite 47, suite2 19, suite3 10, tables 9, mm5 32, blank5 14, nm_rules 31, nm_upload 4 - all 0 fail. NOT tested: real browsers other than Chromium, phones by touch, service worker update on an installed copy.

- MENU MASTER NEW FLOW: t/mm6.js 31 pass / 0 fail (text PDF capture of groups/items/rates; Menu Type detection incl. 15 unit cases; hand-chosen type kept; touch screen group typed vs default; 8 default fields; Review blocked until defaults mapped; ranges left empty for the customer; overlap and too-small ranges blocked; codes follow chosen ranges; groups created only after codes could be given; 0 issues; Confirm; typed entry continues ranges without clashes). blank5 14 pass after the step change. Old mm5 (Excel flow) retired. Generated Menu Master sheet compared with the template: styles of rows 19-59 and column widths identical, 16 data validations kept. Regression: suite 47, suite2 19, suite3 10, tables 9, nm_rules 31, nm_upload 4, ver 21 - 0 fail. NOT tested: photo OCR after the change, real Excel / IDS importer, other browsers, phones.
- Item code ranges: no automatic 4-digit/1001 suggestion any more; Review stays blocked until the customer sets From/To for every group (t/mm6.js 32 pass, blank5 14 pass).

- ROLE LOGINS: t/roles.js 24 pass / 0 fail (wrong user / wrong password / empty password rejected; FO, POS, ACR, MM, GS logins see only their module; FIN, HR, MNT under Genie show "not available"; URL-hash change cannot open another module; reload keeps the restriction; IDS adds Finance add-on -> FIN login works; logout clears role). Regression after the change: suite 47, suite2 19, suite3 10, tables 9, mm6 32, blank5 14, nm_rules 31, nm_upload 4, ver 21 - 0 fail. NOT tested: direct URL access to module folders (possible by design), other browsers, phones.

## Licence + expiry (t/lic.js, 20 checks, Chromium only)
Picker needs counts, FO/POS/Banquet over-limit banner and Check error, expiry block for customer, IDS reactivation by date. Full regression after the change: all 0 fail. Not tested: real Excel/IDS importer, other browsers, phones for this feature.

## User creation (t/users.js, 27 checks, Chromium only)
Create/validate, property link, block/unblock, restriction date, per-user modules, hash cannot open unassigned module, session blocked on reload. t/roles.js retired (module logins removed). Full regression 0 fail after fixing a 390px header overflow caused by the new Users button.

## Layout change (t/layout.js, 11 checks, Chromium only)
Module header (brand, hotel name, module name) hidden; Progress / Check / Generate / three-dot menu moved to the dashboard top row; panels start right under it; Front Office untouched. Existing tests now press module buttons by script because the in-frame buttons are hidden. Full regression 0 fail.
