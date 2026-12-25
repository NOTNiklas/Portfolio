// Spielt eine Folge von Übungen ab
(() => {
const {ruby, esc, icon} = DX, $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const praise = ['Richtig!','すごい！ Toll!','Genau!','いいね！ Schön!','Perfekt!','やった！ Geschafft!','Sitzt!'];
let P = null;
// o: title, queue, kind, onEnd(result), exam, lesson
DX.play = o => {
  const host = $('#player'); if (!o.queue.length) return DX.toast('Hier gibt es gerade nichts zu üben.');
  P = {...o, i:0, right:0, total:0, combo:0, maxCombo:0, t0:Date.now(), queue:[...o.queue], len:o.queue.length, wrong:[], xp:0};
  host.hidden = false; document.body.classList.add('playing');
  host.style.setProperty('--line', o.color || 'var(--red)');
  host.innerHTML = `<header class="phead"><button class="ib" data-q="quit" aria-label="Übung verlassen">${icon('x')}</button><div class="track" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="100"><i></i><b>${icon('train')}</b></div><span class="combo" aria-live="polite"></span></header><main class="pbody" tabindex="-1"></main><footer class="pfoot"></footer>`;
  $('[data-q=quit]', host).onclick = quit; DX.audio.sfx('door'); step();
  if (P.mock) { const me = P, tick = () => { if (P !== me) return clearInterval(iv); const s = Math.max(0, Math.round((me.t0 + me.mock * 6e4 - Date.now()) / 1000)); $('.combo').textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; if (!s && !me.over && $('#cere').hidden) { me.i = me.queue.length; DX.closeSheet(); DX.toast('Die Zeit ist um.'); step(); } }, iv = setInterval(tick, 1000); tick(); }
};
DX.playing = () => !!P; DX.current = () => P && P.queue[P.i];
function quit() { if (P && P.i > 0 && !P.asking) { P.asking = 1; DX.sheet(`<h2>Wirklich aussteigen?</h2><p>Dein Fortschritt in dieser Übung geht verloren.</p><div class="row"><button class="btn" data-close>Weiterlernen</button><button class="btn ghost" id="qx">Aussteigen</button></div>`, () => P && (P.asking = 0)); $('#qx').onclick = () => { DX.closeSheet(); close(); }; } else close(); }
DX.quitPlayer = quit;
function close() { DX.audio.stop(); DX.audio.stopListen(); P = null; $('#player').hidden = true; $('#player').innerHTML = ''; document.body.classList.remove('playing'); DX.render(); }
DX.closePlayer = close;
function bar() { const p = Math.round(100 * P.i / P.queue.length), t = $('.track'); if (!t) return; t.style.setProperty('--p', p + '%'); t.setAttribute('aria-valuenow', p); if (!P.mock) $('.combo').textContent = P.combo >= 3 ? `${P.combo} am Stück` : ''; }
function foot(html, cls = '') { const f = $('.pfoot'); f.className = 'pfoot ' + cls; f.innerHTML = html; }
function step() {
  bar(); if (P.i >= P.queue.length) return end();
  const e = P.queue[P.i], b = $('.pbody'); P.done = false; b.scrollTop = 0; b.innerHTML = ''; const d = document.createElement('div'); d.className = 'exer x-' + e.t; b.append(d);
  R[e.t](e, d); if (e.auto && e.say) setTimeout(() => DX.audio.say(e.say), 250);
  else if (DX.st.S.set.auto && !P.mock && e.say && e.big && e.t === 'choice' && !e.listen && !/Lücke|Form|liest man|Aussprache/.test(e.ask)) setTimeout(() => DX.audio.say(e.say), 250);
}
const next = () => { P.i++; step(); };
const head = e => `${e.passage ? `<div class="passage" lang="ja">${e.passage}</div>` : ''}<h1 class="ask">${e.ask}</h1>${e.listen ? `<div class="hear"><button class="play" data-say="${esc(e.say)}" aria-label="Anhören">${icon('sound')}</button><button class="play slow" data-say="${esc(e.say)}" data-rate="0.55" aria-label="Langsam anhören">${icon('slow')}</button></div>` : ''}${e.big ? `<div class="big ${e.big.length < 40 && !/<ruby/.test(e.big) ? 'xl' : ''}">${e.say && !P.mock && !e.listen && !/Lücke|Form|liest man|Aussprache/.test(e.ask) ? `<button class="sayb" data-say="${esc(e.say)}" aria-label="Anhören">${icon('sound')}</button>` : ''}<div lang="ja">${e.big}${DX.showRomaji() && !P.mock && e.rom && !/Aussprache|Form/.test(e.ask) ? `<small class="rom">${esc(e.rom)}</small>` : ''}</div></div>` : ''}${e.text ? `<p class="src">${esc(e.text)}</p>` : ''}${e.note ? `<p class="note">${esc(e.note)}</p>` : ''}`;
const checkBtn = (label = P.mock ? 'Weiter' : 'Prüfen', dis = true) => foot(`<button class="btn wide" id="chk" ${dis ? 'disabled' : ''}>${label}</button>`);
// Auswertung
function judge(e, ok, extra = '') {
  if (P.done) return; P.done = true; P.total++;
  if (P.mock) { e.got = ok; if (ok) { P.right++; P.xp += 2; } if (e.id) DX.st.grade(e.id, ok); return next(); }   // Prüfung: Auflösung erst am Ende
  const retry = e.retry; if (ok) { if (!retry) P.right++; P.combo++; P.maxCombo = Math.max(P.maxCombo, P.combo); P.xp += retry ? 1 : 2; } else { P.combo = 0; P.wrong.push(e); if (retry) {} }
  if (retry) P.total--;
  if (e.id && !(retry && ok)) DX.st.grade(e.id, ok);
  if (e.listen && ok) { DX.st.S.stat.listen++; DX.st.quest('listen'); }
  if (P.review) { DX.st.S.stat.review++; DX.st.quest('review'); }
  DX.audio.sfx(ok ? 'ok' : 'no'); DX.audio.buzz(ok ? 15 : 60);
  if (!ok && !P.exam && (e.tries = (e.tries || 0) + 1) < 3) P.queue.push({...e, retry:1, opts: e.opts && DX.gen.shuf(e.opts), bank: e.bank && DX.gen.shuf(e.bank)});
  bar(); $('.exer').classList.add('locked');
  const u = e.u || (e.id && /^[sd]:/.test(e.id) ? e.id.slice(2).split('.')[0] : '');
  foot(`<div class="fb"><div class="fbd">${DX.daruma({mood: ok ? 'happy' : 'worry', eyes:2})}</div><div class="fbt"><b>${ok ? (P.combo && P.combo % 5 === 0 ? `${P.combo} am Stück!` : DX.gen.one(praise)) : 'Noch nicht ganz'}</b>${!ok || e.listen || e.t === 'type' || extra ? `<div class="sol">${ok ? '' : '<span>Richtig ist:</span> '}${e.sol || ''}${e.rom && DX.showRomaji() ? `<small class="rom">${esc(e.rom)}</small>` : ''}${e.de && typeof e.de === 'string' ? `<small>${esc(e.de)}</small>` : ''}</div>` : ''}${extra ? `<p>${extra}</p>` : ''}${!ok && e.why ? `<p class="why">${e.why}</p>` : ''}${!ok && u && !DX.unit[u].kana ? `<button class="lnk" id="whyg">Erklärung ansehen</button>` : ''}</div></div><div class="row"><button class="btn wide" id="nx">Weiter</button></div>`, ok ? 'ok' : 'no');
  $('#nx').onclick = next; $('#nx').focus({preventScroll:true}); if ($('#whyg')) $('#whyg').onclick = () => DX.sheet(`<h2>${esc(DX.unit[u].title)}</h2><div class="gram">${DX.mark(DX.unit[u].g)}</div>`);
  if (!e.listen && e.say && DX.st.S.set.auto && ok && !['speak','pairs'].includes(e.t)) DX.audio.say(e.say);
}
const R = {
  info(e, d) { d.innerHTML = `<h1 class="ask">${esc(e.title)}</h1><div class="gram">${e.html}</div>`; checkBtn('Verstanden', false); $('#chk').onclick = next; },
  card(e, d) {
    if (e.kind === 'kana') { const k = DX.kana_[e.c]; d.innerHTML = `<h1 class="ask">Neues Zeichen</h1><div class="lcard">${e.c.length === 1 ? DX.strokeAnim(e.c) : `<div class="xlk" lang="ja">${e.c}</div>`}<div class="lk"><strong>${k.r}</strong><button class="sayb" data-say="${e.c}" aria-label="Anhören">${icon('sound')}</button></div>${k.tip ? `<p>${k.tip}</p>` : e.c.length > 1 ? `<p>${ruby([...e.c][0])} und kleines ${ruby([...e.c][1])} werden zu einer Silbe.</p>` : ''}</div>`; DX.audio.say(e.c); }
    if (e.kind === 'word') { const w = e.w; d.innerHTML = `<h1 class="ask">Neues Wort</h1><div class="lcard">${w.e ? `<div class="emo xl">${w.e}</div>` : ''}<div class="lk jpw"><div>${ruby(w.jp, {furi:'on'})}<small class="rom">${esc(DX.romaji(w.jp))}</small></div><button class="sayb" data-say="${esc(w.jp)}" aria-label="Anhören">${icon('sound')}</button></div><p class="mean">${esc(w.de)}</p></div>`; DX.audio.say(w.jp); if (!DX.st.S.srs[w.id]) DX.st.S.srs[w.id] = {s:0, d:DX.st.dayNum() + 1, w:0}; }
    if (e.kind === 'kanji') { const k = e.k; d.innerHTML = `<h1 class="ask">Neues Kanji</h1><div class="lcard">${DX.strokeAnim(k.k)}<p class="mean">${esc(k.de)}</p>${DX.kanjiFacts(k)}</div>`; }
    $$('.anim', d).forEach(s => { DX.runAnim(s); s.onclick = () => DX.runAnim(s); }); checkBtn('Weiter', false); $('#chk').onclick = next; $('#chk').focus({preventScroll:true});
  },
  choice(e, d) {
    d.innerHTML = head(e) + `<div class="opts ${e.grid || e.pic ? 'grid' : ''} ${e.pic ? 'pic' : ''}" role="group">${e.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="n">${i + 1}</span><span>${o.html}</span></button>`).join('')}</div>`;
    let sel = -1; checkBtn(); $$('.opt', d).forEach(b => b.onclick = () => { if (P.done) return; sel = +b.dataset.i; $$('.opt', d).forEach(x => x.setAttribute('aria-pressed', x === b)); if (e.opts[sel].say && !e.listen && !P.mock) DX.audio.say(e.opts[sel].say); $('#chk').disabled = false; });
    $('#chk').onclick = () => { $$('.opt', d).forEach((x, i) => P.mock || x.classList.add(e.opts[i].ok ? 'good' : i === sel ? 'bad' : 'dim')); judge(e, !!e.opts[sel].ok); };
  },
  build(e, d) {
    d.innerHTML = head(e) + `<div class="line" aria-label="Deine Antwort"></div><div class="bank"></div>`; const L = $('.line', d), B = $('.bank', d); checkBtn();
    const show = t => e.de === 1 ? esc(t) : ruby(t); const up = () => { $('#chk').disabled = !L.children.length; };
    e.bank.forEach((t, i) => { const s = document.createElement('span'); s.className = 'slot'; const b = document.createElement('button'); b.className = 'tok'; b.innerHTML = show(t); b.dataset.i = i; s.append(b); B.append(s);
      b.onclick = () => { if (P.done) return; if (b.parentNode === L) s.append(b); else { s.style.width = b.offsetWidth + 'px'; s.style.height = b.offsetHeight + 'px'; L.append(b); if (e.de !== 1) DX.audio.say(t); else DX.audio.sfx('tap'); } up(); }; });
    $('#chk').onclick = () => { const got = $$('.tok', L).map(b => e.bank[b.dataset.i]); const low = a => a.map(x => x.toLowerCase()).join(' ');
      let ok = e.de === 1 ? low(got) === low(e.ans) : got.map(DX.plain).join() === e.ans.map(DX.plain).join(), ex = '';
      if (!ok && e.de !== 1 && !e.strict && DX.orderOk(e.ans, got)) { ok = true; ex = 'Auch diese Reihenfolge geht.'; }
      if (!ok && e.de === 1 && got.length === e.ans.length && [...got].map(x => x.toLowerCase()).sort().join() === [...e.ans].map(x => x.toLowerCase()).sort().join()) { ok = true; ex = 'Die Wörter stimmen. Achte auf die Reihenfolge.'; }
      judge(e, ok, ex); };
  },
  type(e, d) {
    d.innerHTML = head(e) + `<input class="tin" id="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="z. B. sushi" aria-label="Antwort"><p class="prev" lang="ja" aria-live="polite"></p><p class="note">Tippe in lateinischen Buchstaben, die App macht Kana daraus. Eine japanische Tastatur geht auch.</p>`;
    const t = $('#tin'), pv = $('.prev', d); checkBtn(); t.oninput = () => { pv.textContent = DX.ime(t.value.trim()); $('#chk').disabled = !t.value.trim(); }; t.onkeydown = v => { if (v.key === 'Enter' && t.value.trim() && !v.isComposing) { v.preventDefault(); v.stopPropagation(); $('#chk')?.click(); } };
    if (matchMedia('(hover:hover)').matches) t.focus({preventScroll:true});
    $('#chk').onclick = () => { const raw = t.value.trim(), a = DX.norm(DX.ime(raw, 1).replace(/ /g, '')); const ok = e.ans.some(x => DX.norm(x) === a || x === raw || e.big && DX.romaji(x).replace(/ /g, '') === raw.toLowerCase()); const near = !ok && e.ans.some(x => DX.loose(x) === DX.loose(a)); t.disabled = true; t.classList.add(ok || near ? 'good' : 'bad'); judge(e, ok || near, near ? `Fast genau. In Kana schreibt man es <span lang="ja">${esc(e.ans[0])}</span>.` : ''); };
  },
  num(e, d) {
    d.innerHTML = head(e) + `<div class="till"><output id="disp">0</output><span>円</span></div><div class="keys">${[1,2,3,4,5,6,7,8,9,'00',0,'⌫'].map(k => `<button data-k="${k}" ${k === '⌫' ? 'aria-label="Löschen"' : ''}>${k}</button>`).join('')}</div>`; let v = ''; checkBtn();
    const put = k => { if (P.done) return; v = k === '⌫' ? v.slice(0, -1) : (v + k).replace(/^0+/, '').slice(0, 7); $('#disp').textContent = v ? (+v).toLocaleString('de-DE') : '0'; $('#chk').disabled = !v; DX.audio.sfx('tap'); };
    $$('.keys button', d).forEach(b => b.onclick = () => put(b.dataset.k)); P.key = put; $('#chk').onclick = () => { P.key = null; judge(e, +v === e.n); };
  },
  pairs(e, d) {
    const A = DX.gen.shuf(e.items), B = DX.gen.shuf(e.items); d.innerHTML = `<h1 class="ask">${e.ask}</h1><div class="pairs"><div>${A.map(x => `<button class="opt pa" data-s="a" data-id="${esc(x.id)}">${x.a}</button>`).join('')}</div><div>${B.map(x => `<button class="opt pa" data-s="b" data-id="${esc(x.id)}">${x.b}</button>`).join('')}</div></div>`;
    foot(''); let sel = null, left = e.items.length, miss = 0;
    $$('.pa', d).forEach(b => b.onclick = () => { if (b.classList.contains('gone')) return; if (b.dataset.s === 'a') DX.audio.say(e.items.find(x => x.id === b.dataset.id).say);
      if (!sel || sel.dataset.s === b.dataset.s) { sel?.setAttribute('aria-pressed', false); sel = sel === b ? null : b; sel?.setAttribute('aria-pressed', true); return; }
      if (sel.dataset.id === b.dataset.id) { [sel, b].forEach(x => { x.classList.add('gone'); x.setAttribute('aria-pressed', false); x.disabled = true; }); DX.audio.sfx('coin'); DX.st.grade(b.dataset.id, true); sel = null; if (!--left) { judge({...e, id:''}, miss < 3, miss ? `${miss} ${miss === 1 ? 'Fehlgriff' : 'Fehlgriffe'}` : ''); } }
      else { const x = sel; miss++; [x, b].forEach(y => { y.classList.add('shake'); y.setAttribute('aria-pressed', false); setTimeout(() => y.classList.remove('shake'), 400); }); sel = null; DX.audio.sfx('no'); } });
  },
  draw(e, d) {
    d.innerHTML = `<h1 class="ask">${e.ask}</h1><div class="padhost"></div>`; foot(`<button class="btn wide ghost" id="skipd">Überspringen</button>`);
    if (e.c.length === 1 && DX.kana_[e.c]) DX.audio.say(e.c); DX.pad($('.padhost', d), {char:e.c, mode:e.mode, onDone: m => judge(e, e.mode === 'trace' || m <= Math.max(2, DX.strokes[e.c[0]].length * .5), m ? '' : 'Jeder Strich hat gesessen.')});
    $('#skipd').onclick = () => { P.i++; step(); };
  },
  speak(e, d) {
    d.innerHTML = `<h1 class="ask">${e.ask}</h1><div class="big"><button class="sayb" data-say="${esc(e.jp)}" aria-label="Anhören">${icon('sound')}</button><div>${ruby(e.jp)}${DX.showRomaji() ? `<small class="rom">${esc(DX.romaji(e.jp))}</small>` : ''}</div></div><p class="note">${esc(e.de)}</p><div class="micbox"></div>`; e.sol = ruby(e.jp); const M = $('.micbox', d); let tries = 0; const E = {...e, de:'', say:''};
    setTimeout(() => DX.audio.say(e.jp), 250);
    const count = () => { DX.st.S.stat.speak++; DX.st.quest('speak'); };
    const self = msg => { M.innerHTML = `<p class="hinttx">${msg || 'Hör zu, sprich laut nach und schätze dich ehrlich ein.'}</p>`; foot(`<div class="row"><button class="btn ghost" id="sn">Noch wacklig</button><button class="btn" id="sy">Klang gut</button></div>`); $('#sy').onclick = () => { count(); judge(E, true); }; $('#sn').onclick = () => { count(); DX.audio.say(e.jp, .6); }; };
    if (!DX.audio.canListen) return self();
    M.innerHTML = `<button class="mic" id="mic" aria-label="Aufnahme starten">${icon('mic')}</button><p class="hinttx" aria-live="polite">Tippe und sprich</p>`; foot(`<button class="btn wide ghost" id="cant">Ich kann gerade nicht sprechen</button>`);
    $('#cant').onclick = () => { P.queue = P.queue.filter((x, i) => i <= P.i || x.t !== 'speak'); next(); };
    const mic = $('#mic'), h = $('.hinttx', M); let on = false;
    mic.onclick = async () => { if (on) return DX.audio.stopListen(); on = true; mic.classList.add('on'); h.textContent = 'Ich höre zu …';
      try { const alts = await DX.audio.listen(); if (!P || P.queue[P.i] !== e) return; const best = alts.map(a => [DX.speechScore(a, e.jp), a]).sort((a, b) => b[0] - a[0])[0]; const pc = Math.round(best[0] * 100); tries++; on = false; mic.classList.remove('on');
        if (pc >= 72) { count(); h.textContent = ''; judge(E, true, `${pc} % getroffen. Verstanden: ${esc(best[1])}`); }
        else if (tries >= 3) { h.textContent = `Verstanden: ${best[1]}`; self(`Verstanden wurde „${esc(best[1])}“ (${pc} %). Hör noch einmal genau hin.`); }
        else h.textContent = `Verstanden: „${best[1]}“ (${pc} %). Noch ein Versuch!`; }
      catch (er) { on = false; if (!P || P.queue[P.i] !== e) return; mic.classList.remove('on'); if (DX.audio.sttOff || er === 'none' || er === 'network') self('Die Spracherkennung ist hier nicht verfügbar. Sprich laut nach und schätze dich selbst ein.'); else h.textContent = 'Ich habe nichts gehört. Tippe noch einmal.'; } };
  },
};
function end() {
  if (P.over) return; P.over = true; if (P.mock) P.total = P.queue.length; const q = P, ms = Date.now() - q.t0; let acc = q.total ? q.right / q.total : 1; let pass = !q.exam || acc >= .8;
  $('.track').style.setProperty('--p', '100%');
  if (!pass) { DX.audio.sfx('no'); DX.st.save(); $('.pbody').innerHTML = `<div class="endc">${DX.daruma({mood:'fallen', cls:'tilt'})}<h1>${q.right} von ${q.total} richtig</h1><p>Für den Stempel brauchst du 80 Prozent. ${ruby('{七転|ななころ}び{八起|やお}き')}: siebenmal fallen, achtmal aufstehen.</p></div>`; foot(`<div class="row"><button class="btn ghost" id="e1">Zurück</button><button class="btn" id="e2">Noch einmal</button></div>`); $('#e1').onclick = close; $('#e2').onclick = () => DX.play({...q, queue:q.again()}); return; }
  let xp = Math.max(5, q.xp) + (q.exam ? 20 : 0) + (acc === 1 && q.total >= 5 ? 10 : 0) + Math.min(10, q.maxCombo / 2 | 0);
  let stamp = null; if (q.lesson) { const S = DX.st.S, k = q.lesson.key, o = S.lessons[k] || {n:0, best:0}; if (o.n) xp = Math.ceil(xp * .6); S.lessons[k] = {n:o.n + 1, best:Math.max(o.best, Math.round(acc * 100))};
    if (q.exam) { DX.lessons(q.lesson.u).forEach(l => S.lessons[l.key] = S.lessons[l.key] || {n:1, best:0}); if (!S.stamps[q.lesson.u.id]) { S.stamps[q.lesson.u.id] = DX.st.dayStr(); S.coins += 30; stamp = q.lesson.u; } } }
  q.before?.(q); const ev = DX.st.finish({xp, right:q.right, total:q.total, maxCombo:q.maxCombo, ms, kind:q.kind}); q.onEnd?.(ev, acc);
  DX.ceremony({ev, acc, ms, q, stamp}, () => { close(); q.after?.(q); });
}
document.addEventListener('keydown', ev => { if (!P || $('#sheet:not([hidden])')) return; const e = P.queue[P.i];
  if (ev.key === 'Enter' && !ev.target.closest('button')) { const b = $('.pfoot #nx, .pfoot #chk'); if (b && !b.disabled) { ev.preventDefault(); b.click(); } }
  else if (ev.key === 'Escape') quit();
  else if (ev.target.id === 'tin') return; else if (P.key && (/^\d$/.test(ev.key) || ev.key === 'Backspace')) P.key(ev.key === 'Backspace' ? '⌫' : ev.key);
  else if (e?.t === 'choice' && /^[1-4]$/.test(ev.key)) $$('.exer .opt')[ev.key - 1]?.click();
  else if (ev.key === ' ' && e?.say && !ev.target.closest('button')) { ev.preventDefault(); DX.audio.say(e.say); } });
})();
