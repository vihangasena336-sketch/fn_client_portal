# Per-sheet specification. Everything structural (header text, limits, lists, example rows, init rows) is read from the workbook;
# this table only says WHERE each input table is and which cells are optional / linked.
O=dict(req=False)
YN=['Yes','No']
GS_NAMES={ # defined names -> static lists (from the hidden 'List' sheet)
 'Currency_Type':['Currency','Travellers Cheque'],'Currency_Local_Foreign':['Local','Foreign'],'Currency_Million_Lakhs':['Millions','Lakhs']}
GS=[
 dict(id='property_details',n=1,sheet='Property Details',form=True,vcol='K',rows=list(range(4,21)),
      lab={4:'Property Code',5:'Property Name',6:'Short Name',7:'Address Line 1',8:'Address Line 2',9:'Address Line 3',10:'City',11:'State',12:'Country',13:'Zip Code',14:'Telephone No',15:'Email ID',16:'Web Address',17:'GST Number',18:'PAN Number',19:'TIN Number',20:'CIN Number'},
      opt={8,9,13,14,15,16,17,18,19,20},email={15},ex_col='C',max=1,uniq=[]),
 dict(id='auto_email',n=2,sheet='Auto Email Credentials',form=True,vcol='K',rows=[4,5,6,7,8],
      lab={4:'Email ID',5:'Password',6:'SMTP Address',7:'Port Number',8:'SSL (True / False)'},opt=set(),email={4},ex_col='D',max=1,
      over={8:dict(k='list',opts=['True','False']),7:dict(k='int',min=1,max=65535,hint='Port number, e.g. 587')}),
 dict(id='departments',n=3,sheet='Departments',hdr=4,start=5,max=200,cols='MNO',uniq=['N','M']),
 dict(id='cost_centers',n=4,sheet='Cost Centers',hdr=4,start=5,max=200,cols='MNO',uniq=['N','M']),
 dict(id='designations',n=5,sheet='Designations',hdr=4,start=5,max=1000,cols='MNOP',uniq=['M','N']),
 dict(id='uom',n=6,sheet='Unit of Measurement',hdr=4,start=5,max=1000,cols='NO',uniq=['O','N']),
 dict(id='reason_codes',n=7,sheet='Reason Codes',hdr=4,start=5,max=500,cols='MNO',uniq=[['M','N']]),
 dict(id='currencies',n=8,sheet='Currencies',hdr=13,start=14,max=90,cols='EFGHIJKLMN',uniq=['E','F'],exhdr=4),
 dict(id='exchange_rates',n=9,sheet='Exchange Rates',hdr=4,start=5,max=100,cols='OP',uniq=['O'],noinit=True),
 dict(id='tax_codes',n=10,sheet='Tax Codes',hdr=4,start=6,max=26,cols='OPQRSTU',uniq=['O','P'],subhdr=5,
      over=dict(R=dict(h='FOM'),S=dict(h='POS'),T=dict(h='BQT'),U=dict(h='PUR'))),
 dict(id='tax_structures',n=11,sheet='Tax Structures',hdr=13,start=14,max=50,cols='BCDEFGHIJKLMNOPQR',uniq=['B'],
      exhdr=4,dyn=dict(mod='tax_codes',col='O',first='C',last='Q'),pct='CDEFGHIJKLMNOPQ',optcols='CDEFGHIJKLMNOPQR'),
 dict(id='credit_cards',n=12,sheet='Setup Credit Cards',hdr=4,start=5,max=30,cols='OPQ',uniq=['O']),
 dict(id='religions',n=13,sheet='Religions',hdr=4,start=5,max=30,cols='NO',uniq=['N','O']),
 dict(id='occupations',n=14,sheet='Occupations',hdr=4,start=5,max=30,cols='NO',uniq=['N','O']),
 dict(id='upi_mode',n=15,sheet='UPI Mode',hdr=4,start=5,max=190,cols='NOP',uniq=['O','N']),
 dict(id='user_creation_1',n=16,sheet='User Creation 1',hdr=13,start=14,max=100,cols='BCDEFGHIJKLMNOPQR',uniq=['B','C'],exhdr=4),
 dict(id='user_creation_2',n=17,sheet='User Creation 2',hdr=13,start=14,max=100,cols='FGHIJK',link=dict(to='user_creation_1',show=['B']),formula='F',exhdr=4),
]
GS_OPT=[2,6,9,10,11,12,15,16,17]
GS_REFS={'Designations':None}
POS_NAMES={'Yes_No':YN,'Round_Off':['None','Nearer','Higher','Lower'],'Res_Type':['Normal','Room Service','Fast Food','Banquets','Shops','Bakery Module'],
 'Menu_Type':['Food','Liquor','Soft Drink','Tobacco','Others'],'KOT_No_Type':['Auto Generation','Validate KOT Book','Manual Entry']}
POS_REFS={'Outlets':('setup_outlets','B'),'Sessions':('outlet_sessions','K'),'Kot_Types':('outlet_order_types','K'),'Menu_Group_Names':('menu_groups','L'),
 'Kitchen_Codes':('kitchens','K'),'Touch_Screen_Groups_Name':('touch_screen_groups','L')}
POS=[
 dict(id='setup_outlets',n=1,sheet='Setup Outlets',hdr=15,start=17,max=33,cols='BCDEFGHIJKLMN',uniq=['B','C'],exhdr=5),
 dict(id='outlet_sessions',n=2,sheet='Outlet Sessions',hdr=5,start=7,max=25,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='outlet_order_types',n=3,sheet='Outlet Order Types',hdr=5,start=7,max=25,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='link_outlet_sessions',n=4,sheet='Link Outlet Sessions',hdr=5,start=7,max=194,cols='MNOPQ',uniq=[['M','N']],exhdr=5),
 dict(id='link_outlet_order_types',n=5,sheet='Link Outlet Order Types',hdr=5,start=7,max=194,cols='MNOPQ',uniq=[['M','O']],exhdr=5,formula='NP'),
 dict(id='nc_departments',n=6,sheet='Departments for NC',hdr=5,start=7,max=25,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='menu_groups',n=7,sheet='Menu Groups',hdr=5,start=7,max=294,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='servers',n=8,sheet='Servers or Stewards',hdr=5,start=7,max=94,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='touch_screen_groups',n=9,sheet='Touch Screen Groups',hdr=5,start=7,max=294,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='table_master',n=10,sheet='Restaurant Table Master',hdr=5,start=7,max=25,cols='LMNO',uniq=[['L','M']],exhdr=5),
 dict(id='kitchens',n=11,sheet='Kitchens',hdr=5,start=7,max=25,cols='KLM',uniq=['K','L'],exhdr=5),
 dict(id='open_item_definition',n=12,sheet='Open Item Definition',hdr=5,start=7,max=25,cols='LMNO',uniq=['L'],exhdr=5,noinit=True),
 dict(id='menu_master',n=13,sheet='Menu Master',hdr=17,start=19,max=4981,cols='BCDEFGHIJKLMNOPQR',uniq=[['B','C','O']],exhdr=5,optcols='O'),
 dict(id='group_modifiers',n=14,sheet='Group Modifiers',hdr=5,start=7,max=25,cols='JK',uniq=['J','K'],exhdr=5),
 dict(id='modifier_master',n=15,sheet='Modifier Master',hdr=5,start=7,max=194,cols='LMNO',uniq=['L','M'],exhdr=5),
 dict(id='link_items_groups',n=16,sheet='Link Items Groups',hdr=5,start=7,max=194,cols='MNOPQ',uniq=[['M','O','Q']],exhdr=5,formula='NP'),
]
POS_OPT=[12,14,15,16]
