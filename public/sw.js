// Mindo service worker: сайт відкривається як застосунок і оновлюється сам.
// Мережа в пріоритеті (завжди свіжа версія), кеш — запасний варіант, коли інтернету немає.
const C = 'mindo-v71';
const SHELL = ['/', '/index.html', '/anim.js', '/fx.js', '/games.js', '/robotrun.js', '/sound.js', '/manifest.json', '/winter-village.svg', '/serene-echoes.mp3', '/button-click.mp3', '/icon-192.png', '/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return; // API завжди напряму
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('/') : Response.error())))
  );
});















