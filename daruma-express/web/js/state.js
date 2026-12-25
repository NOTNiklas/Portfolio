// Spielstand, Serien, Tagesaufgaben, Wiederholungsplan
(() => {
const KEY = 'daruma-express-v1';
const pad = n => String(n).padStart(2, '0');
const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayNum = (s = dayStr()) => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const numDay = n => new Date(n * 864e5).toISOString().slice(0, 10);
const fresh = () => ({v:1, upd:0, name:'', xp:0, coins:50, goal:50, days:{}, streak:0, best:0, last:null, freeze:1, lessons:{}, stamps:{}, srs:{}, stories:{}, miss:{},
  ach:{}, hi:{}, own:['c:red'], color:'red', hat:'', double:0, quests:null, omikuji:null, comeback:null, seenStreak:null, onboard:false, openAll:false, open:{},
  stat:{lessons:0, perfect:0, maxCombo:0, draw:0, speak:0, listen:0, review:0, comeback:0, night:0, early:0, right:0, total:0, ms:0},
  set:{romaji:'auto', furi:'on', sfx:true, auto:true, rate:0.9, theme:'auto', speak:true, listen:true, remind:'19:00', type:true}});
let S = fresh();
const merge = (a, b) => { for (const k in b) a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? merge(a[k], b[k]) : b[k]; return a; };
const INTERVAL = [0, 1, 2, 4, 8, 16, 35, 80, 160];
let remote = null, timer;
const api = {
  dayStr, dayNum, numDay,
  get S() { return S; },
  load() {
    let raw = null; try { raw = window.DarumaNative?.load?.() || localStorage.getItem(KEY); } catch {}
    if (raw) try { S = merge(fresh(), JSON.parse(raw)); } catch {}
    api.rollover();
  },
  save(quiet) {
    if (!quiet) S.upd = Date.now();
    const j = JSON.stringify(S);
    try { localStorage.setItem(KEY, j); } catch {}
    try { window.DarumaNative?.save?.(j); } catch {}
    api.pushWidget();
    if (remote && !quiet) { clearTimeout(timer); timer = setTimeout(() => remote.put(j), 1500); }
  },
  replace(obj) { S = merge(fresh(), obj); api.rollover(); api.save(true); },
  reset() { S = fresh(); api.save(); },
  setRemote(r) { remote = r; },
  // Daten für das Homescreen-Widget
  widgetData() {
    const t = api.today(), days = [];
    for (let i = 6; i >= 0; i--) { const d = numDay(dayNum() - i); const x = S.days[d]; days.push(!x ? 0 : x.frozen ? 2 : x.done ? (x.xp >= x.goal ? 3 : 1) : 0); }
    const w = api.wordOfDay();
    return {day: dayStr(), streak: S.streak, last: S.last, freeze: S.freeze, done: !!t.done, xp: t.xp, goal: S.goal, due: api.due().length, color: S.color, week: days,
      word: DX.plain(w.jp), kana: w.kana, de: w.de, remind: S.set.remind, name: S.name, words: Array.from({length: 14}, (_, i) => { const x = api.wordOfDay(i); return [DX.plain(x.jp), x.kana, x.de]; })};
  },
  pushWidget() { try { window.DarumaNative?.widget?.(JSON.stringify(api.widgetData())); } catch {} },
  wordOfDay(off = 0) { const pool = DX.words.filter(w => DX.unit[w.u].i >= 5 && w.kana.length < 9); return pool[(dayNum() + off) * 37 % pool.length]; },
  today() { const d = dayStr(); return S.days[d] = S.days[d] || {xp:0, n:0, goal:S.goal, ms:0}; },
  // Tageswechsel: Serie prüfen, Amulette einlösen
  rollover() {
    const now = dayNum();
    if (S.last) {
      let gap = now - dayNum(S.last) - 1;
      if (gap > 0 && S.streak > 0) {
        if (gap <= S.freeze) { for (let i = 1; i <= gap; i++) S.days[numDay(dayNum(S.last) + i)] = {xp:0, n:0, goal:S.goal, frozen:true}; S.freeze -= gap; S.last = numDay(now - 1); S.frozeMsg = gap; }
        else { if (S.streak >= 2 && gap <= 3) S.comeback = {was:S.streak, need:3, day:dayStr()}; S.lostMsg = S.streak; S.streak = 0; }
      }
    }
    if (S.comeback && S.comeback.day !== dayStr()) S.comeback = null;
    api.quests();
  },
  quests() {
    const d = dayStr();
    if (S.quests?.day === d) return S.quests;
    const pool = [['xp', 'Sammle {n} Punkte', S.goal], ['lessons', 'Schließe {n} Übungen ab', 3], ['perfect', 'Schaffe {n} Übung ohne Fehler', 1], ['draw', 'Schreibe {n} Zeichen', 10], ['speak', 'Sprich {n} Sätze nach', 5], ['listen', 'Löse {n} Höraufgaben', 8], ['review', 'Wiederhole {n} Karten', 12], ['combo', 'Schaffe {n} richtige am Stück', 10], ['game', 'Spiele {n} Runden', 2], ['story', 'Lies {n} Geschichte', 1]]
      .filter(q => !(q[0] === 'speak' && !S.set.speak) && !(q[0] === 'listen' && !S.set.listen) && !(q[0] === 'review' && Object.keys(S.srs).length < 12) && !(q[0] === 'story' && !S.lessons['t2.exam']));
    const pick = [pool[0]]; let seed = dayNum() * 9301 + 49297;
    while (pick.length < 3) { seed = (seed * 9301 + 49297) % 233280; const q = pool[1 + seed % (pool.length - 1)]; if (!pick.includes(q)) pick.push(q); }
    S.quests = {day:d, chest:false, list: pick.map(([k, t, n]) => ({k, t: t.replace('{n}', n), n, v:0, got:false}))};
    return S.quests;
  },
  quest(k, n = 1, set) { const got = []; for (const q of api.quests().list) if (q.k === k && !q.got) { q.v = set ? Math.max(q.v, n) : q.v + n; if (q.v >= q.n) { q.v = q.n; q.got = true; S.coins += 15; got.push(q); } } return got; },
  // Eine Übung ist geschafft
  finish({xp, right, total, maxCombo, ms, kind}) {
    const T = api.today(), h = new Date().getHours(), before = {xp:T.xp, done:!!T.done, level:api.level().n};
    if (S.double > Date.now()) xp *= 2;
    T.goal = S.goal; T.xp += xp; T.n++; T.ms += ms; S.xp += xp; S.stat.lessons++; S.stat.ms += ms; S.stat.right += right; S.stat.total += total;
    S.stat.maxCombo = Math.max(S.stat.maxCombo, maxCombo);
    const perfect = right === total && total >= 5; if (perfect) S.stat.perfect++;
    if (h >= 23 || h < 3) S.stat.night++; if (h >= 4 && h < 7) S.stat.early++;
    let coins = perfect ? 10 : 5; const ev = {xp, perfect, first:false, goal:false, quests:[], back:false};
    if (!T.done) { T.done = true; S.streak++; S.last = dayStr(); S.best = Math.max(S.best, S.streak); ev.first = true;
      const bonus = {3:30, 7:75, 14:100, 30:250, 50:300, 100:500, 200:750, 365:2000}[S.streak]; if (bonus) { coins += bonus; ev.mile = {n:S.streak, bonus}; } }
    if (S.comeback) { S.comeback.need--; if (S.comeback.need <= 0) { S.streak += S.comeback.was; S.best = Math.max(S.best, S.streak); S.comeback = null; S.stat.comeback++; ev.back = true; } }
    if (before.xp < S.goal && T.xp >= S.goal) { ev.goal = true; coins += 20; }
    ev.quests = [...api.quest('xp', xp), ...api.quest('lessons'), ...(perfect ? api.quest('perfect') : []), ...api.quest('combo', maxCombo, true), ...(kind === 'game' ? api.quest('game') : [])];
    S.coins += coins; ev.coins = coins; ev.level = api.level().n > before.level ? api.level() : null;
    ev.ach = api.achievements(); api.save(); return ev;
  },
  achievements() { const got = []; for (const [id, t, d, f, n] of DX.achDefs) if (!S.ach[id] && f(S) >= n) { S.ach[id] = dayStr(); S.coins += 25; got.push({id, t, d}); } return got; },
  level() {
    let n = 1, need = 60, left = S.xp; while (left >= need) { left -= need; n++; need = 60 + (n - 1) * 30; }
    const T = [[1,'見習い','みならい','Lehrling'],[5,'旅人','たびびと','Reisende:r'],[10,'冒険者','ぼうけんしゃ','Abenteurer:in'],[16,'案内人','あんないにん','Reiseführer:in'],[23,'達人','たつじん','Könner:in'],[31,'師範','しはん','Lehrmeister:in'],[40,'名人','めいじん','Meister:in'],[55,'仙人','せんにん','Weise:r vom Berg']];
    return {n, left, need, title: T.filter(t => t[0] <= n).pop()};
  },
  // Gestufte Wiederholung
  grade(id, ok) {
    if (!id || id[0] === 'd' || id[0] === 's') { if (!ok && id) S.miss[id] = (S.miss[id] || 0) + 1; else if (id && S.miss[id]) delete S.miss[id]; return; }
    const c = S.srs[id] || {s:0, d:0, w:0}, t = dayNum();
    if (ok) { if (!c.s || c.d <= t) c.s = Math.min(8, c.s + 1); if (S.miss[id] && --S.miss[id] <= 0) delete S.miss[id]; }
    else { c.s = Math.max(1, c.s - 2); c.w++; S.miss[id] = Math.min(3, (S.miss[id] || 0) + 1); }
    c.d = t + (ok ? INTERVAL[c.s] : 0); S.srs[id] = c;
  },
  due() { const t = dayNum(); return Object.keys(S.srs).filter(k => S.srs[k].d <= t).sort((a, b) => S.srs[a].d - S.srs[b].d || S.srs[a].s - S.srs[b].s); },
  lineOpen(line) { const us = DX.units.filter(u => u.line === line); return DX.unitOpen(us[0]); },
};
DX.st = api;
DX.learned = p => Object.keys(S.srs).filter(k => k.startsWith(p) && S.srs[k].s >= 1).length;
DX.stampCount = line => Object.keys(S.stamps).filter(id => !line || DX.unit[id]?.line === line).length;
DX.unitOpen = u => S.openAll || u.i === 0 || !!S.stamps[u.id] || !!S.open[u.id] || !!S.stamps[DX.units[u.i - 1].id];
DX.furi = () => S.set.furi;
DX.showRomaji = () => S.set.romaji === 'on' || S.set.romaji === 'auto' && !S.stamps.h10;
})();
