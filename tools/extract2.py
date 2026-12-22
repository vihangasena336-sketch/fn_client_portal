"""Builds config.js + template.js for the six additional IDS modules directly from the supplied IDS Shell workbooks.
Layout, headers, limits, lists and example rows are read from the workbooks (never typed in). spec2.py adds only unique keys,
optional columns, auto columns and screen links. Run:  python3 extract2.py <dir with ACR.xlsx ...> <out dir>"""
import sys, re, json, zipfile, base64, warnings, datetime, os
warnings.filterwarnings('ignore')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import openpyxl
from openpyxl.utils import get_column_letter as L, column_index_from_string as CI
from extract import sheetfiles, parse_dvs, inrange, num, sval
import spec2

TYPOS = [('Speicific', 'Specific'), ('Deetails', 'Details'), ('numberic', 'numeric'), ('Cdoe', 'Code'), ('udpate', 'update'), ('specifc', 'specific'), ('chacaters', 'characters'),
         ('charactrs', 'characters'), ('Calcualtion', 'Calculation'), ('selcted', 'selected'), ('Dfault', 'Default'), ('CUrrency', 'Currency'), ('charcaters', 'characters'),
         ('charactgers', 'characters'), ('Probabtion', 'Probation'), ('detais', 'details'), ('Blanace', 'Balance'), ('Executies', 'Executives'), ('Tab;e', 'Table'),
         ('Input Table Table', 'Input Table'), ('selecte ', 'select '), ('Specifc', 'Specific'), ('specifc', 'specific'), ('Cancelaltion', 'Cancellation'), ('charcters', 'characters')]
def fixtypos(t):
    for a, b in TYPOS: t = t.replace(a, b)
    return re.sub(r'\s+', ' ', t).strip()

def hmerge(ws, r, c):
    return any(m.min_row <= r <= m.max_row and m.min_col <= c <= m.max_col and m.max_col > m.min_col for m in ws.merged_cells.ranges)
def vmerge(ws, r, c):
    return any(m.min_row == r and m.max_row > r and m.min_col <= c <= m.max_col for m in ws.merged_cells.ranges)

def layout(ws, sp):
    if sp.get('lay'):
        l = sp['lay']; cols = [CI(x) for x in l['cols']] if isinstance(l['cols'], str) else l['cols']
        return l['hdr'], l['start'], [L(c) for c in cols]
    mk = None
    for row in ws.iter_rows(min_row=1, max_row=30):
        for c in row:
            if isinstance(c.value, str) and len(c.value) < 40 and re.search(r'input tab', c.value, re.I): mk = c; break
        if mk: break
    if mk is None: raise Exception('no input table marker on ' + ws.title)
    col = mk.column; hdr = None
    for rr in range(mk.row + 1, mk.row + 4):
        v = ws.cell(rr, col).value
        if v is not None and str(v).strip() and not re.match(r'Property Spe', str(v).strip(), re.I): hdr = rr; break
    cols = []; cc = col
    while cc < col + 60:
        if ws.cell(hdr, cc).value is None and not hmerge(ws, hdr, cc): break
        cols.append(cc); cc += 1
    start = hdr + (2 if vmerge(ws, hdr, col) else 1)
    return hdr, start, [L(c) for c in cols]

def example_start(ws):
    for row in ws.iter_rows(min_row=1, max_row=8):
        for c in row:
            if isinstance(c.value, str) and (c.value.strip().lower().startswith('example') or c.value.strip().lower() == 'shell standard'): return c
    return None

def build_module(M, wbdir):
    path = os.path.join(wbdir, M['wb'])
    z = zipfile.ZipFile(path); files, dnames = sheetfiles(z)
    wb = openpyxl.load_workbook(path); wbv = openpyxl.load_workbook(path, data_only=True)
    idmap = {sp['sheet']: sp['id'] for sp in M['sheets']}
    lst = wb['List']; lists = {}; refs = {}
    for nm, t in dnames.items():
        m = re.match(r"'?([^'!]+?)'?!\$([A-Z]+)\$(\d+)(?::\$([A-Z]+)\$(\d+))?$", t)
        if not m: continue
        sh, c1, r1, c2, r2 = m.groups(); r2 = r2 or r1
        if sh == 'List': lists[nm] = [sval(lst.cell(r, CI(c1)).value) for r in range(int(r1), int(r2) + 1) if lst.cell(r, CI(c1)).value is not None]
        elif sh in idmap: refs[nm] = (idmap[sh], c1)
    mods = []
    for n, sp in enumerate(M['sheets'], 1):
        ws = wb[sp['sheet']]; wv = wbv[sp['sheet']]; fpath = files[sp['sheet']]; dv = parse_dvs(z, fpath)
        hdr, start, cols = layout(ws, sp)
        # last validated row of the table decides the row limit
        lastrow = 0
        for d in dv:
            for part in d['sq']:
                mm = re.match(r'([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$', part)
                if not mm: continue
                c1 = CI(mm.group(1)); c2 = CI(mm.group(3)) if mm.group(3) else c1; r2 = int(mm.group(4)) if mm.group(4) else int(mm.group(2))
                if any(c1 <= CI(c) <= c2 for c in cols): lastrow = max(lastrow, r2)
        mx = sp.get('max') or (lastrow - start + 1)
        note = ''
        for r in ws.iter_rows(min_row=1, max_row=22):
            for c in r:
                if isinstance(c.value, str) and len(c.value) > 40 and not c.value.startswith('=') and 'Table of Content' not in c.value and not re.match(r'Property Spe', c.value): note = c.value.strip(); break
            if note: break
        note = fixtypos(note) or 'Please update your property specific %s details.' % sp['sheet']
        note = re.sub(r"\s*Don.t copy[^.]*\.?", '', note).strip()
        m = dict(id=sp['id'], n=n, sheet=sp['sheet'], file=fpath, note=note, max=mx, uniq=sp.get('uniq', []), cols=[], init=[], hdr=hdr, start=start)
        opt = sp.get('opt', []); opt = list(opt) if isinstance(opt, str) else opt
        sub = hdr + 1 if (start - hdr == 2) else None
        def dvfor(ref_col, rows):
            for r in rows:
                hit = None; ref = ref_col + str(r)
                for d in dv:
                    if inrange(ref, d['sq']): hit = d
                if hit: return hit
            return None
        def colprops(cl):
            d = dvfor(cl, [start + mx - 1, start, start + 20]); c = dict(k='text'); hint = ''
            if d:
                t = d['type']; op = d['op']; f1 = d['f1']; f2 = d['f2']
                def bounds(isint):
                    a = num(f1) if f1 is not None else None; b = num(f2) if f2 is not None else None
                    if op in (None, 'between'): return a, b
                    if op == 'equal': return a, a
                    if op == 'lessThanOrEqual': return None, a
                    if op == 'lessThan': return None, (a - 1 if isint and a is not None else a)
                    if op == 'greaterThanOrEqual': return a, None
                    if op == 'greaterThan': return (a + 1 if isint and a is not None else a), None
                    return None, None
                if t == 'textLength':
                    mn, mxx = bounds(True)
                    if mn is not None: c['min'] = int(mn)
                    if mxx is not None: c['max'] = int(mxx)
                elif t == 'whole':
                    mn, mxx = bounds(True); c['k'] = 'int'; c['min'] = int(mn) if mn is not None else 0
                    if mxx is not None: c['max'] = int(mxx)
                elif t == 'decimal':
                    mn, mxx = bounds(False); c['k'] = 'dec'; c['min'] = mn if mn is not None else 0
                    if mxx is not None: c['max'] = mxx
                elif t == 'date': c['k'] = 'date'
                elif t == 'time': c['k'] = 'time'
                elif t == 'list':
                    f = (f1 or '').strip()
                    if f.startswith('"'): c['k'] = 'list'; c['opts'] = [x.strip() for x in f.strip('"').split(',')]
                    elif f in lists: c['k'] = 'list'; c['opts'] = lists[f]
                    elif f in refs: c['k'] = 'list'; c['ref'] = list(refs[f])
                    else:
                        mm = re.match(r"'?([^'!]+?)'?!\$([A-Z]+)\$(\d+):\$([A-Z]+)\$(\d+)$", f)
                        if mm and mm.group(1) in idmap: c['k'] = 'list'; c['ref'] = [idmap[mm.group(1)], mm.group(2)]
                        else: raise Exception('unresolved list %s %s %s' % (sp['sheet'], cl, f))
                if d.get('prompt'): hint = d['prompt']
            if hint: c['hint'] = hint
            return c
        # labels (two-row headers: group + sub heading)
        labels = {}; group = ''
        for cl in cols:
            ci = CI(cl); h = ws.cell(hdr, ci).value; s = ws.cell(sub, ci).value if sub else None
            h = '' if h is None else re.sub(r'\s+', ' ', str(h)).strip(); s = '' if s is None else re.sub(r'\s+', ' ', str(s)).strip()
            if h and h != 'None': group = h
            if s: labels[cl] = (group + ' ' + s) if (group and group.lower() != s.lower() and h != s) else s
            else: labels[cl] = h if h != 'None' else group
        labels.update(sp.get('lab', {}))
        ex = example_start(ws); exrows = None
        if ex is not None:
            exhdr = None
            for rr in range(ex.row + 1, ex.row + 4):
                if ws.cell(rr, ex.column).value is not None and not re.match(r'Property Spe', str(ws.cell(rr, ex.column).value), re.I): exhdr = rr; break
            exrow = (exhdr or ex.row + 2) + (start - hdr)
        for i, cl in enumerate(cols):
            c = colprops(cl); c.update(c=cl, h=fixtypos(labels[cl]), req=(cl not in opt))
            if ex is not None:
                ev = wv.cell(exrow, ex.column + i).value
                if isinstance(ev, str) and ev.startswith('='): ev = ''
                if isinstance(ev, datetime.datetime): ev = ev.strftime('%Y-%m-%d')
                c['ex'] = sval(ev).replace('\xa0', '').strip()
            m['cols'].append(c)
        for cl, upd in (sp.get('fml') or {}).items():
            c = m['cols'][cols.index(cl)]; c.update(k='formula', req=False, lk=upd); c.pop('min', None); c.pop('max', None); c.pop('opts', None); c.pop('ref', None)
        if sp.get('link'):
            lk = sp['link']; m['link'] = dict(to=lk['to'], show=lk['show'], fml=lk.get('fml'), calc=lk.get('calc'))
            for cl in (lk.get('calc') or {}):
                c = m['cols'][cols.index(cl)]; c.update(k='formula', req=False); c.pop('min', None); c.pop('max', None); c.pop('ref', None); c.pop('opts', None)
        for cl, upd in (sp.get('over') or {}).items():
            c = m['cols'][cols.index(cl)]
            if 'ref' in upd or upd.get('k') == 'list':
                for key in ('min', 'max', 'opts'): c.pop(key, None)
            c.update(upd)
            if upd.get('k') == 'color': c['k'] = 'color'; c['req'] = bool(upd.get('req', False))
        if sp.get('rules'): m['rules'] = sp['rules']
        # keep the example (shell) value only where it is a plain sample
        mods.append(m)
    byid = {m['id']: m for m in mods}
    # sanity: every ref points to a real screen and column
    for m in mods:
        for c in m['cols']:
            if c.get('ref'):
                assert c['ref'][0] in byid, (m['id'], c['c'], c['ref'])
                assert any(x['c'] == c['ref'][1] for x in byid[c['ref'][0]]['cols']), (m['id'], c['c'], c['ref'])
            if c.get('lk'):
                lk = c['lk']; assert lk['mod'] in byid and any(x['c'] == lk['key'] for x in byid[lk['mod']]['cols']), (m['id'], c['c'], lk)
    cfg = dict(modules=mods, optional=M['optional'], toc=[], suite=M['key'],
               meta=dict(title=M['title'], file=M['file'], key=M['draft'], nice=M['nice']), side=M.get('side', {}), info=M.get('info', {}))
    return cfg, path

if __name__ == '__main__':
    wbdir, out = sys.argv[1], sys.argv[2]
    only = sys.argv[3:] or None
    for M in spec2.MODULES:
        if only and M['key'] not in only: continue
        cfg, path = build_module(M, wbdir)
        os.makedirs(os.path.join(out, M['key']), exist_ok=True)
        open(os.path.join(out, M['key'], 'config.js'), 'w').write('window.IDS_CONFIG=' + json.dumps(cfg, ensure_ascii=False, indent=1) + ';\n')
        open(os.path.join(out, M['key'], 'template.js'), 'w').write('window.TEMPLATE_B64="%s";\n' % base64.b64encode(open(path, 'rb').read()).decode())
        print(M['key'], len(cfg['modules']), 'screens', os.path.getsize(path))
