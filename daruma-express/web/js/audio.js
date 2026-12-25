// Sprachausgabe, Spracherkennung, Klänge. Nutzt in der Android-App die Systemdienste, sonst den Browser.
(() => {
const N = () => window.DarumaNative; let voice = null, claudeTts = null, ctx, cbs = {}, cid = 0;
const synth = window.speechSynthesis;
const pick = () => { const v = synth?.getVoices?.().filter(v => /^ja/i.test(v.lang)) || []; voice = v.find(x => /Google|Kyoko|O-ren|Nanami|Siri|Enhanced|Premium/i.test(x.name)) || v[0] || null; };
if (synth) { pick(); synth.addEventListener?.('voiceschanged', pick); setTimeout(pick, 800); }
const A = DX.audio = {
  get can() { return !!(N()?.canSpeak?.() || voice || claudeTts); },
  setClaude(t) { claudeTts = t; },
  say(jp, rate) {
    rate = rate || DX.st.S.set.rate; const t = DX.plain(jp).replace(/＿/g, '、');
    try {
      if (N()?.speak) { N().speak(t, rate); return true; }
      if (voice) { synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.voice = voice; u.rate = rate; synth.speak(u); A.keep = u; return true; }
      if (claudeTts) { claudeTts.speak(t, {language:'ja', rate: Math.min(1.5, Math.max(.7, rate))}).catch(() => {}); return true; }
    } catch {}
    return false;
  },
  stop() { try { N()?.stop?.(); synth?.cancel(); claudeTts?.stop(); } catch {} },
  get canListen() { return !A.sttOff && !!(N()?.canListen?.() || window.SpeechRecognition || window.webkitSpeechRecognition); },
  sttOff: false,
  // liefert Liste möglicher Transkripte
  listen() {
    A.stop();
    return new Promise((res, rej) => {
      if (N()?.listen) { const id = ++cid; cbs[id] = {res, rej}; N().listen(id); return; }
      const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return rej('none');
      const r = A.rec = new R(); let done = false; r.lang = 'ja-JP'; r.maxAlternatives = 5; r.interimResults = false;
      const t = setTimeout(() => { try { r.stop(); } catch {} setTimeout(() => { if (!done) { done = true; rej('none'); } }, 2500); }, 9000);
      r.onresult = e => { done = true; res([...e.results[0]].map(a => a.transcript)); };
      r.onerror = e => { done = true; clearTimeout(t); if (/not-allowed|service|audio-capture|language/.test(e.error)) A.sttOff = true; rej(e.error); };
      r.onend = () => { clearTimeout(t); if (!done) rej('no-speech'); };
      try { r.start(); } catch (e) { rej('start'); }
    });
  },
  stopListen() { try { N()?.stopListen?.(); A.rec?.stop(); } catch {} },
  sfx(name) {
    if (!DX.st.S.set.sfx) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
      const T = {ok:[[659,0,.12],[988,.09,.22]], no:[[220,0,.14],[185,.12,.22]], tap:[[520,0,.04]], stroke:[[440,0,.05]], win:[[523,0,.16],[659,.13,.16],[784,.26,.16],[1047,.39,.2],[784,.55,.12],[1047,.66,.5]], stamp:[[110,0,.12],[82,.02,.2]], coin:[[988,0,.07],[1319,.07,.25]], door:[[784,0,.3],[622,.32,.45]], streak:[[587,0,.14],[740,.12,.14],[880,.24,.14],[1175,.36,.5]]}[name] || [];
      const t0 = ctx.currentTime;
      for (const [f, at, len] of T) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = name === 'no' || name === 'stamp' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + at); g.gain.linearRampToValueAtTime(.18, t0 + at + .012); g.gain.exponentialRampToValueAtTime(.001, t0 + at + len); o.connect(g).connect(ctx.destination); o.start(t0 + at); o.stop(t0 + at + len + .02); }
    } catch {}
  },
  buzz(ms) { try { N()?.vibrate ? N().vibrate(ms) : navigator.vibrate?.(ms); } catch {} },
};
window.DXnative = {
  speech(id, ok, json) { const c = cbs[id]; delete cbs[id]; if (c) ok ? c.res(JSON.parse(json)) : c.rej(json); },
  back() { return DX.back ? DX.back() : false; },
  resume() { DX.st.rollover(); DX.onResume?.(); },
  open(what) { DX.deepLink?.(what); },
};
})();
