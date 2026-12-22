// A fake SQL Server for tests: parses FN_Central_Database.sql and enforces NOT NULL, primary keys and foreign keys, so the API's
// save order (delete children first, insert parents first) and the data the app sends are checked against the REAL table rules.
// It is NOT SQL Server: no real type conversion, no real T-SQL engine.
const fs=require('fs');
exports.make=(sqlFile)=>{
  const sqlText=fs.readFileSync(sqlFile,'utf8'),T={},FK=[];
  for(const chunk of sqlText.split(/^(?=CREATE TABLE )/m).filter(c=>c.startsWith('CREATE TABLE '))){const mm=/^CREATE TABLE (\w+\.\w+)\(([\s\S]*)$/.exec(chunk.split(/\nGO\b/)[0]);const m=[0,mm[1],mm[2]];
    const nn=new Set(),pk=[];let body=m[2];
    for(const l of body.split('\n')){const c=/^\s*\[?(\w+)\]? [A-Z]+(?:\([\d,]+\))? (NOT NULL|NULL)/.exec(l);if(c&&c[2]==='NOT NULL')nn.add(c[1]);
      const p=/PRIMARY KEY\(([^)]+)\)/.exec(l);if(p)pk.push(...p[1].split(',').map(x=>x.replace(/[\[\]\s]/g,'')));
      const f=/FOREIGN KEY\(([^)]+)\) REFERENCES (\w+\.\w+)\(([^)]+)\)/.exec(l);if(f&&!/_Property /.test(l)&&f[2]!=='core.Property')FK.push({child:m[1],cols:f[1].split(',').map(x=>x.replace(/[\[\]\s]/g,'')),parent:f[2],pcols:f[3].split(',').map(x=>x.replace(/[\[\]\s]/g,''))})}
    T[m[1]]={nn,pk}}
  for(const m of sqlText.matchAll(/ALTER TABLE (\w+\.\w+) ADD CONSTRAINT \w+ FOREIGN KEY\(([^)]+)\) REFERENCES (\w+\.\w+)\(([^)]+)\);/g))
    FK.push({child:m[1],cols:m[2].split(',').map(x=>x.replace(/[\[\]\s]/g,'')),parent:m[3],pcols:m[4].split(',').map(x=>x.replace(/[\[\]\s]/g,''))});
  let store={};Object.keys(T).forEach(t=>store[t]=[]);const log=[];
  const sql={NVarChar:n=>n,VarChar:n=>n,Int:'INT',BigInt:'BIGINT',Decimal:()=>'D',Date:'DATE',Time:()=>'TIME',Bit:'BIT',
    Transaction:class{async begin(){this.snap=JSON.stringify(store,(k,v)=>v instanceof Date?{__d:v.toISOString()}:v)}async commit(){}async rollback(){store=JSON.parse(this.snap,(k,v)=>v&&v.__d?new Date(v.__d):v)}},
    Request:class{constructor(){this.p={}}input(n,t,v){this.p[n]=v;return this}
      async execute(n){log.push('EXEC '+n)}
      async query(q){let m;
        if(q.trim()==='SELECT 1 AS ok')return {recordset:[{ok:1}]};
        if(m=/^INSERT (\w+\.\w+)\(([^)]+)\) VALUES\(([^)]+)\);?$/.exec(q.trim())){const t=m[1],cols=m[2].split(',').map(x=>x.replace(/[\[\]\s]/g,'')),vals=m[3].split(',').map(x=>x.trim().slice(1)),row={};
          cols.forEach((c,i)=>row[c]=this.p[vals[i]]===undefined?null:this.p[vals[i]]);
          for(const c of T[t].nn)if(row[c]===null||row[c]===undefined)throw Object.assign(new Error(`Cannot insert NULL into ${t}.${c}`),{number:515});
          const key=T[t].pk.map(c=>String(row[c])).join('|');if(store[t].some(r=>T[t].pk.map(c=>String(r[c])).join('|')===key))throw Object.assign(new Error(`Duplicate key in ${t}: ${key}`),{number:2627});
          for(const f of FK.filter(f=>f.child===t)){if(f.cols.some(c=>row[c]===null))continue;if(!store[f.parent].some(r=>f.pcols.every((pc,i)=>String(r[pc])===String(row[f.cols[i]]))))throw Object.assign(new Error(`FK violation: ${t}(${f.cols.join(',')}) has no parent in ${f.parent}`),{number:547})}
          store[t].push(row);return {rowsAffected:[1]}}
        if(m=/^DELETE FROM (\w+\.\w+) WHERE PRPCOD=@PRPCOD$/.exec(q.trim())){const t=m[1],P=this.p.PRPCOD,mine=store[t].filter(r=>r.PRPCOD===P);
          for(const f of FK.filter(f=>f.parent===t))for(const r of store[f.child])if(r.PRPCOD===P&&mine.some(x=>f.pcols.every((pc,i)=>String(x[pc])===String(r[f.cols[i]]))))throw Object.assign(new Error(`FK violation: ${f.child} still references ${t}`),{number:547});
          store[t]=store[t].filter(r=>r.PRPCOD!==P);return {rowsAffected:[mine.length]}}
        if(m=/^SELECT ([\s\S]+) FROM (\w+\.\w+) WHERE PRPCOD=@PRPCOD$/.exec(q.trim())){const cols=m[1].split(',').map(x=>x.replace(/[\[\]\s]/g,''));
          return {recordset:store[m[2]].filter(r=>r.PRPCOD===this.p.PRPCOD).map(r=>{const o={};cols.forEach(c=>o[c]=r[c]);return o})}}
        throw new Error('fake db: unsupported query '+q.slice(0,80))}}};
  return {sql,pool:{request:()=>new sql.Request()},store:()=>store,tables:T,fks:FK,log,reset:()=>{Object.keys(T).forEach(t=>store[t]=[])}}};
