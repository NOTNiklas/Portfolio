// Handschrift: Strichfolge zeigen und eigene Striche prüfen (Koordinaten 109 × 109 aus KanjiVG)
(() => {
const NS = 'http://www.w3.org/2000/svg', cache = {};
const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
const sample = (pts, n) => { // gleichmäßig neu abtasten
  const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i-1] + Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1]));
  const L = d[d.length-1] || 1, o = []; let j = 0;
  for (let i = 0; i < n; i++) { const t = L * i / (n - 1); while (j < d.length - 2 && d[j+1] < t) j++; const f = (t - d[j]) / ((d[j+1] - d[j]) || 1); o.push([pts[j][0] + (pts[j+1]?.[0] - pts[j][0] || 0) * f, pts[j][1] + (pts[j+1]?.[1] - pts[j][1] || 0) * f]); }
  return o; };
const target = d => cache[d] || (cache[d] = (() => { const p = el('path', {d}); const L = p.getTotalLength(); return Array.from({length: 24}, (_, i) => { const q = p.getPointAtLength(L * i / 23); return [q.x, q.y]; }); })());
const dist = (a, b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
DX.matchStroke = (pts, d) => {
  const T = target(d), len = p => p.slice(1).reduce((s, q, i) => s + dist(q, p[i]), 0), LT = len(T);
  if (pts.length < 2) pts = [pts[0], [pts[0][0] + .1, pts[0][1] + .1]];
  const U = sample(pts, 24), LU = len(U);
  const avg = (A, B) => A.reduce((s, p, i) => s + dist(p, B[i]), 0) / 24, fwd = avg(U, T), rev = avg([...U].reverse(), T);
  const tol = Math.max(13, Math.min(18, LT * .28));
  if (fwd <= tol && LU > LT * .45 - 4 && LU < LT * 1.9 + 14 && dist(U[0], T[0]) < 27 && dist(U[23], T[23]) < 27) return fwd <= rev + 2 || LT < 14 ? 'ok' : 'rev';
  return rev <= tol ? 'rev' : 'no';
};
// opts: char, mode 'trace' (Vorlage sichtbar) | 'memory', onDone(fehler)
DX.pad = (host, opts) => {
  const chars = [...opts.char].filter(c => DX.strokes[c]); let ci = 0;
  host.innerHTML = `<div class="padwrap"><svg class="pad" viewBox="0 0 109 109" aria-label="Schreibfeld"></svg></div><div class="padbar"><button class="mini" data-p="play">${DX.icon('eye')} Vormachen</button><button class="mini" data-p="clear">${DX.icon('undo')} Neu</button><span class="padmsg" aria-live="polite"></span></div>`;
  const svg = host.querySelector('.pad'), msg = host.querySelector('.padmsg'); let S, i, miss, tries, busy, grid, ghost, ink, live, pts;
  const say = t => msg.textContent = t;
  function init() { S = DX.strokes[chars[ci]]; i = 0; miss = miss || 0; tries = 0; busy = false; svg.innerHTML = '';
    grid = el('g', {class:'grid'}, svg); el('path', {d:'M54.5 3v103M3 54.5h103'}, grid); ghost = el('g', {class:'ghost'}, svg);
    if (opts.mode === 'trace') S.forEach(d => el('path', {d}, ghost)); ink = el('g', {class:'ink'}, svg); hint(); say(opts.mode === 'trace' ? `Strich 1 von ${S.length}` : `${S.length} ${S.length === 1 ? 'Strich' : 'Striche'}`); }
  function hint(force) { svg.querySelector('.hint')?.remove(); if (i >= S.length || opts.mode !== 'trace' && !force) return; const g = el('g', {class:'hint'}, svg), p = target(S[i]);
    if (force) { const h = el('path', {d:S[i], class:'flash', pathLength:1}, g); }
    el('circle', {cx:p[0][0], cy:p[0][1], r:5.2}, g); const t = el('text', {x:p[0][0], y:p[0][1] + 2.3, 'text-anchor':'middle'}, g); t.textContent = i + 1; }
  function play() { if (busy) return; busy = true; const g = el('g', {class:'demo'}, svg); let k = 0; ink.style.opacity = .15;
    (function step() { if (!svg.isConnected) return; if (k >= S.length) return setTimeout(() => { g.remove(); ink.style.opacity = 1; busy = false; }, 500);
      const p = el('path', {d:S[k], pathLength:1}, g), dur = Math.max(220, target(S[k]).reduce((s, q, j, a) => j ? s + dist(q, a[j-1]) : 0, 0) * 9); p.style.setProperty('--dur', dur + 'ms'); k++; setTimeout(step, dur + 90); })(); }
  const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 109, (e.clientY - r.top) / r.height * 109]; };
  svg.onpointerdown = e => { if (busy || i >= S.length) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch {} pts = [at(e)]; live = el('polyline', {class:'live'}, svg); };
  svg.onpointermove = e => { if (!pts) return; (e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]).forEach(x => pts.push(at(x))); live.setAttribute('points', pts.map(p => p.map(v => v.toFixed(1)).join()).join(' ')); };
  svg.onpointercancel = () => { live?.remove(); pts = null; };
  svg.onpointerup = () => { if (!pts) return; const r = DX.matchStroke(pts, S[i]), P = pts; pts = null; live.remove();
    if (r === 'ok') { DX.audio.sfx('stroke'); el('path', {d:S[i], class:'snap'}, ink); i++; tries = 0;
      if (i >= S.length) { svg.querySelector('.hint')?.remove(); DX.st.S.stat.draw++; DX.st.quest('draw'); DX.audio.sfx('coin'); svg.classList.add('full'); say('Geschafft!'); ci++;
        setTimeout(() => { svg.classList.remove('full'); if (ci < chars.length) init(); else opts.onDone?.(miss); }, 520); return; }
      say(`Strich ${i + 1} von ${S.length}`); hint(); }
    else { const b = el('polyline', {class:'bad', points:P.map(p => p.join()).join(' ')}, svg); setTimeout(() => b.remove(), 350); miss++; tries++; DX.audio.buzz(30); say(r === 'rev' ? 'Richtung umdrehen' : 'Noch einmal'); if (tries >= 2) hint(true); } };
  host.querySelector('[data-p=play]').onclick = () => { if (opts.mode !== 'trace') miss += 2; play(); };
  host.querySelector('[data-p=clear]').onclick = () => { if (!busy && i < S.length) init(); };
  init(); return {play};
};
DX.strokeAnim = c => `<svg class="anim" viewBox="0 0 109 109" data-anim="${c}" role="img" aria-label="Strichfolge von ${c}"><g class="grid"><path d="M54.5 3v103M3 54.5h103"/></g><g class="ghost">${(DX.strokes[c] || []).map(d => `<path d="${d}"/>`).join('')}</g><g class="demo"></g></svg>`;
DX.runAnim = svg => { if (svg.dataset.run) return; svg.dataset.run = 1; const g = svg.querySelector('.demo'), S = DX.strokes[svg.dataset.anim] || []; g.innerHTML = ''; let k = 0;
  (function step() { if (!svg.isConnected) return; if (k >= S.length) { delete svg.dataset.run; return; } const p = el('path', {d:S[k], pathLength:1}, g), dur = 420; p.style.setProperty('--dur', dur + 'ms'); k++; setTimeout(step, dur + 60); })(); };
})();
