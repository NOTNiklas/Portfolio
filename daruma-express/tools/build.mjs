// node tools/build.mjs [kanjivg-ordner]
// Prüft die Inhalte, erzeugt Strichdaten (aus KanjiVG) und schneidet die Schriften zu.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import {execFileSync} from 'child_process';
const root = path.resolve(import.meta.dirname, '..'), web = root + '/web/';
export const FILES = ['data/kana.js','data/u1.js','data/u2.js','data/u3.js','data/u4.js','data/u5.js','data/u6.js','data/u7.js','data/reise.js','data/pruefung.js','data/kanji.js','data/stories.js','data/extras.js','js/text.js','js/content.js','js/verbs.js'];
export function load() { const ctx = {console}; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(FILES.filter(f => fs.existsSync(web + f)).map(f => fs.readFileSync(web + f, 'utf8')).join('\n;'), ctx); return ctx.DX; }
const DX = load(); const err = [];
const KANJI = /[\u4e00-\u9fff々]/;
const bare = (s, w) => { if (KANJI.test(s.replace(DX.RUBY, ''))) err.push(`Kanji ohne Lesung: ${w}: ${s}`); };
let known = new Set();
for (const u of DX.units) {
  u.kanaList.forEach(c => { known.add(c); if (!DX.kana_[c]) err.push('Kana fehlt ' + c); });
  if (u.kana) for (const w of u.words) for (const c of w.kana) if (!'っッーァィェォ'.includes(c) && ![...known].some(k => k.includes(c))) err.push(`${u.id}: ${w.jp} nutzt unbekanntes ${c}`);
  const ids = new Set(); u.words.forEach(w => { if (!w.de) err.push(`${u.id} Wort ohne Deutsch ${w.jp}`); if (ids.has(w.id)) err.push(`${u.id} doppelt ${w.jp}`); ids.add(w.id); bare(w.jp, u.id); });
  u.sents.forEach(s => { if (!s.de) err.push(`${u.id} Satz ${s.jp}`); bare(s.jp, u.id); });
  u.drills.forEach(d => { if (!d.de || d.wrong.length !== 3 || !d.q.includes('＿') && !d.q.includes(' = ')) err.push(`${u.id} Lücke ${d.q} / ${d.wrong}`); if (d.wrong.includes(d.a)) err.push('Lösung in falsch ' + d.q); bare(d.a, u.id); bare(d.q, u.id); d.wrong.forEach(w => bare(w, u.id)); });
  u.kanji.forEach(k => { if (!DX.kanji[k]) err.push(`${u.id} Kanji fehlt: ${k}`); });
}
for (const k of Object.values(DX.kanji)) { if (!k.u) err.push('Kanji keiner Station zugeordnet ' + k.k); if (k.ex.length < 3 || !k.tip) err.push('Kanji unvollständig ' + k.k); k.ex.forEach(e => { bare(e.jp, k.k); if (!e.de) err.push('Beispiel ' + k.k); }); if (!k.ex.some(e => DX.strip(e.jp).includes(k.k))) err.push('Beispiel ohne Zeichen ' + k.k); }
for (const s of DX.stories) { if (!DX.unit[s.at]) err.push('Story ' + s.id); s.items.forEach(i => { if (i.jp) { bare(i.jp, s.id); if (!i.de || !s.cast[i.who]) err.push(`${s.id} ${i.jp}`); } else if (i.wrong.length < 2) err.push(s.id + i.q); }); }
for (const p of DX.phrases) p.items.forEach(i => { bare(i.jp, p.id); if (!i.de) err.push('Sprachführer ' + i.jp); if (i.tip) bare(i.tip, p.id); });
for (const l in DX.reads) DX.reads[l].forEach(r => { bare(r.jp, l); r.qs.forEach(q => { if (q.wrong.length !== 3 || q.wrong.includes(q.a)) err.push(`${l} Frage ${q.ask}`); }); });
for (const u of DX.units) if (!DX.stationInfo[u.id]) err.push('Stationstext fehlt ' + u.id);
if (DX.ime('konnichiwa', 1) !== 'こんにちわ' || DX.ime('gakkou') !== 'がっこう' || DX.ime('kin\'en', 1) !== 'きんえん' || DX.ime('onna') !== 'おんな' || DX.ime('matcha') !== 'まっちゃ') err.push('IME: ' + ['konnichiwa','gakkou',"kin'en",'onna','matcha'].map(x => DX.ime(x, 1)));
const conj = (jp, f) => DX.plain(DX.conj(DX.verbs.find(v => DX.plain(v.jp) === jp), f));
for (const [j, f, x] of [['行く','te','行って'],['泳ぐ','ta','泳いだ'],['買う','nai','買わない'],['来る','nai','来ない'],['帰る','te','帰って'],['待つ','pot','待てる'],['話す','masu','話します'],['する','vol','しよう'],['飲む','ba','飲めば'],['見る','pass','見られる'],['書く','caus','書かせる'],['買う','caus','買わせる'],['食べる','caus','食べさせる'],['来る','caus','来させる'],['待つ','causpass','待たされる'],['話す','causpass','話させられる'],['する','causpass','させられる']]) if (conj(j, f) !== x) err.push(`Form ${j} ${f}: ${conj(j, f)}`);
if (DX.romaji('{私|わたし} は {学校|がっこう} へ {行|い}きます') !== 'watashi wa gakkou e ikimasu') err.push('Romaji ' + DX.romaji('{私|わたし} は {学校|がっこう} へ {行|い}きます'));
console.log(`Stationen ${DX.units.length}, Wörter ${DX.words.length}, Sätze ${DX.sents.length}, Lücken ${DX.units.reduce((a, u) => a + u.drills.length, 0)}, Kanji ${Object.keys(DX.kanji).length}, Geschichten ${DX.stories.length}`);
if (err.length) { console.error(err.join('\n')); process.exitCode = 1; }
const kvg = process.argv[2];
if (kvg) {
  const out = {}; const need = new Set([...Object.keys(DX.kanji), ...Object.keys(DX.kana_).filter(c => c.length === 1)]);
  for (const c of need) { const f = `${kvg}/${c.codePointAt(0).toString(16).padStart(5, '0')}.svg`; const svg = fs.readFileSync(f, 'utf8');
    out[c] = [...svg.matchAll(/<path[^>]* d="([^"]+)"/g)].map(m => m[1].replace(/(\d+\.\d)\d+/g, '$1')); if (!out[c].length) throw c; }
  fs.writeFileSync(web + 'data/strokes.js', '// Strichdaten: KanjiVG (https://kanjivg.tagaini.net), Ulrich Apel, CC BY-SA 3.0. Gerundet.\nwindow.DX = window.DX || {}; DX.strokes = ' + JSON.stringify(out).replace(/\],/g, '],\n') + ';\n');
  console.log('Strichdaten', need.size);
}
const src = process.argv[3];
if (src) {
  let all = ''; for (const f of fs.readdirSync(web + 'data')) if (f !== 'strokes.js') all += fs.readFileSync(web + 'data/' + f, 'utf8'); for (const f of fs.readdirSync(web + 'js')) all += fs.readFileSync(web + 'js/' + f, 'utf8'); all += fs.readFileSync(web + 'index.html', 'utf8');
  for (let i = 32; i < 127; i++) all += String.fromCharCode(i); for (let i = 0x3041; i < 0x30ff; i++) all += String.fromCharCode(i); all += 'āīūēōäöüÄÖÜß„“‚‘–—…·×、。々！？「」';
  const chars = [...new Set(all)].filter(c => c.codePointAt(0) < 0x1f000).join(''); fs.writeFileSync('/tmp/dx-chars.txt', chars);
  for (const w of [500, 800]) execFileSync('pyftsubset', [`${src}/r${w}.ttf`, '--text-file=/tmp/dx-chars.txt', '--flavor=woff2', '--layout-features=*', `--output-file=${web}fonts/rounded-${w}.woff2`]);
}
