// Textwerkzeuge: Furigana, Romaji, Kana-Eingabe, Vergleich
window.DX = window.DX || {};
(() => {
const RUBY = /\{([^|}]+)\|([^}]+)\}/g;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip = s => s.replace(RUBY, '$1');            // nur Schriftbild, Leerzeichen bleiben
const reading = s => s.replace(RUBY, '$2');          // nur Kana, Leerzeichen bleiben
const plain = s => strip(s).replace(/ /g, '');
const kana = s => reading(s).replace(/ /g, '');
const PUNCT = /[、。！？!?…・「」()（）,. 〜~-]/g;

const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const D = {};
const put = (cs, rs) => cs.split(' ').forEach((c, i) => D[c] = rs.split(' ')[i]);
put('あ い う え お か き く け こ さ し す せ そ た ち つ て と な に ぬ ね の', 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no');
put('は ひ ふ へ ほ ま み む め も や ゆ よ ら り る れ ろ わ を ん', 'ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n');
put('が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ ゔ', 'ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po vu');
put('ぁ ぃ ぅ ぇ ぉ ゃ ゅ ょ', 'a i u e o ya yu yo');
for (const [c, r] of [['き','ky'],['ぎ','gy'],['に','ny'],['ひ','hy'],['び','by'],['ぴ','py'],['み','my'],['り','ry']]) ['ゃ','ゅ','ょ'].forEach((y, i) => D[c + y] = r + 'auo'[i]);
for (const [c, r] of [['し','sh'],['ち','ch'],['じ','j']]) { ['ゃ','ゅ','ょ'].forEach((y, i) => D[c + y] = r + 'auo'[i]); D[c + 'ぇ'] = r + 'e'; }
put('ふぁ ふぃ ふぇ ふぉ てぃ でぃ うぃ うぇ うぉ つぁ とぅ どぅ', 'fa fi fe fo ti di wi we wo tsa tu du');
const MACRON = {a:'ā', i:'ī', u:'ū', e:'ē', o:'ō'};
function romajiWord(w) {
  w = hira(w); let out = '', dbl = false;
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    if (c === 'っ') { dbl = true; continue; }
    if (c === 'ー') { out = out.replace(/[aiueo]$/, v => MACRON[v]); continue; }
    let r = D[w.slice(i, i + 2)]; if (r && w[i + 1]) i++; else r = D[c] || c;
    if (dbl) { r = (r.startsWith('ch') ? 't' : r[0]) + r; dbl = false; }
    if (out.endsWith('n') && w[i - (r.length > 2 ? 1 : 0) - 0] && /^[aiueoy]/.test(r) && /ん/.test(w[i - 1] || '')) out += "'";
    out += r;
  }
  return out;
}
const PARTICLE = {'は':'wa','へ':'e','を':'o','では':'dewa','には':'niwa','とは':'towa','へは':'ewa'};
const WHOLE = {'こんにちは':'konnichiwa','こんばんは':'konbanwa','それでは':'soredewa'};
// 歯 und 葉 werden „ha“ gelesen; nur ein は ohne Kanji ist die Partikel „wa“
function romaji(s) {
  return reading(s.replace(/(^| )\{[^{}|]*\|([はへ])\}(?=[ 、。]|$)/g, '$1\u200b$2')).split(' ').map(t => PARTICLE[t] || WHOLE[t] || romajiWord(t.replace('\u200b', ''))).join(' ')
    .replace(/ ([、。])/g, '$1').replace(/、/g, ',').replace(/。/g, '.').replace(/では arimasen/g, 'dewa arimasen');
}
// Romaji-Eingabe zu Hiragana
const IME = {};
for (const k in D) if (!/[ぁぃぅぇぉゃゅょ]/.test(k[0])) IME[D[k]] = IME[D[k]] || k;
Object.assign(IME, {si:'し',ti:'ち',tu:'つ',hu:'ふ',zi:'じ',wo:'を',di:'ぢ',du:'づ',nn:'ん',"n'":'ん',ji:'じ',zu:'ず',sya:'しゃ',syu:'しゅ',syo:'しょ',tya:'ちゃ',tyu:'ちゅ',tyo:'ちょ',zya:'じゃ',zyu:'じゅ',zyo:'じょ',jya:'じゃ',jyu:'じゅ',jyo:'じょ',thi:'てぃ',dhi:'でぃ',la:'ら',li:'り',lu:'る',le:'れ',lo:'ろ',o:'お','-':'ー'});
function ime(s, final) {
  s = s.toLowerCase().replace(/[āâ]/g,'aa').replace(/[īî]/g,'ii').replace(/[ūû]/g,'uu').replace(/[ēê]/g,'ee').replace(/[ōô]/g,'ou');
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i], n = s[i + 1];
    if (/[bcdfghjklmpqrstvwyz]/.test(c) && c === n || c === 't' && n === 'c') { out += 'っ'; i++; continue; }
    if (c === 'n' && (n === undefined ? final : !/[aiueoyn']/.test(n))) { out += 'ん'; i++; continue; }
    if (c === 'n' && n === 'n' && /[aiueoy]/.test(s[i + 2] || '')) { out += 'ん'; i++; continue; }
    let hit = 0;
    for (let L = 4; L > 0; L--) { const k = IME[s.slice(i, i + L)]; if (k && s.length >= i + L) { out += k; i += L; hit = 1; break; } }
    if (!hit) { out += c; i++; }
  }
  return out;
}
const VOW = {}; for (const k in D) if (k.length === 1) VOW[k] = D[k].slice(-1);
function norm(s) {
  s = hira(String(s).replace(PUNCT, m => m === '-' ? 'ー' : ''));
  let o = '';
  for (const c of s) o += c === 'ー' ? ({a:'あ',i:'い',u:'う',e:'え',o:'お'}[VOW[o.slice(-1)]] || '') : c;
  return o.replace(/ぢ/g, 'じ').replace(/づ/g, 'ず').replace(/\s/g, '');
}
// Großzügiger Vergleich fürs Tippen: lange Vokale und を/お gelten als gleich
const loose = s => { let o = ''; for (const c of norm(s)) { const v = VOW[o.slice(-1)]; o += c === 'を' ? 'お' : c === 'う' && v === 'o' ? 'お' : c === 'い' && v === 'e' ? 'え' : c; } return o; };
function ruby(s, opt = {}) {
  const mode = opt.furi || DX.furi?.() || 'on';
  const seg = esc(s).replace(RUBY, (_, k, r) => mode === 'off' ? k : `<ruby>${k}<rt>${r}</rt></ruby>`);
  return `<span lang="ja" class="jp ${mode === 'tap' ? 'tapfuri' : ''}">${seg.split(' ').map(t => `<span class="tk">${t}</span>`).join('')}</span>`;
}
function lev(a, b) {
  const p = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { let d = p[0]; p[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, d + (a[i - 1] === b[j - 1] ? 0 : 1)); d = t; } }
  return p[b.length];
}
const sim = (a, b) => { const m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 0; };
// Zahl zu Lesung
function numKana(n) {
  const d = ['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'];
  if (n === 0) return 'ぜろ';
  let o = ''; const man = Math.floor(n / 10000); n %= 10000;
  if (man) o += numKana(man) + 'まん';
  const s = Math.floor(n / 1000), h = Math.floor(n % 1000 / 100), t = Math.floor(n % 100 / 10), e = n % 10;
  if (s) o += s === 1 ? 'せん' : s === 3 ? 'さんぜん' : s === 8 ? 'はっせん' : d[s] + 'せん';
  if (h) o += {1:'ひゃく',3:'さんびゃく',6:'ろっぴゃく',8:'はっぴゃく'}[h] || d[h] + 'ひゃく';
  if (t) o += (t === 1 ? '' : d[t]) + 'じゅう';
  return o + d[e];
}
// Erkannte Sprache zu Kana: bekannte Kanji durch Lesungen ersetzen
let dict;
function toKana(s, hint = '') {
  if (!dict) { dict = {}; (DX.allJP || []).forEach(j => { for (const m of j.matchAll(RUBY)) dict[m[1]] = dict[m[1]] || m[2]; }); }
  const local = {}; for (const m of hint.matchAll(RUBY)) local[m[1]] = m[2];
  for (const map of [local, dict]) for (const k of Object.keys(map).sort((a, b) => b.length - a.length)) if (s.includes(k)) s = s.split(k).join(map[k]);
  s = s.replace(/[0-9０-９][0-9０-９,]*/g, m => numKana(+m.replace(/,/g, '').replace(/[０-９]/g, c => c.charCodeAt(0) - 0xff10)));
  return norm(s);
}
const speechScore = (heard, jp) => Math.max(sim(norm(heard), norm(plain(jp))), sim(toKana(heard, jp), norm(kana(jp))));
// Merktext: **fett**, > Beispiel, | Tabelle |, ! Tipp
function mark(src) {
  let html = '', tab = [];
  const inl = s => s.split(/(\{[^}]+\})/).map(x => x[0] === '{' ? ruby(x) : esc(x)).join('').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const flush = () => { if (tab.length) { html += `<div class="scroll"><table>${tab.map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</table></div>`; tab = []; } };
  for (const l of src.split('\n')) {
    if (l[0] === '|') { tab.push(l.split(/\|(?![^{}]*\})/).slice(1, -1).map(x => x.trim())); continue; }
    flush();
    if (l[0] === '>') { const [j, d] = l.slice(2).split(' = '); html += `<button class="ex" data-say="${esc(plain(j))}">${DX.icon ? DX.icon('sound') : ''}<span>${ruby(j)}${DX.showRomaji?.() ? `<small>${esc(romaji(j))}</small>` : ''}<span class="de">${esc(d)}</span></span></button>`; }
    else if (l[0] === '!') html += `<p class="tip">${inl(l.slice(2))}</p>`;
    else if (l.trim()) html += `<p>${inl(l)}</p>`;
  }
  flush(); return html;
}
Object.assign(DX, {esc, strip, reading, plain, kana, hira, romaji, romajiWord, ime, norm, loose, ruby, sim, numKana, toKana, speechScore, mark, RUBY});
})();
