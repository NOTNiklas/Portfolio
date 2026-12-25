// Prüft den Geräteabgleich mit einer nachgestellten Datenbank
import {createRequire} from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const {chromium} = createRequire(import.meta.url)('playwright'), root = path.resolve(import.meta.dirname, '../web'), T = {js:'text/javascript', css:'text/css', html:'text/html', svg:'image/svg+xml'};
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0]); if (!f.startsWith(root) || !fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, {'content-type':T[f.split('.').pop()] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch(); let bad = 0;
const run = async (name, local, remote, cache, want) => {
  const c = await b.newContext(), p = await c.newPage(); p.on('pageerror', e => { bad++; console.log('FEHLER', name, e.message); });
  await c.addInitScript(([l, r, cache]) => { if (l) localStorage.setItem('daruma-express-v1', JSON.stringify(l)); window.db = r ? JSON.stringify(r) : null; const doc = {get: async () => ({exists:db !== null, data:() => ({j:db}), metadata:{fromCache:cache}}), set: async o => { window.db = o.j; }};
    window.claude = {use: async n => ({db:{doc:p => { window.docPath = p; return doc; }}, user:{id: async () => 'u1'}})[n] || null}; }, [local, remote, cache]);
  await p.goto(`http://localhost:${srv.address().port}/index.html`); await p.waitForTimeout(250);
  const g = await p.evaluate(() => ({xp:DX.st.S.xp, db:db && JSON.parse(db).xp, welcome:!document.querySelector('#cere').hidden, p:docPath})); const ok = Object.keys(want).every(k => g[k] === want[k]) && g.p === 'data/users/u1/app/progress'; if (!ok) bad++; console.log(ok ? 'ok' : 'FEHLER', name, ok ? '' : JSON.stringify(g)); await c.close(); };
const s = (xp, upd) => ({v:1, onboard:true, xp, upd});
await Promise.all([run('neues Gerät', null, s(500, 9), false, {xp:500, welcome:false, db:500}), run('lokal weiter', s(600, 5), s(500, 9), false, {xp:600, db:600}), run('anderswo weiter', s(300, 99), s(500, 9), false, {xp:500, db:500}), run('erster Abgleich', s(70, 5), null, false, {xp:70, db:70}), run('nur Zwischenspeicher', s(70, 5), null, true, {xp:70, db:null}), run('ganz neu', null, null, false, {xp:0, db:null, welcome:true})]);
await b.close(); srv.close(); process.exit(bad ? 1 : 0);
