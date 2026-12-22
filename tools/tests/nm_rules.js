// Negative tests: wrong entries must be rejected with a clear message; mandatory / optional behaviour; links; mobile layout.
const L = require('./lib.js');
(async () => {
  const { b, p, errs } = await L.open(); await L.login(p, 'Hotel Rules', 'RUL');
  let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) { pass++; console.log('PASS', n); } else { fail++; console.log('FAIL', n, x || ''); } };
  const open = async k => { await p.click(`.mod[data-mod="${k}"]`); const f = p.frameLocator('#frame-' + k); await f.locator('#panel h2').first().waitFor(); return f; };
  const nav = async (f, n) => { await f.locator('#side button').nth(n - 1).click(); await p.waitForTimeout(120); };
  const paste = async (f, rows) => { await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r => r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(150); };
  const errsOf = async f => { await f.locator('#btnCheck').dispatchEvent('click'); await p.waitForTimeout(300); const t = await f.locator('#mBody').innerText().catch(() => ''); await f.locator('#mFoot button').first().click().catch(() => { }); return t; };

  // --- MM: item code prefix rule, SUP prefix, optional Vendor screen
  let f = await open('mm');
  await nav(f, 2); await paste(f, [['101', 'Fruits', 'Fruits', 'Food'], ['102', 'Vegetables', 'Veg', 'Food']]);
  await nav(f, 1); await paste(f, [['FST', 'Food Store', 'FoodStore', 'Independent Store', 'Weighted Average']]);
  await nav(f, 4); await paste(f, [['20100001', 'Food Store', 'Apple', 'Fruits', 'Stockable', '1000', 'GMS', 'KG']]);
  let t = await errsOf(f); ok('MM1 item code with the wrong group prefix is rejected', /first 3 digits/i.test(t), t.slice(0, 300));
  await nav(f, 4); await f.locator('#panel tr[data-r] [data-ci="0"]').first().fill('10100001'); await f.locator('#panel tr[data-r] [data-ci="0"]').first().blur();
  await nav(f, 3); await paste(f, [['RK1', 'Rack 1']]); await nav(f, 5); await paste(f, [['100x', 'Cash', '1']]);
  t = await errsOf(f); ok('MM2 correct prefix accepted; only the Terms code is wrong?', !/first 3 digits/i.test(t));
  await nav(f, 6); await paste(f, [['ABC0001', '', 'Vendor One', 'Addr', 'City', 'State', 'India', 'INR']]);
  t = await errsOf(f); ok('MM3 supplier code must start with SUP', /Must start with SUP/.test(t), t.slice(0, 200));
  await nav(f, 6); await f.locator('#bNA').click().catch(() => { }); // not applicable button exists
  ok('MM4 Vendor Master offers "Not applicable"', await f.locator('#bNA').count() === 1);

  // --- BQT: Days to < Days from, wrong colour, optional screens flagged, colour select
  f = await open('bqt');
  const optCount = await f.locator('#side .opt').count(); ok('BQT1 6 screens marked IF APPLICABLE', optCount === 6, optCount);
  await nav(f, 13); await paste(f, [['1', 'Marriage', '10', '5', 'Percentage', '50']]);
  t = await errsOf(f); ok('BQT2 Days To smaller than Days From is rejected', /Days To must be/i.test(t), t.slice(0, 300));
  await nav(f, 5);
  const sel = f.locator('#panel tr[data-r] select.colorsel').first(); ok('BQT3 Reservation Status has a colour list', await sel.count() === 1);
  await paste(f, [['1', 'Confirmed', 'CONFIRMED', 'Red']]);
  const v = await f.locator('#panel tr[data-r] select.colorsel').first().inputValue(); ok('BQT4 pasting a colour NAME selects the colour', v === '#FF0000', v);
  await nav(f, 12); await paste(f, [['1', 'Classroom', 'Class', 'CLASSROOM', '50', '10']]);
  t = await errsOf(f); ok('BQT5 Maximum Pax smaller than Minimum Pax is rejected', /Maximum Pax must be/i.test(t), t.slice(0, 300));
  // dependent list: Sub Category follows the chosen Category
  await nav(f, 7); await paste(f, [['1', 'Electronics'], ['2', 'Furniture']]);
  await nav(f, 8); await paste(f, [['1', 'Electronics', 'Audio'], ['2', 'Furniture', 'Chairs']]);
  await nav(f, 9); await paste(f, [['1', 'Electronics', 'Audio', 'Mike', '5', '100', 'GST@18%']]);
  await f.locator('#panel tr[data-r] [data-ci="1"]').first().fill('Furniture'); await f.locator('#panel tr[data-r] [data-ci="1"]').first().blur();
  t = await errsOf(f); ok('BQT6 Sub Category must belong to the chosen Category', /Item code|Select a value|not in/i.test(t), t.slice(0, 300));

  // --- HK: mandatory screens; empty module cannot be generated
  f = await open('hk');
  await f.locator('#btnGen').dispatchEvent('click'); await p.waitForTimeout(300);
  t = await f.locator('#mBody').innerText(); ok('HK1 empty mandatory module is blocked', /mandatory/i.test(t), t.slice(0, 200));
  await f.locator('#mFoot button').first().click().catch(() => { });
  await nav(f, 1); await paste(f, [['ABCD', 'John']]);
  t = await errsOf(f); ok('HK2 staff code longer than 3 characters rejected', /Maximum 3 characters/.test(t), t.slice(0, 250));
  await nav(f, 5); const hasList = await f.locator('#panel tr[data-r] [data-ci="0"]').count(); ok('HK3 Rate Master shows the item list input', hasList >= 1);

  // --- HR: link screens empty first, dates, bank-branch lookup
  f = await open('hr');
  await nav(f, 10); ok('HR1 Employee Master 2 asks for Employee Master 1 first', /First enter data in/.test(await f.locator('#panel').innerText()));
  await nav(f, 1); await paste(f, [['FED', 'Federal Bank', 'FedBank', 'Addr', '', 'City', 'State', '560001', 'India', '8000000000', '', '', '']]);
  await nav(f, 2); await paste(f, [['FED', 'RTB', 'RT Nagar', 'RTN', 'Addr', '', 'City', 'State', '560001', 'India', '8000000000', '', '', '']]);
  const auto = await f.locator('#panel tr[data-r] td.ro').first().innerText(); ok('HR2 Bank Name fills in automatically on Branch screen', auto === 'Federal Bank', auto);
  await nav(f, 9); await paste(f, [['1', 'Mr', 'Thapa', 'Kumar', 'Manoj', '31-02-1985', '', '', 'Male', 'Single', '', '', 'Indian', '', '', '', 'Addr', '', 'City', 'State', 'India', '560001', '', '', '9999999999', '', '', '', '', '', '', '', '', '']]);
  t = await errsOf(f); ok('HR3 impossible date 31-02-1985 is rejected', /valid date/i.test(t), t.slice(0, 250));
  await nav(f, 9); const di = f.locator('#panel tr[data-r] input[type="date"]').first(); await di.fill('1985-03-27'); await di.blur();
  t = await errsOf(f); ok('HR4 after fixing the date the screen is clean', !/Date of Birth/.test(t) , t.slice(0, 200));
  await nav(f, 10); const rows = await f.locator('#panel tr[data-r]').count(); ok('HR5 Employee Master 2 gets one row for the employee', rows === 1, rows);
  const idc = await f.locator('#panel tr[data-r] td.ro').first().innerText(); ok('HR6 Employee ID shown beside the row', idc === '1', idc);
  await nav(f, 12); await paste(f, [['1', 'BAS', '15000']]);
  const nm = await f.locator('#panel tr[data-r] td.ro').first().innerText(); ok('HR7 Employee Master 4 shows the employee name by itself', /Thapa/.test(nm), nm);

  // --- FIN: sub head must point to a main head; chart of accounts code length
  f = await open('fin');
  await nav(f, 1); await paste(f, [['100', 'Assets', 'Fixed Assets', 'FixAssets']]);
  await nav(f, 2); await paste(f, [['101', 'Buildings', 'Bldgs', 'Not A Head']]);
  t = await errsOf(f); ok('FIN1 Sub Head with an unknown Main Head is rejected', /Select a value from the list/.test(t), t.slice(0, 250));
  await nav(f, 3); await paste(f, [['1110001', 'Buildings', 'Cash', 'Cash', 'INR', 'Client A/C', 'Cash']]);
  t = await errsOf(f); ok('FIN2 Account code must be exactly 8 characters', /exactly 8 characters/.test(t), t.slice(0, 250));
  ok('FIN3 screens 4 and 5 are optional', await f.locator('#side .opt').count() === 2);

  // --- mobile layout of every new module
  await p.setViewportSize({ width: 390, height: 800 });
  for (const k of ['acr', 'fin', 'hk', 'bqt', 'mm', 'hr', 'mnt']) { await open(k); const sw = await p.evaluate(() => document.documentElement.scrollWidth); ok('M-' + k + ' no horizontal page scroll at 390px', sw <= 392, sw); }
  ok('no JS errors', errs.length === 0, errs.join('|'));
  await b.close(); console.log(`${pass} pass ${fail} fail`); process.exit(fail ? 1 : 0);
})();
