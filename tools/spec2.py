# Specification of the six additional IDS modules (ACR, Financial Mgmt, Housekeeping & Laundry, Banquets, Materials Mgmt, HR & Payroll).
# Everything structural (layout, header text, limits, lists, examples) is READ from the supplied IDS Shell workbooks by extract2.py.
# This table only adds what a workbook cannot say by itself: unique keys, optional columns, auto (look-up) columns, links between screens.
YN = ['Yes', 'No']

def S(id, sheet, **kw):
    d = dict(id=id, sheet=sheet); d.update(kw); return d

ACR = dict(key='acr', title='ACCOUNTS RECEIVABLES', nice='Accounts Receivables', file='Accounts_Receivables', wb='ACR.xlsx', draft='ids_acr_draft_v1',
  optional=[1, 2, 3, 4, 5],
  sheets=[
    S('company_types', 'Company Types', uniq=['N', 'O']),
    S('aging_details', 'Aging Details', uniq=['N', 'O'], rules=[dict(t='lte', a='N', b='O', msg='To Days must be the same as or more than From Days.')]),
    S('collection_executives', 'Collection Executives', uniq=['O', 'N']),
    S('company_profile', 'Company Profile', opt='BEJKLMNOPQRSTV', uniq=[['C', 'F']], over=dict(W=dict(min=3, max=3, hint='3-letter currency code, e.g. INR'), N=dict(emails=True), S=dict(emails=True))),
    S('opening_balance', 'Opening Balance', opt='HIJ', over=dict(H=dict(hint='Front Office or the outlet name'), G=dict(hint='Company code as defined in the IDS database (7 characters, e.g. COMC001)'))),
  ],
  side=dict(company_types='Company Types', aging_details='Aging Details', collection_executives='Collection Executives', company_profile='Company Profile', opening_balance='Opening Balance'),
  info=dict(opening_balance='Opening balances are optional. Type is Debit or Credit. The company code must already exist in the IDS database.'))

FIN = dict(key='fin', title='FINANCIAL MANAGEMENT', nice='Financial Management', file='Financial_Management', wb='FIN.xlsx', draft='ids_fin_draft_v1',
  optional=[4, 5],
  sheets=[
    S('main_heads', 'Main Heads', uniq=['L', 'N']),
    S('sub_heads', 'Sub Heads', uniq=['L', 'M']),
    S('chart_of_accounts', 'Chart of Accounts', uniq=['B', 'D']),
    S('sub_ledger', 'Sub Ledger', uniq=['B', 'C']),
    S('transaction_types', 'Transaction Types', uniq=['B', 'C']),
  ],
  side=dict(main_heads='Main Heads', sub_heads='Sub Heads', chart_of_accounts='Chart of Accounts', sub_ledger='Sub Ledger', transaction_types='Transaction Types'),
  info=dict(transaction_types='IDS already holds the shell standard transaction types. Add only your own, with a code that is not used by the standard ones.'))

HK = dict(key='hk', title='HOUSEKEEPING & LAUNDRY', nice='Housekeeping & Laundry', file='Housekeeping_Laundry', wb='HK.xlsx', draft='ids_hk_draft_v1',
  optional=[],
  sheets=[
    S('house_keeping_staff', 'House Keeping Staff', uniq=['J', 'K']),
    S('laundry_service_types', 'Laundry Service Types', uniq=['J', 'K']),
    S('laundry_rate_types', 'Laundry Rate Types', uniq=['K', 'L']),
    S('laundry_item_master', 'Laundry Item Master', uniq=['K', 'L']),
    S('laundry_rate_master', 'Laundry Rate Master', uniq=[['D', 'F', 'G', 'H']],
      fml=dict(E=dict(src='D', mod='laundry_item_master', key='K', ret='L'))),
  ],
  side=dict(house_keeping_staff='Housekeeping Staff', laundry_service_types='Service Types', laundry_rate_types='Rate Types', laundry_item_master='Item Master', laundry_rate_master='Rate Master'),
  info=dict(laundry_rate_master='Choose the item, service type, category and rate type from your own earlier screens. The item name fills in by itself.'))

BQT = dict(key='bqt', title='BANQUETS', nice='Banquets', file='Banquets', wb='BQT.xlsx', draft='ids_bqt_draft_v1',
  optional=[7, 8, 9, 10, 19, 20],
  sheets=[
    S('banquet_block_reasons', 'Banquet Block Reasons', uniq=['J', 'K']),
    S('floor', 'Floor', uniq=['K', 'L']),
    S('item_type', 'Item Type', uniq=['J', 'K']),
    S('pos_menu_groups', 'POS Menu Groups', uniq=['K', 'L']),
    S('reservation_status', 'Reservation Status', uniq=['L', 'M'], opt='O', over=dict(O=dict(k='color'))),
    S('banquet_menu_groups', 'Banquet Menu Groups', uniq=['L', 'M']),
    S('category', 'Category', uniq=['L', 'M']),
    S('sub_category', 'Sub Category', uniq=['L', 'N'], over=dict(M=dict(ref=['category', 'M']))),
    S('equipment_master', 'Equipment Master', uniq=['C', 'F'],
      over=dict(D=dict(ref=['category', 'M']), E=dict(ref=['sub_category', 'N'], refBy='D', refByCol='M'))),
    S('associated_room', 'Associated Room', uniq=['B', 'C']),
    S('function_room_features', 'Function Room Features', uniq=['J', 'K']),
    S('function_room_setup_style', 'Function Room Setup Style', uniq=['N', 'O'], lab=dict(R='Minimum Pax', S='Maximum Pax'),
      rules=[dict(t='lte', a='R', b='S', msg='Maximum Pax must be the same as or more than Minimum Pax.')]),
    S('cancellation_policy', 'Cancellation Policy', uniq=[['N', 'P']], lab=dict(P='Days From', Q='Days To'),
      rules=[dict(t='lte', a='P', b='Q', msg='Days To must be the same as or more than Days From.')]),
    S('function_room_1', 'Function Room 1', uniq=['B', 'C']),
    S('function_room_2', 'Function Room 2', uniq=[['L', 'M']]),
    S('function_room_3', 'Function Room 3', uniq=[['L', 'M']]),
    S('function_room_4', 'Function Room 4', uniq=[['M', 'N']]),
    S('event_types', 'Event Types', uniq=['K', 'L']),
    S('banquet_menu_master', 'Banquet Menu Master', uniq=[['B', 'C', 'M']], opt='M', lay=dict(hdr=17, start=19, cols='BCDEFGHIJKLMNOP'), over=dict(E=dict(ref=['pos_menu_groups', 'L']))),
    S('item_classification', 'Item Classification', uniq=['B'],
      fml=dict(C=dict(src='B', mod='banquet_menu_master', key='B', ret='C'), D=dict(src='B', mod='banquet_menu_master', key='B', ret='E'))),
    S('service_managers', 'Service Managers', uniq=['B', 'C'], opt='GI', over=dict(F=dict(emails=True), G=dict(emails=True))),
  ],
  side=dict(banquet_block_reasons='Block Reasons', pos_menu_groups='POS Menu Groups', reservation_status='Reservation Status', banquet_menu_groups='Banquet Menu Groups',
            function_room_setup_style='Setup Styles', cancellation_policy='Cancellation Policy', function_room_1='Function Room 1', function_room_2='Function Room 2 (Associated Rooms)',
            function_room_3='Function Room 3 (Features)', function_room_4='Function Room 4 (Seating)', banquet_menu_master='Banquet Menu Master', item_classification='Item Classification',
            function_room_features='Room Features', associated_room='Associated Room', equipment_master='Equipment Master', sub_category='Sub Category', service_managers='Service Managers'),
  info=dict(function_room_2='Link each Function Room to its Associated Rooms. Both are chosen from your earlier screens.',
            function_room_3='Link each Function Room to its Features. Both are chosen from your earlier screens.',
            function_room_4='Link each Function Room to the seating styles it supports and the capacity for each.',
            item_classification='Item code is chosen from the Banquet Menu Master. Item name and POS menu group fill in by themselves.',
            reservation_status='Pick a colour for each status. It is saved as the cell colour in the Colour column.'))

MM = dict(key='mm', title='MATERIALS MANAGEMENT', nice='Materials Management', file='Materials_Management', wb='MM.xlsx', draft='ids_mm_draft_v1',
  optional=[6],
  sheets=[
    S('stores_creation', 'Stores Creation', uniq=['B', 'C'], opt='G', over=dict(G=dict(k='list', ref=['stores_creation', 'C'], hint='Only for a Sub Store: choose its Main Store'))),
    S('item_groups', 'Item Groups', uniq=['L', 'M']),
    S('item_locations', 'Item Locations', uniq=['J', 'K']),
    S('inventory_master', 'Inventory Master', uniq=['B'],
      rules=[dict(t='prefix', col='B', by='E', mod='item_groups', key='M', ret='L', n=3, msg='The first 3 digits of the item code must be the Group Code of the selected Item Group')]),
    S('terms_of_payment', 'Terms of Payment', uniq=['K', 'L']),
    S('vendor_master', 'Vendor Master', uniq=['B', 'D'], opt='C', over=dict(B=dict(starts='SUP', hint='7 characters. First 3 must be SUP, e.g. SUPA001'))),
  ],
  side=dict(stores_creation='Stores', item_groups='Item Groups', item_locations='Item Locations', inventory_master='Inventory Master', terms_of_payment='Terms of Payment', vendor_master='Vendor Master'),
  info=dict(terms_of_payment='IDS already holds the shell standard terms (100, 10D, 15D, 30D ...). Add only your own, with a new code.',
            inventory_master='Item code has 8 digits. The first 3 digits are the Group Code of the Item Group you choose.'))

HR = dict(key='hr', title='HR & PAYROLL', nice='HR & Payroll', file='HR_Payroll', wb='HR.xlsx', draft='ids_hr_draft_v1',
  optional=[],
  sheets=[
    S('bank_definition', 'Bank Definition', uniq=['B', 'C'], opt='FLMN', over=dict(N=dict(emails=True))),
    S('branch_code_definition', 'Branch Code Definition', uniq=[['B', 'D']], opt='HNOP',
      fml=dict(C=dict(src='B', mod='bank_definition', key='B', ret='C')), over=dict(B=dict(ref=['bank_definition', 'B']), P=dict(emails=True))),
    S('language_definition', 'Language Definition', uniq=['K', 'L']),
    S('grade_definition', 'Grade Definition', uniq=['K', 'L']),
    S('ed_code_definition', 'ED Code Definition', uniq=['N', 'O'], opt='S'),
    S('attendance_code_definition', 'Attendance Code Definition', uniq=['K', 'L']),
    S('property_attendance_defn', 'Property Attendance Defn', uniq=['N'],
      fml=dict(O=dict(src='N', mod='attendance_code_definition', key='K', ret='L')), over=dict(N=dict(ref=['attendance_code_definition', 'K']))),
    S('category_code_definition', 'Category Code Definition', uniq=['B', 'D']),
    S('employee_master_1', 'Employee Master 1', uniq=['B'],
      opt=['E', 'H', 'I', 'L', 'M', 'O', 'P', 'Q', 'S', 'X', 'Y', 'AA', 'AB', 'AC', 'AD', 'AE', 'AF', 'AG', 'AH', 'AI'],
      lab=dict(R='Residential Address 1', S='Residential Address 2', T='Residential City', U='Residential State', V='Residential Country', W='Residential Pin Code', X='Residential Telephone', Y='Residential Email ID', Z='Residential Mobile',
               AA='Permanent Address 1', AB='Permanent Address 2', AC='Permanent City', AD='Permanent State', AE='Permanent Country', AF='Permanent Pin Code', AG='Permanent Telephone', AH='Permanent Email ID', AI='Additional Info'),
      over=dict(AH=dict(email=True), Y=dict(email=True))),
    S('employee_master_2', 'Employee Master 2', opt='FGIJKL',
      link=dict(to='employee_master_1', show=['B', 'F', 'D'], fml=dict(B="'Employee Master 1'!B{r}", C="CONCATENATE('Employee Master 1'!C{r},\" \",'Employee Master 1'!D{r},\" \",'Employee Master 1'!E{r},\" \",'Employee Master 1'!F{r})"), calc=dict(B=['B'], C=['C', 'D', 'E', 'F'])),
      over=dict(I=dict(ref=['bank_definition', 'C']), J=dict(ref=['branch_code_definition', 'E']))),
    S('employee_master_3', 'Employee Master 3',
      link=dict(to='employee_master_1', show=['B', 'F', 'D'], fml=dict(D="'Employee Master 1'!B{r}", E="CONCATENATE('Employee Master 1'!C{r},\" \",'Employee Master 1'!D{r},\" \",'Employee Master 1'!E{r},\" \",'Employee Master 1'!F{r})"), calc=dict(D=['B'], E=['C', 'D', 'E', 'F'])),
      over=dict(G=dict(ref=['grade_definition', 'L']), J=dict(ref=['category_code_definition', 'D']))),
    S('employee_master_4', 'Employee Master 4', uniq=[['L', 'N']],
      fml=dict(M=dict(src='L', mod='employee_master_1', key='B', ret=['C', 'D', 'E', 'F'])),
      over=dict(L=dict(k='list', ref=['employee_master_1', 'B']), N=dict(k='list', ref=['ed_code_definition', 'N']))),
  ],
  side=dict(branch_code_definition='Branch Codes', ed_code_definition='ED Codes', attendance_code_definition='Attendance Codes', property_attendance_defn='Property Attendance', category_code_definition='Category Codes',
            employee_master_1='Employee Master 1 (Personal)', employee_master_2='Employee Master 2 (Joining & Pay)', employee_master_3='Employee Master 3 (Job)', employee_master_4='Employee Master 4 (ED Amounts)'),
  info=dict(employee_master_2='One row appears for every employee you entered on Employee Master 1. Fill in joining and pay details.',
            employee_master_3='One row appears for every employee you entered on Employee Master 1. Fill in the job details.',
            employee_master_4='Choose the employee and the earning / deduction code, then enter the fixed amount. An employee can have many rows.'))

MNT = dict(key='mnt', title='MAINTENANCE MANAGEMENT', nice='Maintenance Management', file='Maintenance_Management', wb='MNT.xlsx', draft='ids_mnt_draft_v1',
  optional=[],
  sheets=[
    S('locations', 'Define Locations', uniq=['K', 'L']),
    S('equipment_category', 'Define Equipment Category', uniq=['K', 'L']),
    S('cost_category', 'Define Cost Category', uniq=['K', 'L']),
    S('shifts', 'Define Shifts', uniq=['N', 'O']),
    S('service_types', 'Define Service Types', uniq=['K', 'L']),
    S('service_rhythms', 'Define Service Rhythms', uniq=['L', 'M']),
    S('skills', 'Define Skills', uniq=['K', 'L']),
    S('employees', 'Define Employees', uniq=['L']),
    S('complaint_priorities', 'Def Complaint Priorities', uniq=['M', 'N'], over=dict(Q=dict(k='color', req=True), P=dict(gen=True))),
    S('complaint_types', 'Complaint Types', uniq=['J', 'K']),
    S('equipment_master', 'Equipment Master', uniq=['B']),
  ],
  side=dict(), info=dict())

MODULES = [ACR, FIN, HK, BQT, MM, HR, MNT]
