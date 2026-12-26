// Once opened, Choirbird works without a network. It keeps its own files and asks nobody else for anything.
const KEEP = 'choirbird-my43xvfs';
const FILES = ['./', 'app-my43xvfs.js', 'app-my43xvfs.css', 'site-my43xvfs.css', 'choir.worker-my43xvfs.js', 'ear.worklet-my43xvfs.js', 'fonts/caprasimo.woff2', 'fonts/hanken.woff2', 'voice/sample-2.mp3', 'voice/bank-1.mp3', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(KEEP).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('choirbird-') && k !== KEEP) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || q.headers.has('range') || u.origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(KEEP); const kept = () => c.match(q, { ignoreSearch: true }).then((r) => r || (q.mode === 'navigate' ? c.match('./') : undefined));
    const net = fetch(q).then((r) => { if (r.status === 200) c.put(u.origin + u.pathname, r.clone()); return r; }); net.catch(() => {});
    const first = await Promise.race([net.catch(() => null), new Promise((r) => setTimeout(r, 2500, null))]); return (first && first.ok ? first : await kept()) || first || net; })());
});
