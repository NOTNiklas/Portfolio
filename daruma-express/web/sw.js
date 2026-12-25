// Offline-Speicher: erst Netz, sonst Kopie. Bei neuer Fassung VERSION erhöhen.
const VERSION = 'dx-2';
const FILES = ['./','index.html','css/app.css','manifest.webmanifest','fonts/rounded-500.woff2','fonts/rounded-800.woff2','img/icon.svg','img/icon-180.png','img/icon-192.png','img/icon-512.png',
  ...['kana','u1','u2','u3','u4','u5','u6','u7','reise','pruefung','kanji','stories','extras','strokes'].map(f => `data/${f}.js`), ...['text','content','verbs','state','audio','art','draw','gen','player','screens','games','plus','app'].map(f => `js/${f}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dx-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match('index.html')))); });
