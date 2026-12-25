// Baut Übungen aus den Inhalten
(() => {
const {ruby, esc, plain, kana, reading, romaji} = DX;
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuf(a).slice(0, n); const one = a => a[Math.random() * a.length | 0];
const lang = s => `<span lang="ja">${s}</span>`;
const canL = () => DX.audio.can && DX.st.S.set.listen, canS = () => DX.st.S.set.speak;
const overlap = (a, b) => { const w = s => s.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;:]/).map(x => x.trim()); return w(a).some(x => w(b).includes(x)); };
function others(w, n, ok = () => true) { // plausible falsche Wörter, möglichst aus der Nähe
  const u = DX.unit[w.u], near = [...u.words, ...(DX.units[u.i - 1]?.words || []), ...(DX.units[u.i - 2]?.words || [])], far = DX.words.filter(x => DX.unit[x.u].i <= Math.max(u.i, 3)), out = [];
  for (const x of [...shuf(near), ...shuf(far)]) { if (out.length >= n) break; if (x.kana !== w.kana && !overlap(x.de, w.de) && ok(x) && !out.some(o => o.kana === x.kana || overlap(o.de, x.de))) out.push(x); }
  return out; }
const opt = (html, ok, say) => ({html, ok, say});
const G = DX.gen = {shuf, pick, one,
  // ---- Kana
  kLearn: c => ({t:'card', kind:'kana', c}),
  kRead: (c, pool) => { const k = DX.kana_[c]; return {t:'choice', id:'c:' + c, ask:'Wie liest man das?', big:c, say:c, opts: shuf([opt(k.r, 1), ...pick(uniq(pool.map(x => DX.kana_[x].r)).filter(r => r !== k.r), 3).map(r => opt(r))]), sol:k.r, why:k.tip}; },
  kFind: (c, pool) => { const k = DX.kana_[c]; return {t:'choice', id:'c:' + c, ask:`Welches Zeichen ist „${k.r}“?`, grid:1, opts: shuf([opt(lang(c), 1, c), ...pick(pool.filter(x => DX.kana_[x].r !== k.r), 3).map(x => opt(lang(x), 0, x))]), sol:c, why:k.tip}; },
  kHear: (c, pool) => { const k = DX.kana_[c]; return {t:'choice', id:'c:' + c, listen:1, ask:'Was hörst du?', say:c, auto:1, grid:1, opts: shuf([opt(lang(c), 1), ...pick(pool.filter(x => DX.kana_[x].r !== k.r), 3).map(x => opt(lang(x)))]), sol:`${c} (${k.r})`}; },
  kDraw: (c, mode = 'trace') => ({t:'draw', id:'c:' + c, c, mode, ask: mode === 'trace' ? `Schreib „${DX.kana_[c].r}“ nach` : `Schreib „${DX.kana_[c].r}“ aus dem Kopf`, sol:c}),
  // ---- Wörter
  wLearn: w => ({t:'card', kind:'word', w}),
  wDe: w => ({t:'choice', id:w.id, ask:'Was bedeutet das?', big:ruby(w.jp), rom:romaji(w.jp), say:w.jp, opts: shuf([opt(esc(w.de), 1), ...others(w, 3).map(x => opt(esc(x.de)))]), sol:w.de}),
  wJp: w => ({t:'choice', id:w.id, ask:`Was heißt „${esc(w.de)}“?`, opts: shuf([w, ...others(w, 3)]).map(x => opt(ruby(x.jp), x === w, x.jp)), sol:ruby(w.jp), rom:romaji(w.jp), say:w.jp}),
  wPic: w => { const o = others(w, 3, x => x.e && x.e !== w.e).filter((x, i, a) => a.findIndex(y => y.e === x.e) === i); return o.length < 3 ? G.wJp(w) : {t:'choice', id:w.id, ask:`Welches Bild passt zu`, big:ruby(w.jp), rom:romaji(w.jp), say:w.jp, pic:1, opts: shuf([w, ...o]).map(x => opt(`<span class="emo">${x.e}</span>`, x === w)), sol:`${w.e} ${esc(w.de)}`}; },
  wHear: w => ({t:'choice', id:w.id, listen:1, ask:'Hör zu. Was bedeutet das?', say:w.jp, auto:1, opts: shuf([opt(esc(w.de), 1), ...others(w, 3).map(x => opt(esc(x.de)))]), sol:`${ruby(w.jp)} ${esc(w.de)}`}),
  wType: w => ({t:'type', id:w.id, ask:`Schreib auf Japanisch: „${esc(w.de)}“`, ans:[w.kana, w.plain], sol:ruby(w.jp), rom:romaji(w.jp), say:w.jp}),
  wDict: w => ({t:'type', id:w.id, listen:1, ask:'Schreib, was du hörst', say:w.jp, auto:1, ans:[w.kana, w.plain], sol:ruby(w.jp), rom:romaji(w.jp), de:w.de}),
  wRead: w => ({t:'type', id:w.id, ask:'Lies vor und tippe die Aussprache', big:lang(w.kana), ans:[w.kana], sol:romaji(w.jp), say:w.jp, de:w.de}),
  wSay: w => ({t:'speak', id:w.id, ask:'Sprich nach', jp:w.jp, de:w.de}),
  pairs: ws => ({t:'pairs', ask:'Finde die Paare', items: ws.map(w => ({id:w.id, a:ruby(w.jp, {furi: DX.furi() === 'off' ? 'off' : 'on'}), b:esc(w.de), say:w.jp}))}),
  kPairs: cs => ({t:'pairs', ask:'Finde die Paare', items: cs.map(c => ({id:'c:' + c, a:lang(c), b:DX.kana_[c].r, say:c}))}),
  // ---- Sätze
  sBuild: s => { const t = toks(s.jp), bank = shuf([...t, ...pick(uniq(DX.sents.filter(x => Math.abs(DX.unit[x.u].i - DX.unit[s.u].i) < 3 && x !== s).flatMap(x => toks(x.jp))).filter(x => !t.includes(x)), Math.min(3, 1 + t.length / 3 | 0))]);
    return {t:'build', id:s.id, ask:'Übersetze ins Japanische', text:s.de.replace(/ \(.*?\)$/, ''), note:(s.de.match(/\((.*?)\)$/) || [])[1], bank, ans:t, jp:s.jp, sol:ruby(s.jp), rom:romaji(s.jp), say:s.jp}; },
  sDe: s => { const w = words(s.de), bank = shuf([...w, ...pick(uniq(DX.sents.filter(x => x.u === s.u && x !== s).flatMap(x => words(x.de))).filter(x => !w.includes(x)), 3)]);
    return {t:'build', de:1, id:s.id, ask:'Übersetze ins Deutsche', big:ruby(s.jp), rom:romaji(s.jp), bank, ans:w, sol:esc(s.de), say:s.jp}; },
  sHear: s => { const t = toks(s.jp), bank = shuf([...t, ...pick(uniq(DX.sents.filter(x => x.u === s.u && x !== s).flatMap(x => toks(x.jp))).filter(x => !t.includes(x)), 2)]); return {t:'build', id:s.id, listen:1, ask:'Leg, was du hörst', say:s.jp, auto:1, bank, ans:t, jp:s.jp, strict:1, sol:ruby(s.jp), rom:romaji(s.jp), de:s.de}; },
  sChoice: s => { const o = pick(DX.sents.filter(x => x.u === s.u && x !== s), 2); return {t:'choice', id:s.id, listen:1, ask:'Hör zu. Was wurde gesagt?', say:s.jp, auto:1, opts: shuf([s, ...o]).map(x => opt(esc(x.de), x === s)), sol:`${ruby(s.jp)}<br>${esc(s.de)}`}; },
  sSay: s => ({t:'speak', id:s.id, ask:'Lies laut vor', jp:s.jp, de:s.de}),
  drill: d => { const [q, form] = d.q.includes(' = ') ? d.q.split(' = ') : [d.q, ''];
    const full = d.q.includes('＿') ? d.q.replace('＿', d.a.replace(/ /g, '')) : '';
    return {t:'choice', id:d.id, ask: form ? 'Bilde die richtige Form' : 'Was gehört in die Lücke?', big:(form ? ruby(q) + ' ' : '') + ruby(form || q).replace(/＿/g, '<i class="gap"></i>'), note:d.de, opts: shuf([d.a, ...d.wrong]).map(x => opt(ruby(x), x === d.a, x)), sol:ruby(d.a) + (form ? '' : `<br>${ruby(full)}`), say: form ? d.a : full, why:'', u:d.u}; },
  // ---- Kanji
  jLearn: k => ({t:'card', kind:'kanji', k}),
  jMean: k => { const o = pick(Object.values(DX.kanji).filter(x => x !== k && !overlap(x.de, k.de) && Math.abs(DX.unit[x.u].i - DX.unit[k.u].i) < 9), 3); return {t:'choice', id:'k:' + k.k, ask:'Was bedeutet dieses Kanji?', big:lang(k.k), opts: shuf([k, ...o]).map(x => opt(esc(x.de), x === k)), sol:k.de, why:k.tip}; },
  jFind: k => { const o = pick(Object.values(DX.kanji).filter(x => x !== k && !overlap(x.de, k.de) && Math.abs(DX.unit[x.u].i - DX.unit[k.u].i) < 9), 3); return {t:'choice', id:'k:' + k.k, ask:`Welches Kanji bedeutet „${esc(k.de)}“?`, grid:1, opts: shuf([k, ...o]).map(x => opt(lang(x.k), x === k)), sol:k.k, why:k.tip}; },
  jRead: k => { const e = one(k.ex), r = kana(e.jp), all = uniq(Object.values(DX.kanji).flatMap(x => x.ex).map(x => kana(x.jp))).filter(x => x !== r); all.sort((a, b) => Math.abs(a.length - r.length) - Math.abs(b.length - r.length));
    return {t:'choice', id:'k:' + k.k, ask:'Wie liest man dieses Wort?', big:lang(plain(e.jp)), note:e.de, opts: shuf([opt(lang(r), 1), ...pick(all.slice(0, 30), 3).map(x => opt(lang(x)))]), sol:ruby(e.jp, {furi:'on'}), say:e.jp}; },
  jDraw: (k, mode = 'trace') => ({t:'draw', id:'k:' + k.k, c:k.k, mode, ask: mode === 'trace' ? `Schreib das Kanji für „${esc(k.de)}“ nach` : `Schreib das Kanji für „${esc(k.de)}“ aus dem Kopf`, sol:k.k}),
  // ---- Formen
  conj: f => { const v = one(DX.verbs), a = DX.conj(v, f), src = f === 'dict' ? DX.conj(v, 'masu') : v.jp; const typed = DX.st.S.set.type && Math.random() < .4;
    const base = {id:'', ask:`Bilde die ${DX.formNames[f]}`, big:ruby(src), note:v.de, sol:ruby(a), rom:romaji(a), say:a, why:DX.why(v, f)};
    if (typed) return {...base, t:'type', ans:[kana(a), plain(a)]};
    const wrong = uniq([...Object.keys(DX.formNames).filter(x => x !== f).map(x => DX.conj(v, x)), DX.conj({...v, c: v.c === '1' ? '2' : v.c}, f)]).filter(x => plain(x) !== plain(a) && plain(x) !== plain(src));
    return {...base, t:'choice', opts: shuf([opt(ruby(a), 1, a), ...pick(wrong, 3).map(x => opt(ruby(x), 0, x))])}; },
  adj: f => { const v = one(DX.adjs), a = DX.conjA(v, f); const wrong = uniq([...Object.keys(DX.adjForms).map(x => DX.conjA(v, x)), ...Object.keys(DX.adjForms).map(x => DX.conjA({...v, c: v.c === 'na' ? 'i' : 'na', jp: v.jp}, x))]).filter(x => plain(x) !== plain(a));
    return {t:'choice', id:'', ask:`Bilde die Form: ${DX.adjForms[f]}`, big:ruby(v.jp), note:`${v.de} (${v.c === 'na' ? 'na' : 'i'}-Adjektiv)`, opts: shuf([opt(ruby(a), 1, a), ...pick(wrong, 3).map(x => opt(ruby(x), 0, x))]), sol:ruby(a), say:a, why: v.c === 'na' ? 'na-Adjektive verhalten sich wie Nomen: じゃない, だった, で.' : v.jp === 'いい' ? 'いい beugt sich immer von よい aus.' : 'i-Adjektive: das letzte い fällt weg, dann くない, かった, くなかった oder くて.'}; },
  number: () => { const n = one([() => 1 + Math.random() * 99 | 0, () => (1 + Math.random() * 99 | 0) * 10, () => (1 + Math.random() * 98 | 0) * 100, () => (1 + Math.random() * 9 | 0) * 10000 + (Math.random() * 10 | 0) * 1000])(); return {t:'num', n, ask:'Welcher Preis ist das?', listen:canL() ? 1 : 0, say:DX.numKana(n) + 'えん', auto:1, big: canL() ? '' : lang(DX.numKana(n) + 'えん'), sol:`${n.toLocaleString('de-DE')} Yen (${DX.numKana(n)}えん)`}; },
};
const uniq = a => [...new Set(a)];
const isP = t => /^[、。？！…]+$/.test(t);
const toks = jp => jp.split(' ').filter(t => t && !isP(t));
const words = de => de.replace(/ \(.*?\)$/, '').replace(/[„“”"]/g, '').split(/\s+/).map(w => w.replace(/^[….,!?:;]+|[….,!?:;]+$/g, '')).filter(Boolean);
// Freie Wortstellung: Satzglieder mit Partikel dürfen vertauscht sein, solange das Prädikat hinten steht
DX.orderOk = (ans, got) => {
  if (ans.length !== got.length) return false; if (ans.every((t, i) => plain(t) === plain(got[i]))) return true;
  if (ans.some(t => /て$|で$|と$|から$|けど$|たら$|ので$/.test(kana(t)) && t.length > 2)) return false;
  const cut = a => { const o = [[]]; a.forEach((t, i) => { o[o.length - 1].push(plain(t)); if (['は','が','を','に','へ','で'].includes(t) && i < a.length - 1) o.push([]); }); return o.map(x => x.join(' ')); };
  const A = cut(ans), B = cut(got); return A.length > 1 && A.length === B.length && A[A.length-1] === B[B.length-1] && [...A].sort().join() === [...B].sort().join(); };

// ---- Abschnitte einer Station
const chunk = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n)); if (o.length > 1 && o[o.length-1].length < 3) o[o.length-2].push(...o.pop()); return o; };
const seenKana = u => uniq(DX.units.slice(0, u.i + 1).filter(x => x.line === u.line).flatMap(x => x.kanaList));
const filt = a => a.filter(e => e && !(e.listen && !canL()) && !(e.t === 'speak' && !canS()));
function kanaLesson(u, cs) { const pool = seenKana(u).length > 5 ? seenKana(u) : u.kanaList, out = []; const base = cs.every(c => c.length === 1 && DX.kana_[c].order < 100);
  const near = [...cs, ...pick(pool.filter(x => !cs.includes(x)), 6)];
  chunk(cs, base ? 2 : 4).forEach(g => { g.forEach(c => { out.push(G.kLearn(c)); if (base) out.push(G.kDraw(c)); }); g.forEach(c => out.push(G.kRead(c, near))); if (base) g.forEach(c => out.push(one([G.kHear, G.kFind])(c, near))); });
  pick(cs, 4).forEach(c => out.push(G.kFind(c, near))); pick(cs, 3).forEach(c => out.push(G.kHear(c, near)));
  if (base) pick(cs, 2).forEach(c => out.push(G.kDraw(c, 'memory'))); out.push(G.kPairs(pick(cs, Math.min(5, cs.length)))); return out; }
function wordLesson(ws, kanaUnit) { const out = []; chunk(ws, 3).forEach(g => { g.forEach(w => out.push(G.wLearn(w))); shuf(g).forEach(w => out.push(w.e ? one([G.wPic, G.wDe])(w) : G.wDe(w))); out.push(G.wJp(one(g))); });
  pick(ws, 3).forEach(w => out.push(G.wHear(w))); pick(ws, 2).forEach(w => out.push(kanaUnit ? G.wRead(w) : DX.st.S.set.type ? G.wType(w) : G.wJp(w))); out.push(G.pairs(pick(ws, 5))); out.push(G.wSay(one(ws))); return out; }
const exam = u => { let out = [];
  if (u.kana) { const base = u.kanaList.filter(c => c.length === 1); const pool = seenKana(u); out = [...pick(u.kanaList, 5).map(c => G.kRead(c, pool)), ...pick(u.kanaList, 2).map(c => G.kFind(c, pool)), ...pick(u.kanaList, 2).map(c => G.kHear(c, pool)), ...(u.i < 15 && DX.kana_[u.kanaList[0]].order < 100 ? pick(base, 2).map(c => G.kDraw(c, 'memory')) : []), ...pick(u.words, 3).map(G.wDe), ...pick(u.words, 2).map(G.wRead)]; }
  else out = [...pick(u.words, 3).map(G.wDe), ...pick(u.words, 2).map(G.wJp), ...pick(u.words, 1).map(G.wHear), ...pick(u.drills, 3).map(G.drill), ...pick(u.sents, 2).map(G.sBuild), ...pick(u.sents, 1).map(G.sDe), ...pick(u.sents, 1).map(G.sHear), ...pick(u.kanji, 2).map(k => G.jRead(DX.kanji[k]))];
  return shuf(out); };
DX.lessons = u => {
  if (u._l) return u._l; const L = [];
  const add = (key, kind, title, icon, make) => L.push({key: `${u.id}.${key}`, kind, title, icon, u, build: () => filt(make())});
  if (u.kana) {
    add('info', 'grammar', 'So funktioniert’s', 'book', () => [{t:'info', title:u.title, html:DX.mark(u.g)}, ...pick(u.kanaList, 3).map(G.kLearn), ...pick(u.kanaList, 3).map(c => G.kFind(c, u.kanaList)), ...pick(u.kanaList, 2).map(c => G.kHear(c, u.kanaList)), G.kPairs(pick(u.kanaList, 5))]);
    chunk(u.kanaList, u.kanaList[0].length > 1 || u.id === 'h9' || u.id === 'k5' ? 9 : 5).forEach((cs, i) => add('k' + i, 'kana', cs[0].length > 1 ? `Von ${cs[0]} bis ${cs[cs.length-1]}` : cs.length > 6 ? `Von ${cs[0]} bis ${cs[cs.length-1]}` : cs.join(' '), 'pen', () => kanaLesson(u, cs)));
    chunk(u.words, 7).forEach((ws, i, a) => add('w' + i, 'words', a.length > 1 ? `Wörter ${i + 1}` : 'Wörter', 'list', () => wordLesson(ws, 1)));
    add('mix', 'mix', 'Hören und lesen', 'sound', () => shuf([...pick(u.words, 4).map(G.wHear), ...pick(u.words, 3).map(G.wRead), ...pick(u.words, 2).map(G.wDict), ...pick(u.words, 2).map(G.wSay), ...pick(u.kanaList, 3).map(c => G.kHear(c, u.kanaList)), ...pick(u.kanaList, 3).map(c => G.kRead(c, seenKana(u)))]));
  } else {
    const ws = chunk(u.words, 6); add('w0', 'words', 'Wörter 1', 'list', () => wordLesson(ws[0]));
    add('g', 'grammar', u.title, 'book', () => [{t:'info', title:u.title, html:DX.mark(u.g)}, ...shuf(u.drills).map(G.drill), ...(u.f ? Array.from({length:4}, () => G.conj(u.f)) : []), ...u.sents.slice(0, 2).map(G.sDe), ...u.sents.slice(0, 3).map(G.sBuild)]);
    ws.slice(1).forEach((x, i) => add('w' + (i + 1), 'words', `Wörter ${i + 2}`, 'list', () => wordLesson(x)));
    chunk(u.kanji, 5).forEach((ks, i, a) => add('j' + i, 'kanji', `Kanji ${ks.slice(0, 6).join(' ')}`, 'pen', () => { const K = ks.map(k => DX.kanji[k]); return [...K.flatMap(k => [G.jLearn(k), G.jDraw(k), G.jMean(k)]), ...shuf(K).map(G.jRead), ...pick(K, 3).map(G.jFind), ...pick(K, 2).map(k => G.jDraw(k, 'memory')), ...pick(K, 3).map(G.jRead)]; }));
    add('s', 'sents', 'Sätze bauen', 'chat', () => { const s = shuf(u.sents); return [G.sDe(s[0]), G.sBuild(s[1]), G.sBuild(s[2]), G.drill(one(u.drills)), G.sDe(s[3]), G.sBuild(s[4]), G.sHear(s[5]), G.sBuild(s[6]), G.sBuild(s[7]), ...(u.f ? [G.conj(u.f), G.conj(u.f)] : [])]; });
    add('l', 'talk', 'Hören und sprechen', 'mic', () => { const s = shuf(u.sents); return [G.sChoice(s[0]), G.sSay(s[0]), G.sHear(s[1]), G.sSay(s[1]), G.wDict(one(u.words)), G.sChoice(s[2]), G.sSay(s[2]), G.sHear(s[3]), G.sSay(s[4]), G.wHear(one(u.words)), G.sHear(s[5]), G.sSay(s[6])].concat(canL() || canS() ? [] : s.slice(0, 5).map(G.sBuild)); });
  }
  add('exam', 'exam', 'Stempelprüfung', 'stamp', () => exam(u));
  return u._l = L;
};
DX.unitDone = u => DX.lessons(u).filter(l => DX.st.S.lessons[l.key]).length;
DX.nextLesson = () => { for (const u of DX.units) { if (DX.st.S.stamps[u.id]) continue; if (!DX.unitOpen(u)) continue; return DX.lessons(u).find(l => !DX.st.S.lessons[l.key]) || DX.lessons(u).at(-1); } return null; };

// ---- Übungen aus einzelnen Karten (Wiederholung)
DX.review = ids => filt(ids.map(id => { const k = id.slice(2);
  if (id[0] === 'c' && DX.kana_[k]) { const pool = Object.keys(DX.kana_).filter(c => DX.kana_[c].set === DX.kana_[k].set && (c.length === k.length)); const kd = k.length === 1 && Math.random() < .25; return kd ? G.kDraw(k, 'memory') : one([G.kRead, G.kFind, canL() ? G.kHear : G.kRead])(k, pool); }
  if (id[0] === 'v' && DX.word[id]) { const w = DX.word[id]; return one([G.wDe, G.wJp, canL() ? G.wHear : G.wDe, w.e ? G.wPic : G.wDe, DX.st.S.set.type ? G.wType : G.wJp])(w); }
  if (id[0] === 'k' && DX.kanji[k]) return one([G.jMean, G.jRead, G.jRead, G.jFind, x => G.jDraw(x, 'memory')])(DX.kanji[k]);
  if (id[0] === 's') { const s = DX.sents.find(x => x.id === id); return s && one([G.sBuild, G.sDe])(s); }
  if (id[0] === 'd') { const d = DX.units.flatMap(u => u.drills).find(x => x.id === id); return d && G.drill(d); }
}));
})();
