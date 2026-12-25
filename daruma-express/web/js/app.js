// Start
(() => {
const st = DX.st; st.load(); DX.hostTheme = document.documentElement.dataset.theme;
DX.theme(); DX.render(); st.pushWidget();
if (!st.S.onboard) DX.welcome(); else { DX.notices(); const h = location.hash.slice(1); if (h === 'lesson' || h === 'review') DX.deepLink(h); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) { st.rollover(); DX.onResume(); } });
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.DarumaNative && !window.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
// Zusatzfunktionen, wenn die App als Claude-Artefakt läuft
if (window.claude?.use) (async () => {
  const use = n => claude.use(n).catch(() => null);
  use('sample').then(s => { if (s) { DX.ai = s; if (!DX.playing()) DX.render(); } });
  use('tts').then(t => t && DX.audio.setClaude(t));
  const [db, user] = await Promise.all([use('db'), use('user')]); if (!db || !user) return;
  try {
    const id = await user.id(); if (!id) return; const doc = db.doc(`data/users/${id}/app/progress`); const pull = async () => (await doc.get());
    const snap = await pull(); let busy = false, pend = null;
    const r = snap.exists ? JSON.parse(snap.data().j) : null;
    if (r && r.onboard && (r.upd > st.S.upd || !st.S.onboard)) { if (r.xp >= st.S.xp || !st.S.onboard) { st.replace(r); if (!DX.playing()) { document.querySelector('#cere').hidden = true; document.querySelector('#cere').innerHTML = ''; DX.theme(); DX.render(); DX.notices(); } } }
    const put = async j => { if (busy) { pend = j; return; } busy = true; try { await doc.set({j, upd:Date.now()}); } catch {} busy = false; if (pend) { const p = pend; pend = null; put(p); } };
    st.setRemote({put}); if (st.S.onboard && (!r || st.S.upd > r.upd)) put(JSON.stringify(st.S));
  } catch {}
})();
})();
