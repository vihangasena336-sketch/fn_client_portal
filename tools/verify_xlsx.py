import zipfile,re,sys,warnings,hashlib
warnings.filterwarnings('ignore')
import openpyxl
def info(path):
    z=zipfile.ZipFile(path); d={}
    for n in z.namelist():
        if n.startswith('xl/worksheets/sheet'):
            x=z.read(n).decode('utf8')
            d[n]=dict(f=len(re.findall(r'<f[ >]',x)),dv=len(re.findall(r'<dataValidation ',x)),x14=len(re.findall(r'<x14:dataValidation ',x)),merge=len(re.findall(r'<mergeCell ',x)),prot='<sheetProtection' in x,cf=len(re.findall(r'<conditionalFormatting',x)))
    other={n:hashlib.md5(z.read(n)).hexdigest() for n in z.namelist() if not n.startswith('xl/worksheets/sheet') and n not in('xl/workbook.xml','[Content_Types].xml')}
    return z,d,other
def cmp(tpl,out,label):
    zt,dt,ot=info(tpl); zo,do,oo=info(out); bad=[]
    if set(zt.namelist())!=set(zo.namelist()): bad.append('file list differs')
    for k in dt:
        if dt[k]!=do.get(k): bad.append((k,dt[k],do.get(k)))
    for k in ot:
        if k in oo and ot[k]!=oo[k]: bad.append('part changed: '+k)
    wt=zt.read('xl/workbook.xml').decode(); wo=zo.read('xl/workbook.xml').decode()
    names=lambda w:re.findall(r'<sheet name="([^"]+)"[^>]*?(state="hidden")?',w)
    if re.findall(r'<sheet [^>]*>',wt)!=re.findall(r'<sheet [^>]*>',wo): bad.append('sheet list/order/state differs')
    if re.findall(r'<definedName.*?</definedName>',wt)!=re.findall(r'<definedName.*?</definedName>',wo): bad.append('defined names differ')
    wb=openpyxl.load_workbook(out); 
    print(label,'sheets',len(wb.sheetnames),'| template-vs-output structure differences:',bad or 'NONE',
          '| formulas',sum(v['f'] for v in dt.values()),'->',sum(v['f'] for v in do.values()),
          '| DV',sum(v['dv']+v['x14'] for v in dt.values()),'->',sum(v['dv']+v['x14'] for v in do.values()),
          '| fullCalcOnLoad','fullCalcOnLoad="1"' in wo)
    return bad
b1=cmp('../wb/GS.xlsx','/tmp/gs_full.xlsx','GS'); b2=cmp('../wb/POS.xlsx','/tmp/pos_out.xlsx','POS')
sys.exit(1 if (b1 or b2) else 0)
