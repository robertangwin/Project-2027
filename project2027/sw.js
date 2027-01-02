// Offline cache for the application shell. Personal data lives in IndexedDB, never here.
// Bump VERSION whenever any shell file changes so phones pick up the update.
const VERSION = 'p2027-v1.3.0';
const SHELL = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './js/boot.js', './js/compat.js', './js/app.js', './js/app.legacy.js', './js/core/time.js', './js/core/defaults.js', './js/core/db.js', './js/core/store.js', './js/core/schedule.js',
  './js/core/engine.js', './js/core/xp.js', './js/core/calc.js', './js/core/coach.js', './js/core/backup.js', './js/core/actions.js', './js/core/ics.js',
  './js/ui/ctx.js', './js/ui/dom.js', './js/ui/crud.js', './js/ui/moves.js',
  './js/ui/views/today.js', './js/ui/views/health.js', './js/ui/views/work.js', './js/ui/views/life.js', './js/ui/views/progress.js', './js/ui/views/settings.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put('./index.html', copy)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  // Network first, cache as offline fallback: files always come from the same release,
  // so an update can never mix a new page with old cached scripts.
  e.respondWith(fetch(req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return r; }).catch(() => caches.match(req, { ignoreSearch: true })));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow('./#/today'))));
});
