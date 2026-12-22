import sys,re,json,zipfile,base64,warnings,datetime
warnings.filterwarnings('ignore')
import openpyxl
from openpyxl.utils import get_column_letter as L, column_index_from_string as CI
from xml.etree import ElementTree as ET
sys.path.insert(0,'.')
import spec
NSM='{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
X14='{http://schemas.microsoft.com/office/spreadsheetml/2009/9/main}'
XM='{http://schemas.microsoft.com/office/excel/2006/main}'
def sheetfiles(z):
    wb=ET.fromstring(z.read('xl/workbook.xml')); rels=ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))
    rm={r.get('Id'):r.get('Target') for r in rels}
    out={}
    for sh in wb.find(NSM+'sheets'):
        rid=sh.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
        out[sh.get('name')]=rm[rid]
    names={}
    dn=wb.find(NSM+'definedNames')
    if dn is not None:
        for d in dn:
            if d.get('localSheetId') is None and '[' not in (d.text or ''): names[d.get('name')]=d.text
    return out,names
def parse_dvs(z,path):
    root=ET.fromstring(z.read('xl/'+path)); res=[]
    dvs=root.find(NSM+'dataValidations')
    if dvs is not None:
        for d in dvs:
            f1=d.find(NSM+'formula1'); f2=d.find(NSM+'formula2')
            res.append(dict(type=d.get('type'),op=d.get('operator'),f1=f1.text if f1 is not None else None,f2=f2.text if f2 is not None else None,sq=d.get('sqref').split(),prompt=d.get('prompt'),x14=False))
    for d in root.iter(X14+'dataValidation'):
        f1=d.find(X14+'formula1'); sq=d.find(XM+'sqref')
        res.append(dict(type=d.get('type'),op=d.get('operator'),f1=f1.find(XM+'f').text if f1 is not None else None,f2=None,sq=sq.text.split(),prompt=d.get('prompt'),x14=True))
    return res
def inrange(ref,sq):
    m=re.match(r'([A-Z]+)(\d+)$',ref); c=CI(m.group(1)); r=int(m.group(2))
    for part in sq:
        mm=re.match(r'([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$',part)
        if not mm: continue
        c1=CI(mm.group(1)); r1=int(mm.group(2)); c2=CI(mm.group(3)) if mm.group(3) else c1; r2=int(mm.group(4)) if mm.group(4) else r1
        if c1<=c<=c2 and r1<=r<=r2: return True
    return False
def num(x):
    try: return float(x) if '.' in str(x) else int(x)
    except: return None
def sval(v):
    if v is None: return ''
    if isinstance(v,float) and v==int(v): v=int(v)
    if isinstance(v,float): return repr(round(v,10))
    if isinstance(v,(datetime.time,)): return v.strftime('%H:%M')
    return str(v).strip()
TYPOS=[('Descripiton can be 10 characters, UOM can be 3 charactgers','Description can be 10 characters, UOM can be up to 30 characters'),('charactgers','characters'),('charcaters','characters'),('specifc','specific'),('numberic','numeric'),('Detais','Details'),('Incusive','Inclusive'),('Desgination','Designation'),('updte','update'),('updated property specific','update property specific'),('Descripiton','Description'),('Should be selected','should be selected')]
def fixtypos(t):
    for a,b in TYPOS: t=t.replace(a,b)
    return t
def build(name,path,SPEC,NAMES,OPTN,REFS_extra=None):
    z=zipfile.ZipFile(path); files,dnames=sheetfiles(z)
    wb=openpyxl.load_workbook(path); wbv=openpyxl.load_workbook(path,data_only=True)
    idmap={m['sheet']:m['id'] for m in SPEC}
    toc=[(wb.worksheets[0].cell(r,CI('H') if name=='gs' else 3).value, wb.worksheets[0].cell(r,CI('I') if name=='gs' else 3).value) for r in range(4,25)]
    # resolve defined names
    lists={}; refs={}
    lst=wb['List']
    def rng(txt):
        m=re.match(r"'?([^'!]+)'?!\$([A-Z]+)\$(\d+):\$([A-Z]+)\$(\d+)$",txt.replace('$','$'))
        return m
    for nm,t in dnames.items():
        m=re.match(r"'?([^'!]+?)'?!\$([A-Z]+)\$(\d+)(?::\$([A-Z]+)\$(\d+))?$",t)
        if not m: continue
        sh,c1,r1,c2,r2=m.groups(); r2=r2 or r1
        if sh=='List':
            lists[nm]=[sval(lst.cell(r,CI(c1)).value) for r in range(int(r1),int(r2)+1) if lst.cell(r,CI(c1)).value is not None]
        elif sh in idmap: refs[nm]=(idmap[sh],c1)
    lists.update(NAMES)
    mods=[]
    for sp in SPEC:
        ws=wb[sp['sheet']]; wv=wbv[sp['sheet']]; path_=files[sp['sheet']]; dv=parse_dvs(z,path_)
        # note text
        note=''
        for r in ws.iter_rows(min_row=1,max_row=14):
            for c in r:
                if isinstance(c.value,str) and len(c.value)>70 and 'Table of Content' not in c.value: note=c.value.strip(); break
            if note: break
        note=fixtypos(note)
        m=dict(id=sp['id'],n=sp['n'],sheet=sp['sheet'],file=path_,note=re.sub(r"\s*Don.t copy[^.]*\.?",'',note).strip(),max=sp['max'],uniq=sp.get('uniq',[]),cols=[],init=[])
        if sp.get('form'):
            m.update(form=True,hdr=min(sp['rows']),start=min(sp['rows']))
        else:
            m.update(hdr=sp['hdr'],start=sp['start'])
        def dvfor(ref):
            hit=None
            for d in dv:
                if inrange(ref,d['sq']): hit=d
            return hit
        def colprops(ref,label):
            d=dvfor(ref); c=dict(k='text'); hint=''
            if d:
                t=d['type']; op=d['op']; f1=d['f1']; f2=d['f2']
                def bounds(isint):
                    a=num(f1) if f1 is not None else None; b=num(f2) if f2 is not None else None
                    if op in (None,'between'): return a,b
                    if op=='equal': return a,a
                    if op=='lessThanOrEqual': return None,a
                    if op=='lessThan': return None,(a-1 if isint and a is not None else a)
                    if op=='greaterThanOrEqual': return a,None
                    if op=='greaterThan': return (a+1 if isint and a is not None else a),None
                    return None,None
                if t=='textLength':
                    mn,mx=bounds(True); c['k']='text'
                    if mn is not None: c['min']=int(mn)
                    if mx is not None: c['max']=int(mx)
                elif t=='whole':
                    mn,mx=bounds(True); c['k']='int'
                    c['min']=int(mn) if mn is not None else 0
                    if mx is not None: c['max']=int(mx)
                elif t=='decimal':
                    mn,mx=bounds(False); c['k']='dec'; c['min']=mn if mn is not None else 0
                    if mx is not None: c['max']=mx
                elif t=='time': c['k']='time'; c['frac']=True
                elif t=='list':
                    f=(f1 or '').strip()
                    if f.startswith('"'): c['k']='list'; c['opts']=[x.strip() for x in f.strip('"').split(',')]
                    elif f in lists: c['k']='list'; c['opts']=lists[f]
                    elif f in refs: c['k']='list'; c['ref']=list(refs[f])
                    else:
                        mm=re.match(r"'?([^'!]+?)'?!\$([A-Z]+)\$(\d+):\$([A-Z]+)\$(\d+)$",f)
                        if mm and mm.group(1) in idmap: c['k']='list'; c['ref']=[idmap[mm.group(1)],mm.group(2)]
                        else: raise Exception('unresolved list %s %s'%(ref,f))
                if d.get('prompt'): hint=d['prompt']
            if hint: c['hint']=hint
            return c
        if sp.get('form'):
            for r in sp['rows']:
                ref='K%d'%r; c=colprops(ref,sp['lab'][r]); c.update(c='K',r=r,h=sp['lab'][r],req=(r not in sp.get('opt',set())))
                if r in sp.get('email',set()): c['email']=True
                if r in sp.get('over',{}): c.update(sp['over'][r])
                m['cols'].append(c)
                exv=sval(wv[sp['ex_col']+str(r)].value); c['ex']=exv
                v=sval(wv['K%d'%r].value)
            m['init']=[]
        else:
            first=CI(sp['cols'][0])
            exstart=None
            for rr in ws.iter_rows(min_row=1,max_row=14):
                for cc in rr:
                    if isinstance(cc.value,str) and cc.value.strip() in('Example Table','Shell Standard'): exstart=cc.column; break
                if exstart: break
            exhdr=sp.get('exhdr',sp['hdr']); exrow=exhdr+(sp['start']-sp['hdr'])
            for i,cl in enumerate(sp['cols']):
                ref=cl+str(sp['start']); hv=ws[cl+str(sp['hdr'])].value
                h=sval(hv) if not (isinstance(hv,str) and hv.startswith('=')) else ''
                if sp.get('subhdr') and sval(ws[cl+str(sp['subhdr'])].value): h=sval(ws[cl+str(sp['subhdr'])].value)
                c=colprops(ref,h); c.update(c=cl,h=h,req=True)
                if cl in sp.get('optcols',''): c['req']=False
                if cl in sp.get('pct',''): c['pct']=True; c['k']='dec'; c['min']=0; c['max']=99.99
                if sp['id']=='menu_master' and cl=='I': c['pct']=True
                if cl in sp.get('formula',''): c.update(k='formula',req=False)
                if sp['id']=='tax_structures' and cl=='R': c.update(k='text',max=15); c.pop('min',None)
                if sp['id']=='tax_structures' and cl=='B': c['req']=True
                if sp['id']=='tax_codes' and cl in 'RSTU': c['hint']='Select Yes or No'
                if sp['id'] in('user_creation_1',) and cl in 'EFGHIJKLMNOPQR': c['hint']='Select Yes, No or N/A'
                if sp['id']=='user_creation_2' and cl in 'GHIJK': c['hint']='Select Yes, No or N/A'
                if exstart:
                    ev=wv.cell(exrow,exstart+i).value
                    if c['k']=='formula' or (isinstance(ev,str) and ev.startswith('=')): ev=''
                    if isinstance(ev,(int,float)) and c.get('pct') and ev<=1: ev=round(ev*100,6)
                    if isinstance(ev,(int,float)) and c.get('frac'): ev=round(ev*1440); ev='%02d:%02d'%(ev//60,ev%60)
                    if isinstance(ev,datetime.time): ev=ev.strftime('%H:%M')
                    c['ex']=sval(ev)
                m['cols'].append(c)
            # init rows (shipped values inside the input table)
            if not sp.get('noinit'):
                r=sp['start']
                while r<sp['start']+sp['max']:
                    vals=[ '' if m['cols'][i]['k']=='formula' else sval(wv[cl+str(r)].value) for i,cl in enumerate(sp['cols'])]
                    if not any(vals): break
                    m['init'].append(vals); r+=1
        if sp.get('dyn'): m['dyn']=sp['dyn']
        if sp.get('link'): m['link']=sp['link']
        # lookup (formula) columns
        mods.append(m)
    byid={m['id']:m for m in mods}
    if name=='gs': byid['credit_cards']['cols'][1]['max']=99999999999.99
    if name=='pos': byid['outlet_sessions']['cols'][0]['min']=2
    else: byid['currencies']['cols'][0]['min']=3
    # formula lookups
    if name=='pos':
        byid['link_outlet_order_types']['cols'][1].update(lk=dict(src='M',mod='setup_outlets',key='B',ret='E'))
        byid['link_outlet_order_types']['cols'][3].update(lk=dict(src='O',mod='outlet_order_types',key='K',ret='L'))
        byid['link_items_groups']['cols'][1].update(lk=dict(src='M',mod='setup_outlets',key='B',ret='C'))
        byid['link_items_groups']['cols'][3].update(lk=dict(src='O',mod='menu_master',key='C',ret='D'))
        # list refs: Item code is filtered by outlet
        byid['link_items_groups']['cols'][2].update(k='list',ref=['menu_master','C'],refBy='M',refByCol='B')
        byid['link_items_groups']['cols'][2].pop('max',None)
        byid['link_items_groups']['cols'][2].pop('min',None)
        byid['link_items_groups']['cols'][4].update(k='list',ref=['group_modifiers','K'])
        byid['modifier_master']['cols'][3].update(k='list',ref=['group_modifiers','K'])
        # standard shell sessions are allowed in addition to the input table
        ws=wb['Outlet Sessions']; std=[]
        r=7
        while ws.cell(r,2).value: std.append(sval(ws.cell(r,2).value)); r+=1
        byid['link_outlet_sessions']['cols'][1]['extra']=std
        # Open Item Definition is Property Specific; Menu Type list
    else:
        byid['user_creation_1']['cols'][2].update(k='list',ref=['designations','N'])
        byid['user_creation_1']['cols'][2].pop('max',None)
        for c in byid['user_creation_1']['cols'][3:]: c.update(k='list',opts=['Yes','No','N/A'])
        for c in byid['user_creation_2']['cols'][1:]: c.update(k='list',opts=['Yes','No','N/A'])
        byid['designations']['cols'][3].update(k='list',opts=['Front Office','Payroll','Sales'])
        byid['reason_codes']['cols'][0].update(k='list')
        # exchange rate currency code must exist in Currencies
        byid['exchange_rates']['cols'][0].update(k='combo',ref=['currencies','E'])
    tocn={}
    return dict(modules=mods,optional=OPTN,toc=toc),z
if __name__=='__main__':
    import os
    out='out'; os.makedirs(out,exist_ok=True)
    for name,path,SPEC,NAMES,OPTN in [('gs','../wb/GS.xlsx',spec.GS,spec.GS_NAMES,spec.GS_OPT),('pos','../wb/POS.xlsx',spec.POS,spec.POS_NAMES,spec.POS_OPT)]:
        cfg,z=build(name,path,SPEC,NAMES,OPTN)
        cfg['suite']=name
        os.makedirs(out+'/'+name,exist_ok=True)
        open(out+'/%s/config.js'%name,'w').write('window.IDS_CONFIG='+json.dumps(cfg,ensure_ascii=False,indent=1)+';\n')
        b=base64.b64encode(open(path,'rb').read()).decode()
        open(out+'/%s/template.js'%name,'w').write('window.TEMPLATE_B64="%s";\n'%b)
        print(name,len(cfg['modules']),'modules',os.path.getsize(path))
