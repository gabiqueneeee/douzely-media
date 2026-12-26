// Douzely: one small program that serves every site at its own address. The files live on Hugging Face static hosting.
const SITES = ['flatquote','hamperdesk','squadbook','secondorder','opendaykit','mendmyapp','biendit','fivedaysite','bestbits','lightershop','visitornotes','tricard','pardon','choirbird'];
const ROOT = 'douzely.com';
const STORE = 'https://raw.githubusercontent.com/gabiqueneeee/douzely-media/main';
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', svg: 'image/svg+xml', webmanifest: 'application/manifest+json', jpg: 'image/jpeg', webp: 'image/webp', png: 'image/png', mp4: 'video/mp4', mp3: 'audio/mpeg', woff2: 'font/woff2', vtt: 'text/vtt; charset=utf-8' };
const BANDS = [
 ['flatquote','FlatQuote','Price a renovation in minutes, for interior design studios','#ffb627','#1c1400'],
 ['hamperdesk','HamperDesk','Company gift orders, for food and wine shops','#123a2b','#f3efe0'],
 ['squadbook','SquadBook','Sign-ups, payments and attendance, for sports academies','#0b41c4','#ffffff'],
 ['secondorder','SecondOrder','Emails that bring shoppers back to an online shop','#e4dbf7','#16184d'],
 ['opendaykit','OpenDayKit','School visits booked in the parents’ own language','#d63f2a','#ffffff'],
 ['mendmyapp','MendMyApp','Check who can read the data in your AI-built app','#e1e6ea','#13202b'],
 ['biendit','BienDit','Product pages in real French','#2b2170','#ffffff'],
 ['fivedaysite','FiveDaySite','A company website in five working days','#c5c7c4','#1b1d1b'],
 ['bestbits','BestBits','Short clips from an interview podcast','#ffd60a','#171400'],
 ['lightershop','LighterShop','A clean-up for Shopify stores','#dceef9','#12304c'],
 ['visitornotes','VisitorNotes','Notes that show mainland visitors the way to your door','#1f7a5a','#ffffff'],
 ['tricard','TriCard','Name cards in English and Chinese','#4d647a','#ffffff']];
const HOME = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Douzely: twelve businesses, one job each</title><meta name="description" content="Twelve businesses for shops, studios, clubs and schools. Each one solves a single problem. Find yours, see the price, get started."><meta name="theme-color" content="#111417"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 rx=%276%27 fill=%27%23111417%27/%3E%3Cpath d=%27M10 7h6a9 9 0 0 1 0 18h-6z%27 fill=%27%23ffb627%27/%3E%3C/svg%3E"><style>'
+'*{box-sizing:border-box;margin:0}body{background:#111417;color:#fff;font:500 18px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;min-height:100vh;display:flex;flex-direction:column}'
+'header{padding:clamp(28px,5vw,64px) clamp(20px,5vw,72px) clamp(24px,3.4vw,44px)}.w{font-weight:800;font-size:22px;letter-spacing:-.02em}h1{font-weight:800;font-size:clamp(38px,6.4vw,84px);line-height:1;letter-spacing:-.04em;margin:.42em 0 .3em;max-width:14ch}header p{max-width:52ch;color:#c9d0d6}'
+'nav{flex:1;display:flex;flex-direction:column}a{flex:1 0 auto;min-height:64px;display:grid;grid-template-columns:minmax(150px,24%) 1fr auto;gap:6px 24px;align-items:center;padding:14px clamp(20px,5vw,72px);text-decoration:none;transition:padding .18s}a b{font-size:clamp(21px,2.2vw,30px);letter-spacing:-.025em}a i{font-style:normal;font-size:22px}a:hover,a:focus-visible{padding-left:calc(clamp(20px,5vw,72px) + 16px)}a:focus-visible{outline:4px solid #fff;outline-offset:-6px}'
+'footer{padding:22px clamp(20px,5vw,72px);color:#9aa4ad;font-size:15px}@media(max-width:640px){a{grid-template-columns:1fr auto;min-height:78px}a span{grid-column:1;grid-row:2;font-size:16px}a i{grid-row:1/3;grid-column:2}}@media(prefers-reduced-motion:reduce){a{transition:none}}'
+'</style></head><body><header><div class="w">Douzely</div><h1>Twelve businesses. One job each.</h1><p>Each one solves a single problem for shops, studios, clubs and schools. Pick yours: its page shows what it does, what it costs and how to start.</p></header><nav aria-label="The twelve businesses">'
+BANDS.map(b=>'<a href="https://'+b[0]+'.'+ROOT+'/" style="background:'+b[3]+';color:'+b[4]+'"><b>'+b[1]+'</b><span>'+b[2]+'</span><i aria-hidden="true">→</i></a>').join('')
+'</nav><footer>No tracking, no cookies on this page.</footer></body></html>';
const page = (t, s, extra = {}) => new Response(t, { status: s, headers: { 'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', ...extra } });
const note = (h, p, s, link) => page('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + h + '</title><body style="font:500 18px/1.5 system-ui,sans-serif;margin:18vh auto;max-width:34rem;padding:0 24px;color:#111417"><h1 style="letter-spacing:-.03em">' + h + '</h1><p>' + p + '</p><p><a href="' + link + '" style="color:#111417">' + link.replace('https://', '') + '</a></p></body></html>', s);
export default {
  async fetch(request) {
    const u = new URL(request.url);
    if (u.protocol === 'http:') { u.protocol = 'https:'; return Response.redirect(u.href, 301); }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    if (u.hostname === 'www.' + ROOT) return Response.redirect('https://' + ROOT + '/', 301);
    if (u.pathname.startsWith('/m/') || (u.hostname === ROOT && (u.pathname === '/' || u.pathname === '/index.html'))) {   // pictures, films and the front page live in one public repository
      const first = !u.pathname.startsWith('/m/'), type = first ? 'text/html; charset=utf-8' : TYPES[u.pathname.split('.').pop()], h = new Headers(), range = request.headers.get('range');
      if (range && !first) h.set('range', range);
      let f = null;
      if (type && !u.pathname.includes('..')) try { f = await fetch(STORE + (first ? '/home.html' : u.pathname), { method: request.method, headers: h, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': first ? 60 : 86400, '404': 10, '500-599': 0 } } }); } catch (e) { f = null; }
      if (f && f.ok) {
        const out = new Headers({ 'content-type': type, 'cache-control': first ? 'public, max-age=60' : 'public, max-age=86400', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin' });
        for (const k of first ? [] : ['content-range', 'accept-ranges', 'content-length', 'etag']) { const v = f.headers.get(k); if (v) out.set(k, v); }
        return new Response(f.body, { status: f.status, headers: out });
      }
      if (first) return page(HOME, 200, { 'cache-control': 'no-cache' });
      return note('This picture does not exist.', 'All our businesses are listed here:', 404, 'https://' + ROOT);
    }
    if (u.hostname === ROOT) return note('This page does not exist.', 'All our businesses are listed here:', 404, 'https://' + ROOT);
    const slug = u.hostname.slice(0, -(ROOT.length + 1));
    if (!SITES.includes(slug)) return note('This page does not exist.', 'All our businesses are listed here:', 404, 'https://' + ROOT);
    const from = 'gabiquene-' + slug + '.static.hf.space', path = u.pathname === '/' ? '/index.html' : u.pathname, ask = new Headers();
    const kind = TYPES[path.split('.').pop()];
    if (kind && !path.includes('..')) {   // first the public repository, then the older hosting
      let g = null;
      const part = path.endsWith('.mp3') && request.headers.get('range');
      try { g = await fetch(STORE + '/sites/' + slug + path, { method: request.method, headers: part ? { range: part } : {}, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 300, '404': 20, '500-599': 0 } } }); } catch (e) { g = null; }
      if (g && (g.status === 200 || (part && g.status === 206))) return new Response(g.body, { status: g.status, headers: { ...(g.status === 206 ? { 'content-range': g.headers.get('content-range') } : {}), ...(path.endsWith('.mp3') ? { 'accept-ranges': 'bytes' } : {}), 'content-type': kind, 'cache-control': path.endsWith('/sw.js') ? 'no-cache' : 'public, max-age=300', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', ...(slug === 'pardon' || slug === 'choirbird' ? { 'permissions-policy': 'microphone=(self)' } : {}) } });
    }
    for (const h of ['accept', 'range', 'if-none-match', 'if-modified-since']) { const v = request.headers.get(h); if (v) ask.set(h, v); }
    let r;
    try { r = await fetch('https://' + from + path + u.search, { method: request.method, headers: ask, redirect: 'manual', cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 300, '404': 20, '500-599': 0 } } }); } catch (e) { r = null; }
    if (!r || r.status >= 500) return note('Back in a minute.', 'This site is taking a short break. Please try again:', 503, 'https://' + u.hostname);
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { const l = new URL(r.headers.get('location'), 'https://' + from + path); if (l.hostname === from) l.hostname = u.hostname; return Response.redirect(l.href, r.status === 301 ? 301 : 302); }
    if (r.status === 404) return note('This page does not exist.', 'Start from the first page:', 404, 'https://' + u.hostname);
    const out = new Headers();
    for (const h of ['content-type', 'etag', 'last-modified', 'content-range', 'accept-ranges']) { const v = r.headers.get(h); if (v) out.set(h, v); }
    out.set('cache-control', path.endsWith('/sw.js') ? 'no-cache' : 'public, max-age=300'); out.set('x-content-type-options', 'nosniff'); out.set('referrer-policy', 'strict-origin-when-cross-origin');
    if (slug === 'pardon') out.set('permissions-policy', 'microphone=(self)');
    return new Response(r.body, { status: r.status, headers: out });
  }
};