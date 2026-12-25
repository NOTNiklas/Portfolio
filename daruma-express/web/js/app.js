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
  let id; try { id = await user.id(); } catch {} if (!id) return;
  const doc = db.doc(`data/users/${id}/app/progress`); let busy = false, pend = null;
  const put = async j => { if (busy) { pend = j; return; } busy = true; try { await doc.set({j, upd:Date.now()}); } catch {} busy = false; if (pend) { const p = pend; pend = null; put(p); } };
  // Der weitere Fortschritt gewinnt, bei Gleichstand der neuere. Ein Stand aus dem Zwischenspeicher überschreibt nie etwas.
  const sync = async () => {
    let snap; try { snap = await doc.get(); } catch { return; } const fresh = !snap.metadata?.fromCache; let r = null; try { r = snap.exists ? JSON.parse(snap.data().j) : null; } catch {}
    const S = st.S, ahead = r?.onboard && (!S.onboard || r.xp > S.xp || r.xp === S.xp && r.upd > S.upd);
    if (ahead) { if (DX.playing()) return; st.replace(r); const c = document.querySelector('#cere'); if (c.classList.contains('welcome')) { c.hidden = true; c.innerHTML = ''; } DX.theme(); DX.onResume(); }
    if (fresh) { st.setRemote({put}); if (S.onboard && !ahead && (!r || S.xp !== r.xp || S.upd !== r.upd)) put(JSON.stringify(S)); }
  };
  await sync(); document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
})();
})();
