/* sw.js: lets the page open with no signal. It always asks the network first, so a new version is seen at once;
   the copy on the phone is used only when the network does not answer. It keeps files of this site, never what people type. */
const BOX = 'squadbook-1', FILES = ['app.html', 'chalk.js', 'css-29c103.css', 'css-44556b.css', 'index.html', 'js-0a8c54.js', 'js-3a6698.js', 'js-7bfe18.js', 'js-8579dd.js', 'ring.js', 'tour.html'];
const net = self['fetch'].bind(self);
/* A page that was reached through a redirect cannot be shown again as it is, so it is copied without that mark. */
const plain = async r => r.redirected ? new Response(await r.blob(), { status: r.status, headers: r.headers }) : r;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(BOX).then(c => Promise.all(FILES.map(f => net(f, { cache: 'reload' }).then(async r => { if (r.ok) await c.put(f, await plain(r)); }).catch(() => {}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== BOX).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const kept = async () => { const c = await caches.open(BOX), o = { ignoreSearch: true }; return await c.match(e.request, o) || await c.match(u.pathname.replace(/\/$/, '/index') + '.html', o) || Response.error(); };
  e.respondWith((async () => {
    const answer = net(e.request).then(async r => { if (r.ok && r.type === 'basic') { const c = await caches.open(BOX); c.put(u.pathname, await plain(r.clone())); } return r; });
    const slow = new Promise(ok => setTimeout(ok, 4000));
    try { const r = await Promise.race([answer, slow]); if (r) return r; const k = await kept(); return k.type === 'error' ? answer : k; } catch (x) { return kept(); }
  })());
});
