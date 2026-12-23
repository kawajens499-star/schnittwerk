// Spielt aus dem Speicher des Geräts. Eine neue Fassung löst die alte erst ab, wenn sie ganz geladen ist.
const V = 'schnittwerk-fc8d6a8c12';
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || /daten\.bin|app\.(bin|json)/.test(u.pathname)) return;
  const nav = e.request.mode === 'navigate', p = nav ? new URL('./index.html', registration.scope).href : u.href.split(/[?#]/)[0];
  e.respondWith((async () => {
    const c = await caches.open(V); if (await c.match('fertig')) { const r = await c.match(p); if (r) return r; }
    const alt = async () => { for (const k of await caches.keys()) if (k.startsWith('schnittwerk-') && k !== V) { const a = await caches.open(k); if (await a.match('fertig')) { const r = await a.match(p); if (r) return r; } } };
    if (!nav) return await alt() || fetch(e.request); // läuft gerade noch die alte Fassung
    try { return await fetch(e.request, { cache: 'no-cache' }); } catch (x) { const r = await alt(); if (r) return r; throw x; }
  })());
});
