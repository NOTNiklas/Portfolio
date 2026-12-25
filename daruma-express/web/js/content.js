// Bereitet die Rohdaten auf: Vokabeln, Sätze, Lückentexte, Kanji, Geschichten
(() => {
const lines = s => (s || '').split('\n').filter(l => l.trim());
const seen = {}; DX.words = []; DX.sents = [];
DX.unit = {};
DX.units.forEach((u, i) => {
  u.i = i; DX.unit[u.id] = u;
  u.words = lines(u.v).map(l => { const [jp, de, e] = l.split(' = ');
    const id = 'v:' + DX.plain(jp); const w = {id, jp, de, e, u: u.id, kana: DX.kana(jp), plain: DX.plain(jp)};
    if (!seen[id]) { seen[id] = w; DX.words.push(w); } return w; });
  u.sents = lines(u.s).map((l, n) => { const [jp, de] = l.split(' = '); const s = {id: `s:${u.id}.${n}`, jp, de, u: u.id}; DX.sents.push(s); return s; });
  u.drills = lines(u.d).map((l, n) => { const p = l.split(' = ');
    if (p.length === 5) p.splice(0, 2, p[0] + ' = ' + p[1]);   // „4 Uhr = ＿“
    return {id: `d:${u.id}.${n}`, q: p[0], a: p[1], wrong: p[2].split(',').map(x => x.trim()), de: p[3], u: u.id}; });
  u.kanji = [...(u.k || '')];
  u.kanaList = [];
  if (u.kana) for (const c of u.kana) /[ゃゅょャュョ]/.test(c) ? u.kanaList[u.kanaList.length - 1] += c : u.kanaList.push(c);
});
DX.word = seen;
DX.kana_ = {};
const addK = (l, set, order) => { const m = l.match(/^(\S+) (\S+)(?: (.*))?$/); if (m) DX.kana_[m[1]] = {c: m[1], r: m[2], tip: m[3] || '', set, order}; };
lines(DX.kanaHira).forEach((l, i) => addK(l, 'h', i)); lines(DX.kanaKata).forEach((l, i) => addK(l, 'k', i));
lines(DX.kanaExtra).forEach((row, ri) => row.split('|').forEach((l, i) => addK(l, ri % 2 ? 'k' : 'h', 100 + ri * 50 + i)));
DX.kanji = {};
const kunit = {}; DX.units.forEach(u => u.kanji.forEach(k => kunit[k] = kunit[k] || u.id));
lines(DX.kanjiRaw).forEach(l => { const [k, de, on, kun, tip, ex] = l.split(' = ');
  DX.kanji[k] = {k, de, on: on === '—' ? [] : on.split(','), kun: kun === '—' ? [] : kun.split(','), tip, u: kunit[k],
    ex: (ex || '').split('; ').map(x => { const i = x.indexOf(':'); return {jp: x.slice(0, i), de: x.slice(i + 1)}; })}; });
DX.stories = DX.storiesRaw.map(s => { const items = [];
  lines(s.t).forEach(l => { if (l[0] === '?') { const [q, a, w] = l.slice(2).split(' = '); items.push({q, a, wrong: w.split(',').map(x => x.trim())}); }
    else { const [who, rest] = l.split(' | '); const [jp, de] = rest.split(' = '); items.push({who, jp, de}); } });
  return {...s, items}; });
DX.phrases = DX.phrasesRaw.map(([id, t, ch, raw]) => ({id, t, ch, items: lines(raw).map((l, n) => { const [jp, de, tip] = l.split(' = '); return {id: `r:${id}.${n}`, jp, de, tip: tip || ''}; })}));
DX.reads = {}; for (const lv in DX.readRaw) DX.reads[lv] = DX.readRaw[lv].map(r => { const [jp, ...q] = lines(r); return {jp, qs: q.map(l => { const [ask, a, w] = l.slice(2).split(' = '); return {ask, a, wrong: w.split(',').map(x => x.trim())}; })}; });
DX.allJP = [...DX.words.map(w => w.jp), ...DX.sents.map(s => s.jp), ...DX.stories.flatMap(s => s.items.filter(i => i.jp).map(i => i.jp)), ...Object.values(DX.kanji).flatMap(k => k.ex.map(e => e.jp))];
})();
