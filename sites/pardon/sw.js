/* sw.js : once opened, the app works without a network. Keeps the app's own files, nothing else, and asks nobody else for anything.
   With a network, the newest files win; without one, if it is too slow or if the host answers with an error, the kept ones are used. */
const KEEP = 'pardon-4';
const FILES = ['index.html', 'fonts.css', 'style.css', 'worklet.js', 'find.js', 'store.js', 'play.js', 'ear.js', 'trace.js', 'pane.js', 'words.js', 'sample.js', 'line.js', 'screens.js', 'app.js'];
const ALSO = ['./', 'worklet.js', 'icon.svg', 'icon-180.png', 'icon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(KEEP);
  await c.addAll([...new Set([...FILES, ...ALSO])].map(f => new Request(f, { cache: 'reload' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('pardon-') && k !== KEEP) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || q.headers.has('range')) return;
  if (u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(KEEP), kept = async () => (await c.match(q, { ignoreSearch: true })) || (q.mode === 'navigate' ? c.match('index.html') : undefined);
    const net = fetch(q).then(r => { if (r.ok && r.status === 200) c.put(u.origin + u.pathname, r.clone()); return r; });
    net.catch(() => {});
    const slow = new Promise(r => setTimeout(r, 2500));
    const first = await Promise.race([net.catch(() => null), slow.then(() => null)]);
    return (first && first.ok ? first : await kept()) || first || net;
  })());
});
