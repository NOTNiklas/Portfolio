// Sprachführer und Probeprüfungen
(() => {
const {esc, icon, ruby, st, gen:G} = DX, $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const all = () => DX.phrases.flatMap(p => p.items);
const row = i => `<li><button class="play" data-say="${esc(i.jp)}" aria-label="Anhören: ${esc(i.de)}">${icon('sound')}</button><button class="ptx" data-show="${i.id}"><b>${esc(i.de)}</b><span lang="ja">${ruby(i.jp)}</span><small>${esc(DX.romaji(i.jp))}</small>${i.tip ? `<em>${esc(i.tip).replace(/\{[^}]+\}/g, x => ruby(x))}</em>` : ''}</button></li>`;
const list = items => `<ul class="phr">${items.map(row).join('')}</ul>`;
// Großer Text zum Hinhalten
const bind = () => $$('[data-show]').forEach(b => b.onclick = () => { const i = all().find(x => x.id === b.dataset.show);
  DX.sheet(`<div class="show"><p class="showjp" lang="ja">${ruby(i.jp, {furi:'off'})}</p><p>${esc(i.de)}<small>${esc(DX.romaji(i.jp))}</small></p><div class="row"><button class="btn" data-say="${esc(i.jp)}">Anhören</button><button class="btn ghost" data-say="${esc(i.jp)}" data-rate="0.55">Langsam</button></div></div>`); });
DX.phraseBook = () => {
  DX.full('Sprachführer', `<label class="srch">${icon('search')}<input id="pq" type="search" placeholder="Was möchtest du sagen?" aria-label="Sprachführer durchsuchen" autocomplete="off"></label><div id="pl"></div>`);
  const home = () => { $('#pl').innerHTML = `<div class="slist">${DX.phrases.map(p => `<button data-phr="${p.id}"><span class="sc" lang="ja">${p.ch}</span><span><b>${esc(p.t)}</b><small>${p.items.length} Sätze</small></span>${icon('next')}</button>`).join('')}</div><p class="note">Tippe auf einen Satz, um ihn groß zu zeigen.</p>`;
    $$('[data-phr]').forEach(b => b.onclick = () => chapter(DX.phrases.find(p => p.id === b.dataset.phr))); };
  $('#pq').oninput = () => { const q = $('#pq').value.trim().toLowerCase(); if (!q) return home(); const r = all().filter(i => i.de.toLowerCase().includes(q) || i.tip.toLowerCase().includes(q) || DX.plain(i.jp).includes(q) || DX.romaji(i.jp).replace(/ /g, '').includes(q.replace(/ /g, '')));
    $('#pl').innerHTML = r.length ? list(r) : '<p class="lead">Kein Treffer. Versuch es mit einem einzelnen Wort, zum Beispiel „Rechnung“.</p>'; bind(); };
  home(); };
const ask = (i, pool) => { const o = G.pick(pool.filter(x => x !== i && x.de !== i.de), 3), kind = G.one(['de', 'jp', ...(DX.audio.can && st.S.set.listen ? ['hear'] : []), ...(st.S.set.speak ? ['say'] : [])]);
  if (kind === 'say') return {t:'speak', id:'', ask:'Lies laut vor', jp:i.jp, de:i.de};
  if (kind === 'jp') return {t:'choice', id:'', ask:`Du möchtest sagen: „${esc(i.de)}“`, opts:G.shuf([i, ...o]).map(x => ({html:ruby(x.jp), ok:x === i, say:x.jp})), sol:ruby(i.jp), rom:DX.romaji(i.jp), say:i.jp};
  return {t:'choice', id:'', ...(kind === 'hear' ? {listen:1, auto:1, ask:'Hör zu. Was wurde gesagt?'} : {ask:'Was bedeutet das?', big:ruby(i.jp), rom:DX.romaji(i.jp)}), say:i.jp, opts:G.shuf([i, ...o]).map(x => ({html:esc(x.de), ok:x === i})), sol:`${ruby(i.jp)}<br>${esc(i.de)}`}; };
const chapter = p => { DX.full(esc(p.t), `<button class="btn wide" id="pg">Diese Sätze üben</button>${list(p.items)}<button class="lnk" id="pb">Alle Themen</button>`); bind(); $('#pb').onclick = DX.phraseBook;
  $('#pg').onclick = () => DX.play({queue:G.pick(p.items, 10).map(i => ask(i, p.items)), kind:'practice', color:'var(--red)', onEnd() { st.S.stat.phrase = (st.S.stat.phrase || 0) + this.right; }}); };
// ---- Probeprüfung
DX.MOCK = {
  n5:{d:'Grundwortschatz, te-Form, einfache Texte', lines:['ya','to','sa'], extra:['n1','n2','n3','n4','n5'], min:12, pass:80},
  n4:{d:'Kurzform, Passiv, Kausativ, längere Texte', lines:['no','ky','sh'], extra:[], min:15, pass:90}};
const SEC = {w:'Wörter und Kanji', g:'Grammatik', r:'Lesen', h:'Hören'};
const paper = lv => { const M = DX.MOCK[lv], us = DX.units.filter(u => M.lines.includes(u.line) || M.extra.includes(u.id)), ws = us.flatMap(u => u.words), ks = us.flatMap(u => u.kanji).map(k => DX.kanji[k]), ss = us.flatMap(u => u.sents), tag = (sec, q) => q.map(e => ({...e, sec}));
  const texts = G.pick(DX.reads[lv], 2).flatMap(r => r.qs.map(q => ({t:'choice', id:'', passage:ruby(r.jp), ask:esc(q.ask), opts:G.shuf([q.a, ...q.wrong].map((x, i) => ({html:esc(x), ok:!i}))), sol:esc(q.a)})));
  const hear = DX.audio.can ? [...G.pick(ss, 5).map(G.sChoice), ...G.pick(ws, 3).map(G.wHear)] : [];
  return [...tag('w', [...G.pick(ks, 5).map(G.jRead), ...G.pick(ws, 3).map(G.wDe), ...G.pick(ws, 2).map(G.wJp)]), ...tag('g', G.pick(us.flatMap(u => u.drills), 10).map(G.drill)), ...tag('r', texts), ...tag('h', hear)]; };
DX.mock = lv => { const M = DX.MOCK[lv], N = lv.toUpperCase(), n = 24 + (DX.audio.can ? 8 : 0);
  DX.sheet(`<h2>Probeprüfung ${N}</h2><p>${n} zufällige Fragen aus ${DX.audio.can ? 'vier' : 'drei'} Teilen, ${M.min} Minuten. Wie in der echten Prüfung erfährst du erst am Ende, was richtig war.</p><p>Bestanden ist ab ${M.pass} von 180 Punkten. Das Ergebnis ist eine grobe Einschätzung: Der echte JLPT ist länger und fragt mehr Wörter ab.</p>${DX.audio.can ? '' : '<p>Der Hörteil entfällt, weil auf diesem Gerät eine japanische Stimme fehlt.</p>'}<button class="btn wide" id="mgo">Prüfung starten</button>`);
  $('#mgo').onclick = () => { DX.closeSheet(); const queue = paper(lv); let pts, was = st.S.hi[lv] || 0;
    DX.play({queue, kind:'practice', mock:M.min, color:'#0a6fae', before(q) { const part = s => q.queue.filter(e => s.includes(e.sec)), rate = a => a.length ? a.filter(e => e.got).length / a.length : 0, h = part('h');
      pts = Math.round(h.length ? rate(part('wgr')) * 120 + rate(h) * 60 : rate(part('wgr')) * 180); st.S.hi[lv] = Math.max(was, pts); }, after: q => result(lv, q, pts)}); }; };
const result = (lv, q, pts) => { const M = DX.MOCK[lv], ok = pts >= M.pass, bad = q.queue.filter(e => !e.got);
  DX.full(`Ergebnis ${lv.toUpperCase()}`, `<div class="mres"><div class="cd">${DX.daruma({mood: ok ? 'happy' : 'worry', eyes: ok ? 2 : 1})}</div><h2>${pts} von 180 Punkten</h2><p>${ok ? 'Das hätte in dieser Probe gereicht.' : `Zum Bestehen fehlen ${M.pass - pts} Punkte.`}</p></div>
  <dl class="secs">${Object.keys(SEC).map(s => { const a = q.queue.filter(e => e.sec === s), r = a.filter(e => e.got).length; return a.length ? `<div><dt>${SEC[s]}</dt><dd>${r} von ${a.length}</dd><i><b style="width:${100 * r / a.length}%"></b></i></div>` : ''; }).join('')}</dl>
  ${bad.length ? `<h2>Das schaust du dir noch mal an</h2><ul class="errs">${bad.map(e => `<li><small>${e.ask}</small>${e.big && !e.listen ? `<b lang="ja">${e.big}</b>` : ''}<p>${e.got === false ? '' : '<em>Nicht beantwortet.</em> '}${e.sol}</p></li>`).join('')}</ul>` : '<p class="lead">Kein einziger Fehler!</p>'}<button class="btn wide" id="mag">Neue Prüfung</button>`); $('#mag').onclick = () => DX.mock(lv); };
})();
