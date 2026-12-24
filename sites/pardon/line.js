/* line.js : everything drawn. Lays the voice on the glass, writes it, mists it over, wipes it clear.
   Knows shapes and seconds; knows nothing of storage, sound or screens. */
(function(root) {
  'use strict';
  const $ = s => document.querySelector(s), mq = q => root.matchMedia(q), calm = mq('(prefers-reduced-motion: reduce)');
  const pane = new Pane($('#cv')), old = $('#old');
  let run = 0, raf = 0;
  const W = () => root.innerWidth, H = () => root.innerHeight;
  const wide = () => W() >= 900 && H() > 560, mid = () => W() >= 600 && H() > 560, flat = () => H() <= 560 && W() > H();

  /* ---- the pane itself ---- */
  /* The old glass fades while the new one is painted under it. */
  function turn(ms) {
    run++; root.cancelAnimationFrame(raf);
    if (!pane.cv.width || !pane.w || calm.matches) return;
    if (old.width !== pane.cv.width || old.height !== pane.cv.height) { old.width = pane.cv.width; old.height = pane.cv.height }
    old.style.cssText = `width:${pane.cv.style.width};height:${pane.cv.style.height};transition:none;opacity:1`;
    const g = old.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(pane.cv, 0, 0);
    root.requestAnimationFrame(() => root.requestAnimationFrame(() => { old.style.transition = ms ? `opacity ${ms}ms ease` : ''; old.style.opacity = 0 }))  
}
  function fresh(dark, night) {
    pane.dark = !!dark; const n = !!(dark || night);
    if (pane.w !== W() || pane.h !== H() || pane.night !== n || pane.was !== pane.dark) { pane.size(W(), H(), n); pane.was = pane.dark }
    else { pane.clearInk(); pane.free() }  
}
  const forget = () => { pane.w = 0 };                             /* turned or resized: build the glass again */
  function loop(f, every = 0) {    
const me = run, t0 = root.performance.now(); let last = -1e9; root.cancelAnimationFrame(raf);
    const go = t => { if (me !== run) return; if (t - last < every) { raf = root.requestAnimationFrame(go); return } last = t; if (f(Math.max(0, t - t0), t) !== false) raf = root.requestAnimationFrame(go) }; raf = root.requestAnimationFrame(go)  
}
  const idle = () => root.cancelAnimationFrame(raf);
  /* Waiting mist breathes, eleven times a second at most, and holds still after forty seconds: a phone left on the table must be able to rest. */
  const breathe = list => { if (!calm.matches && list.length) loop((e, n) => { for (const p of list) if (p.level > .8) pane.paint(p.box, n); return e < 40000 }, 90) };

  /* ---- room ---- */
  function gap(extra = 0) { const r = $('#gap').getBoundingClientRect(), f = flat(); return { x: r.left, y: r.top + (f ? 6 : 18), w: r.width, h: Math.max(60, r.height - (f ? 18 : wide() ? 58 : 38) - extra) } }
  function buttons() { document.querySelectorAll('.main').forEach((b, i) => { const r = b.getBoundingClientRect(); if (r.width && !b.hidden) pane.wipe(r.left, r.top, r.width, r.height, 3 + i * 4, (b.textContent.length * 37 % 100) / 100) }) }
  const cut = (row, a, b) => ({    
env: row.env.subarray ? row.env.subarray(Math.round(a * 50), Math.round(b * 50)) : row.env.slice(Math.round(a * 50), Math.round(b * 50)),
    sil: (row.pauses || row.sil || []).filter(p => p[1] > a && p[0] < b).map(p => [Math.max(0, p[0] - a), Math.min(b, p[1]) - a]), off: a  
});
  const all = row => ({ env: row.env, sil: row.pauses || row.sil || [], off: 0 });

  /* ---- the page of a voice ---- */
  function lay(v, box, max, min = .4, keep = 9) { const pg = Trace.page(v.env, v.sil, box, max, min, keep); pg.off = v.off || 0; pg.box = box; pg.slide = 0; pg.over = Math.max(0, pg.height - box.h); return pg }
  const hands = { sample: () => wide() ? 3.4 : mid() ? 2.9 : 2.35, talk: () => wide() ? 2.5 : mid() ? 2 : 1.7, near: () => wide() ? 6 : mid() ? 5 : 4.1 };
  const rects = (pg, a, b) => Trace.where(pg, a - pg.off, b - pg.off);
  const moved = (pts, dy) => dy ? pts.map(p => [p[0], p[1] - dy, p[2], p[3]]) : pts;
  /* Writes the rows that are in sight. When the talk is longer than the glass, its first and last rows melt into the mist. */
  function write(pg, drops = true) {
    if (!pg.over) { pane.write(pg, drops); return }
    const a = pg.box.y + pg.slide - pg.pitch, b = pg.box.y + pg.slide + pg.box.h + pg.pitch, see = pg.strokes.filter(k => { const y = pg.top + pg.pitch * k.row; return y + pg.pitch > a && y < b });
    pane.write({ ...pg, strokes: see.map(k => ({ ...k, pts: moved(k.pts, pg.slide) })) }, false);
    const f = Math.min(30, pg.box.h * .2), up = pg.slide > 2, down = pg.slide < pg.over - 2, x = pg.box.x - 40, w = pg.box.w + 80;
    for (const n of ['halo', 'rim', 'ink']) {      
const g = pane[n].getContext('2d'); g.save(); g.globalCompositeOperation = 'destination-out';
      const melt = (y0, y1, s, e) => { const z = g.createLinearGradient(0, y0, 0, y1); z.addColorStop(0, `rgba(0,0,0,${s})`); z.addColorStop(1, `rgba(0,0,0,${e})`); g.fillStyle = z; g.fillRect(x, Math.min(y0, y1), w, Math.abs(y1 - y0)) };
      const t = pg.box.y, q = pg.box.y + pg.box.h; g.fillStyle = '#000'; g.fillRect(x, t - 60, w, 50); g.fillRect(x, q + 10, w, 60);
      melt(t - 10, up ? t + f : t - 6, 1, 0); melt(q + 10, down ? q - f : q + 6, 1, 0); g.restore()    
}  
}
  /* Points of a page near a second, for the finger, the lamp and the mist that opens. */
  function near(pg, sec, back = 0) { const t = sec - pg.off, o = []; for (const k of pg.strokes) { if (k.b < t - back - .02 || k.a > t) continue; for (let i = 0; i < k.pts.length; i += 5) { const q = k.pts[i], age = t - q[2]; if (age >= 0 && age <= back) o.push({ x: q[0], y: q[1] - pg.slide, age }) } } return o }
  function spot(pg, sec) { const t = sec - pg.off; let best = null; for (const k of pg.strokes) { if (k.a > t + .01) break; for (let i = 0; i < k.pts.length; i += 2) { if (k.pts[i][2] > t) break; best = k.pts[i] } } return best && { x: best[0], y: best[1] - pg.slide } }

  /* The street lamp shines through the word being heard. */
  let lit = null; const small = document.createElement('canvas');
  function lamp(pg, sec, now) {
    const p = sec === null ? null : spot(pg, sec), r = Math.max(26, 24 * pg.s), d = pane.d;
    if (lit) { pane.paint(lit, now); lit = null } if (!p) return;
    const b = lit = { x: p.x - r - 2, y: p.y - r - 2, w: r * 2 + 4, h: r * 2 + 4 }; pane.paint(b, now);
    const w = Math.ceil(b.w * d), X = Math.floor(b.x * d), Y = Math.floor(b.y * d); small.width = small.height = w; const g = small.getContext('2d');
    g.drawImage(pane.ink, -X, -Y); g.globalCompositeOperation = 'source-in'; const z = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); z.addColorStop(0, 'rgba(222,118,34,1)'); z.addColorStop(.45, 'rgba(208,100,30,.8)'); z.addColorStop(1, 'rgba(190,84,30,0)'); g.fillStyle = z; g.fillRect(0, 0, w, w);
    pane.g.setTransform(1, 0, 0, 1, 0, 0); pane.g.drawImage(small, X, Y)  
}
  /* The mist opens around the word being heard and closes 1.3 s later. */
  function open(pg, p, sec, now) { p.trail = sec === null ? [] : near(pg, sec, 1.3).map(q => ({ x: q.x, y: q.y, r: Math.max(24, 34 * Math.min(1.5, pg.s / 2.4)), a: .5 * (1 - q.age / 1.3) })); pane.paint(p.box, now) }

  /* The finger goes along the line and the mist gives way, row after row. */
  function clearing(p, to, ms = 2600, then) {
    const from = p.level || 1, full = to < .1;
    if (calm.matches) { p.level = to; pane.paint(); then && then(); return }
    const R = p.rects, tot = R.reduce((a, r) => a + r.w, 0) || 1, step = Math.max(7, tot / 90);
    loop((e, n) => {      
const k = Math.min(1, e / ms), d = tot * 1.02 * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2), late = k < .75 ? 0 : (k - .75) * 4; p.trail = []; let left = d;
      for (const r of R) { for (let x = 0; x <= Math.min(left, r.w); x += step)p.trail.push({ x: r.x + x, y: r.y + r.h * (.5 + .22 * Math.sin(x / 11)), r: r.h * .6 + (p.pad || 14) * 1.9, a: (full ? .5 : .3 * (1 - late)) }); left -= r.w; if (left <= 0) break }
      p.level = from + (to - from) * late; pane.paint(p.box, n);
      if (k === 1) { p.trail = []; p.level = to; pane.paint(p.box, n); then && then(); return false }    
})  
}
  /* The mist comes back. */
  function mistOver(p, to = 1, ms = 900, then) { if (calm.matches) { p.level = to; pane.paint(); then && then(); return } const a = p.level; loop((e, n) => { p.level = Math.min(1, a + (to - a) * Math.min(1, e / ms)); pane.paint(p.box, n); if (e >= ms) { then && then(); return false } }) }

  /* The mist stops above the buttons: words there must stay readable. */
  function mist(r, level, pad, seed) {
    const p = pane.patch(r, level, pad, seed), f = document.querySelector('.foot'); if (!f) return p;
    const y = flat() ? 1e4 : f.getBoundingClientRect().top, b = p.box; if (b.y + b.h < y - 56) return p;
    const g = p.fog.getContext('2d'), d = pane.d; g.setTransform(d, 0, 0, d, 0, -b.y * d); g.globalCompositeOperation = 'destination-out';
    const z = g.createLinearGradient(0, y - 58, 0, y); z.addColorStop(0, 'rgba(0,0,0,0)'); z.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = z; g.fillRect(0, y - 58, b.w, b.h + 90); return p  
}

  /* The phrase very near, under its mist. */
  function close(v, { empty, level = .93, box = gap() } = {}) {
    const s = hands.near(), pg = empty ? null : lay(v, { ...box, x: box.x + 10, w: box.w - 20, v: .5 }, s, .5, wide() ? 9 : 3); if (pg) write(pg, false);
    const r = empty ? [{ x: box.x + 14, y: box.y + box.h * .2, w: box.w - 28, h: box.h * .6 }] : Trace.where(pg, 0, 1e4);
    return { pg, p: r.length ? mist(r, empty ? .8 : level, flat() ? 22 : wide() ? 46 : 30) : null }  
}

  /* ---- writing while somebody talks ---- */
  /* A loop is written as soon as its slice of voice is over, so the pen follows the mouth by half a second, like a hand. */
  class Pen {
    constructor(box, s, { rub, ground } = {}) {
      this.kept = []; this.opt = { rub, ground }; this.set(box, s)    
}
    set(box, s) {      
this.box = box; this.s = s; this.pitch = 44 * s; this.w = 3.6 * Math.pow(s, .84); this.beat = s > 2.2 ? .4 : .68; this.W = 14.5 * (this.beat < .6 ? Math.pow(this.beat / .68, .72) : 1);
      this.cap = Math.max(1, Math.floor(box.h / this.pitch + .12)); this.lines = []; this.row = 0; this.x = box.x; this.slice = []; this.zero = 0; this.open = null; this.rest = 0; this.queue = []; this.shift = 0; this.top = box.y + (box.h - this.cap * this.pitch) * .4    
}
    /* new size of glass: write the last two minutes again at once */
    again(box, s) { const k = this.kept; this.set(box, s); this.fast = true; for (const [v, t] of k) this.take(v, t); this.fast = false; this.rewrite() }
    level(v, t) { this.kept.push([v, t]); if (this.kept.length > 7000) this.kept.splice(0, 1000); this.take(v, t) }
    take(v, t) {
      if (!this.open) {
        if (v <= 0) { this.rest += .02; if (this.last && !this.last.tail && this.rest >= .7) this.tail(); return }
        if (this.lines.length) this.x += this.s * (6 + 13 * Math.min(2.2, this.rest + .3));
        if (this.x + this.W * this.s * 1.5 > this.box.x + this.box.w) this.newRow();
        this.begin(t); this.slice = []; this.zero = 0      
}
      this.slice.push(v); this.zero = v > 0 ? 0 : this.zero + 1;
      if (this.zero === 15) { this.slice.length = Math.max(0, this.slice.length - 15); if (this.slice.length > 5) this.loop(t - .3); this.finish(); this.rest = 0 }
      else if (this.slice.length >= this.beat * 50) this.loop(t)    
}
    begin(t) { const k = { beats: [], x: this.x, row: this.row, pts: [], to: 0, a: t }; this.open = k; this.lines.push(k); if (this.lines.length > 400) this.lines.splice(0, 100) }
    loop(t) {
      const E = this.slice; let h = 0, c = 0, low = 0, r = 0; for (let i = 0; i < E.length; i++) { const v = E[i]; if (v > h) h = v; if (i && v >= E[i - 1] && v > (E[i + 1] || 0) && v > .12) c++; if (v < .1 && i > 3 && i < E.length - 3) { r++; if (r > low) low = r } else r = 0 }
      const len = E.length / 50; this.slice = []; if (h <= 0) return;
      if (this.x + this.W * this.s + 5 * this.s > this.box.x + this.box.w) { this.finish(); this.newRow(); this.begin(t - len) }
      this.open.beats.push({ a: t - len, b: t, h, c: Math.max(1, c), d: low >= 5 }); this.x += this.W * this.s * (.5 + .5 * Math.min(1, len / this.beat)); this.push(this.open)    
}
    finish() { const k = this.open; this.open = null; if (!k) return; if (k.beats.length) { k.end = true; this.last = k; this.x += 5 * this.s; this.push(k) } else this.lines.splice(this.lines.indexOf(k), 1) }
    /* a long breath leaves a tail */
    tail() { this.last.tail = true; this.x += 8 * this.s; this.push(this.last) }
    shape(k) {      
const s = this.s, P = Trace.script({ w: this.W, len: this.beat, rest: 0, beats: k.beats, a: k.a, b: k.beats[k.beats.length - 1].b }, k.x, this.y(k.row), s);
      if (!k.end) P.length -= 5; if (k.tail) { const e = P[P.length - 1]; for (let j = 1; j <= 12; j++) { const p = j / 12; P.push([e[0] + 8 * s * p, e[1] + Math.sin(p * 2.6) * 1.8 * s, k.a, .42 - .42 * p]) } } k.pts = P    
}
    push(k) { if (this.fast) return; this.shape(k); if (!this.queue.includes(k)) this.queue.push(k) }
    y(row) { return this.top + this.pitch * (row - this.shift + .78) }
    newRow() { this.row++; this.x = this.box.x; if (this.row - this.shift >= this.cap) { this.shift++; this.slid = true } }
    /* The glass is full: everything moves up one row. */
    rewrite() {      
this.slid = false; this.queue = []; pane.clearInk(); this.lines = this.lines.filter(k => k.row >= this.shift);
      for (const k of this.lines) if (k.beats.length) { this.shape(k); pane.line(k.pts, this.w); k.to = k.pts.length }
      if (this.opt.ground) this.opt.ground(); pane.paint()    
}
    /* one frame: the pen catches up with the voice */
    frame(now) {
      if (this.slid) { turnSoft(); this.rewrite(); return }
      let n = 0; for (const k of this.queue) n += k.pts.length - k.to; if (!n) return;
      let go = calm.matches ? n : Math.max(2, Math.ceil(n / 14));
      while (go > 0 && this.queue.length) {        
const k = this.queue[0], a = k.to, b = Math.min(k.pts.length, a + go); go -= b - a;
        if (b > a) { pane.line(k.pts, this.w, Math.max(0, a - 2), b); k.to = b; this.dirty(k.pts, Math.max(0, a - 2), b, now) }
        if (k.to >= k.pts.length) this.queue.shift()      
}    
}
    dirty(pts, a, b, now) {      
let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const R = 30 * this.s / 2, p = this.opt.rub;
      for (let i = a; i < b; i++) { const q = pts[i]; x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); if (p && i % 6 === 0) pane.rub(p, q[0], q[1], Math.max(24, R), .34) }
      const e = (p ? Math.max(24, R) : 0) + this.w + 8; pane.paint({ x: x0 - e, y: y0 - e, w: x1 - x0 + 2 * e, h: y1 - y0 + 2 * e }, now)    
}
  }
  /* A short fade that does not stop the pen. */
  function turnSoft() { const r = run, f = raf; turn(320); run = r; raf = f }
  /* The hand with which `sec` seconds of talk just fill the glass. */
  const handFor = (sec, box, max) => { const v = Trace.invented(sec, 11); return Trace.page(v.env, v.sil, box, max, .55).s };

  /* ---- one row for one talk: the list ---- */
  /* Whole talk in thirty loops. Heights keep the true rise and fall, squeezed in time. */
  function row(cv, take, w, h, night) {
    const d = Math.min(2, root.devicePixelRatio || 1); cv.width = w * d; cv.height = h * d; cv.style.height = h + 'px'; const g = cv.getContext('2d'); g.scale(d, d); g.lineCap = g.lineJoin = 'round';
    if (!take || !take.env || take.env.length < 50) return;
    const s = .86, loops = Math.max(6, Math.floor((w - 16) / (14.5 * s) * .84)), sec = Math.min(take.seconds, loops * .68), k = take.seconds / sec, n = Math.ceil(sec * 50), env = new Float32Array(n);
    for (let i = 0; i < n; i++) { let a = 0, c = 0; for (let j = Math.floor(i * k); j < (i + 1) * k && j < take.env.length; j++) { a += take.env[j]; c++ } env[i] = c ? a / c : 0 }
    let m = .01; for (const v of env) if (v > m) m = v; for (let i = 0; i < n; i++)env[i] = Math.min(1, env[i] / m);
    const sil = [...take.pauses].sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, Math.min(6, Math.round(sec / 3))).sort((a, b) => a[0] - b[0]).map(p => { const c = (p[0] + p[1]) / 2 / k, l = Math.max(.1, (p[1] - p[0]) / k) / 2; return [Math.max(0, c - l), Math.min(sec, c + l)] });
    let pg, z = s; for (; z > .4; z *= .94) { pg = Trace.page(env, sil, { x: 6, y: 0, w: w - 12, h: 44 * z + 1 }, z, z); if (pg.rows <= 1) break }
    const y = (h - pg.pitch) / 2 - pg.top, G = g.createLinearGradient(0, 0, w, h); G.addColorStop(0, night ? '#03171f' : '#06303c'); G.addColorStop(.6, night ? '#05222c' : '#0a4252'); G.addColorStop(1, night ? '#1b2a2c' : '#2c4a4e');
    const pen = (dx, dy, st, add) => { g.strokeStyle = st; for (const q of pg.strokes) { if (q.row) continue; for (let i = 1; i < q.pts.length; i++) { const a = q.pts[i - 1], b = q.pts[i]; g.lineWidth = pg.width * (.74 + .42 * (b[3] ?? .6)) + add; g.beginPath(); g.moveTo(a[0] + dx, a[1] + dy + y); g.lineTo(b[0] + dx, b[1] + dy + y); g.stroke() } } };
    pen(.5, .9, 'rgba(255,255,255,.5)', .5); pen(0, 0, G, 0);
    for (const o of take.moments || []) {      
if (!o.level) continue; const R = Trace.where(pg, o.from / k - .15, o.to / k + .15)[0]; if (!R) continue; const cx = R.x + R.w / 2, cy = h / 2, rx = Math.max(34, R.w / 2 + 20), ry = h * .44;
      g.save(); g.translate(cx, cy); g.scale(rx / ry, 1); for (let i = 0; i < 2; i++) { const z = g.createRadialGradient(0, 0, 0, 0, 0, ry); z.addColorStop(0, `rgba(${night ? '206,222,219' : '244,247,243'},${.82 * o.level})`); z.addColorStop(.55, `rgba(${night ? '206,222,219' : '244,247,243'},${.5 * o.level})`); z.addColorStop(1, 'rgba(244,247,243,0)'); g.fillStyle = z; g.fillRect(-ry, -ry, ry * 2, ry * 2) } g.restore()    
}  
}

  /* ---- the listener's dark glass ---- */
  function word(x) { const s = Math.min(W() * (wide() ? .17 : .21), H() * .3); x.font = `700 ${s}px 'National Park',system-ui,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(0,0,0,.93)'; x.fillText(root.W.t('app'), W() / 2, H() * .47) }
  let busy = false;
  const dark = () => { busy = false; pane.night2(root.performance.now(), word) };
  /* Somebody touched the glass: it breathes under the thumb. Many touches, many breaths. */
  function breath(x, y) {
    if (pane.breaths.length > 5) pane.breaths.shift();
    pane.breath(x ?? W() / 2, y ?? H() * .62, root.performance.now(), wide() ? 260 : 185);
    if (calm.matches) { const t = root.performance.now() + 620; pane.night2(t, word); clearTimeout(breath.t); breath.t = setTimeout(() => { pane.breaths = []; if (pane.dark) pane.night2(root.performance.now(), word) }, 1200); return }
    if (!busy) { busy = true; let rest = 0; loop((e, n) => { if (n < rest) return; const a = root.performance.now(); pane.night2(n, word); rest = n + 2.5 * (root.performance.now() - a);   /* a slow phone draws less often: the finger and the sound come first */
      if (!pane.breaths.length) { busy = false; return false } }, 24) }  
}

  /* ---- the question mark, drawn by a finger ---- */
  const ASK = [[-.4, -.5], [-.37, -.74], [-.16, -.94], [.12, -.97], [.36, -.82], [.43, -.55], [.31, -.31], [.1, -.13], [.0, .07], [-.01, .3]];
  function ask(x, y, h) {
    const P = [], q = i => ASK[Math.max(0, Math.min(ASK.length - 1, i))], k = h / 1.75, w = h * .085;
    for (let i = 0; i < ASK.length - 1; i++)for (let j = 0; j < 14; j++) { const t = j / 14, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2), f = n => .5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t); P.push([x + f(0) * k, y + (f(1) + .2) * k, 0, .62 + .2 * Math.sin((i + t) * .9)]) }
    const D = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.6; D.push([x + (-.01 + .035 * Math.cos(a)) * k, y + (.63 + .2 + .035 * Math.sin(a)) * k, 0, .7]) }
    return { P, D, w, x: x - .01 * k, y: y + .86 * k, k }  
}
  function question() {    
const b = gap(), h = Math.min(b.h * .92, wide() ? 340 : mid() ? 300 : 230), q = ask(flat() ? b.x + b.w / 2 : b.x + Math.min(b.w * .5, h * .9), b.y + b.h / 2, h);
    const put = () => { pane.line(q.D, q.w * 1.02); pane.drop(q.x, q.y + q.w * .32, h * .1, q.w * .5) };
    if (calm.matches || root.Line.asked) { pane.line(q.P, q.w); put(); pane.paint(); return } root.Line.asked = true;
    let i = 0; const e = q.w + 14, bx = { x: q.x - q.k * .6 - e, y: q.y - q.k * 2 - e, w: q.k * 1.3 + 2 * e, h: q.k * 2.2 + 2 * e + h * .14 };
    loop((t, n) => {      
if (t < 260) return; const j = Math.min(q.P.length, Math.round(q.P.length * Math.min(1, 1 - Math.pow(1 - (t - 260) / 900, 2)))); if (t < 1160 && j > i + 1) { pane.line(q.P, q.w, Math.max(0, i - 1), j); i = j }
      if (t >= 1160 && i < q.P.length) { pane.line(q.P, q.w, Math.max(0, i - 1), q.P.length); i = q.P.length }
      if (t > 1300) { put(); pane.paint(bx, n); return false } pane.paint(bx, n)    
})  
}
  /* One finger drawn across the glass, level, without a single loop: no voice came. */
  const stroke = (x0, x1, y, w, seed = 0) => { const P = [], n = Math.max(12, Math.round((x1 - x0) / 7)); for (let i = 0; i <= n; i++) { const k = i / n; P.push([x0 + (x1 - x0) * k, y + w * (.32 * Math.sin(k * 5 + seed) + .1 * Math.sin(k * 23 + seed)), 0, .72 - .3 * k * k]) } pane.line(P, w); return P };
  function mute(fog) {
    const b = gap(), w = wide() ? 17 : mid() ? 14 : 10, y = b.y + b.h * .46, x1 = b.x + b.w * (wide() ? .62 : .9), P = stroke(b.x + w, x1, y, w), q = P[Math.round(P.length * .3)];
    pane.drop(q[0], q[1] + w * .3, w * 2.6, w * .5); if (fog) return mist([{ x: b.x + b.w * .36, y: y - w * 2.4, w: x1 - b.x - b.w * .36, h: w * 4.8 }], .97, 20)
  }
  /* Not a free place left on the glass. */
  function crowded() { const b = gap(), w = wide() ? 13 : 9, n = Math.max(2, Math.floor(b.h / (w * 2.5))); for (let i = 0; i < n; i++) stroke(b.x + w, b.x + b.w - w - (i * 37 % 5) * w * .7, b.y + (i + .5) * b.h / n, w, i * 1.7) }
  /* The line a name is written on: one stroke of the finger under the words. */
  function underline() {
    const f = $('#who'); if (!f) return; const r = f.getBoundingClientRect(), near = !!f.closest('#gap'), w = near ? (wide() ? 13 : 9) : 5, g = small.getContext('2d'), c = root.getComputedStyle(f);
    g.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; stroke(r.left + w / 2, r.left + Math.min(r.width - w, Math.max(r.width * .42, f.value ? g.measureText(f.value).width + w * 1.5 : 0)), r.bottom + w * .5, w, 1)
  }
  /* The stroke grows with the name. */
  const named = () => { if (!$('#gap #who')) return; pane.clearInk(); buttons(); underline(); pane.paint() };
  /* The silences of a voice still being recorded: where the numbers are 0 for .3 s. */
  const hushes = env => { const o = []; let a = -1; for (let i = 0; i <= env.length; i++) { if (i < env.length && !(env[i] > 0)) { if (a < 0) a = i } else { if (a >= 0 && i - a >= 15) o.push([a / 50, i / 50]); a = -1 } } return o };
  /* Figures wiped in the mist: the time left. */
  function figures(text, size) {    
const b = gap(), s = Math.min(size || (wide() ? 230 : mid() ? 200 : 118), b.h * .8, b.w / text.length * 1.75);
    for (const [n, dx, dy, f] of [['halo', 0, 0, '#fff'], ['rim', .8, 1.3, '#fff'], ['ink', 0, 0, pane.pat]]) { const g = pane[n].getContext('2d'); g.font = `700 ${s}px 'National Park',system-ui,sans-serif`; g.textBaseline = 'middle'; g.textAlign = flat() ? 'center' : 'left'; g.fillStyle = f; if (n !== 'ink') { g.strokeStyle = f; g.lineWidth = n === 'halo' ? 8 : 1.4; g.strokeText(text, (flat() ? b.x + b.w / 2 : b.x) + dx, b.y + b.h / 2 + dy) } g.fillText(text, (flat() ? b.x + b.w / 2 : b.x) + dx, b.y + b.h / 2 + dy) }  
}

  root.Line = { pane, mist, turn, fresh, forget, loop, idle, breathe, gap, buttons, cut, all, lay, hands, rects, write, near, spot, lamp, open, clearing, mistOver, close, Pen, handFor, row, dark, breath, question, mute, crowded, underline, named, hushes, figures, ask, wide, mid, flat, calm };
})(window);
