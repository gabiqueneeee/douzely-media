/* pane.js : the glass. What is outside, the mist on it, what the voice has wiped clear, and the mist that comes back.
   Plain canvas 2D, no filter (older Safari has none): blur is made by shrinking and enlarging. */
(function(root) {
  'use strict';
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const LOOK = {    
day: { veil: '236,241,236', a: .30, dense: '250,251,247', lit: 1, rim: .62, halo: .05, grain: 1 },
    night: { veil: '142,176,184', a: .22, dense: '206,222,219', lit: .78, rim: .42, halo: .04, grain: .7 },
    more: { veil: '244,248,245', a: .8, dense: '255,255,255', lit: 1, rim: .2, halo: 0, grain: .3, plain: 1 }  
};

  /* Evening across the street. Everything is out of focus because the eye rests on the glass. */
  function outside(w, h, lit = 1) {
    const k = 2, c = mk(w / k, h / k), g = c.getContext('2d'), W = c.width, H = c.height, r = rng(58), D = Math.max(W, H), U = Math.min(W, H) * (w > h ? .62 : 1);
    g.fillStyle = '#0c4351'; g.fillRect(0, 0, W, H);
    const wash = (x, y, rad, col, a, sy = 1) => { g.save(); g.translate(x, y); g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, rad); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(.5, `rgba(${col},${a * .42})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(-rad, -rad, rad * 2, rad * 2); g.restore() };
    wash(W * .2, 0, D * .62, '20,116,138', .9); wash(W * .05, H * .7, D * .34, '3,20,30', .95, 1.5); wash(W * .6, H * 1.02, D * .42, '3,18,27', .98, .8); wash(W * .98, H * .3, D * .22, '4,26,36', .7, 2);
    wash(W * .82, H * .64, U * .62, '214,98,40', .62 * lit); wash(W * .82, H * .64, U * .3, '255,160,76', .55 * lit);
    /* One lamp, and its long shine on the wet street. Far away, two small ones. Nothing else: the room is quiet. */
    const lamp = (x, y, rad, col, a) => { const q = g.createRadialGradient(x, y, 0, x, y, rad); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(.72, `rgba(${col},${a * .9})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(x - rad, y - rad, rad * 2, rad * 2) };
    wash(W * .82, H * .9, U * .13, '255,170,84', .55 * lit, 3.4); wash(W * .8, H * .86, U * .045, '255,206,136', .5 * lit, 5);
    lamp(W * .29, H * .735, U * .017, '255,190,120', .6 * lit); wash(W * .29, H * .82, U * .03, '255,180,104', .3 * lit, 4); lamp(W * .2, H * .728, U * .011, '190,226,216', .5 * lit); wash(W * .2, H * .79, U * .02, '170,220,210', .25 * lit, 4);
    lamp(W * .82, H * .64, U * .1, '255,214,150', .96 * lit);
    return c  
}
  /* What the mist makes of the same evening: only large, slow light. */
  function light(w, h, lit, plain) {
    const c = mk(w / 20, h / 20), g = c.getContext('2d'), W = c.width, H = c.height, D = Math.max(W, H), U = Math.min(W, H), l = v => v.split(',').map(x => Math.round(x * lit)).join();
    g.fillStyle = `rgb(${l('166,197,199')})`; g.fillRect(0, 0, W, H);
    const wash = (x, y, rad, col, a) => { const q = g.createRadialGradient(x, y, 0, x, y, rad); q.addColorStop(0, `rgba(${l(col)},${a})`); q.addColorStop(.5, `rgba(${l(col)},${a * .45})`); q.addColorStop(1, `rgba(${l(col)},0)`); g.fillStyle = q; g.fillRect(0, 0, W, H) };
    wash(W * .05, -H * .02, D * .62, '120,178,190', .95); wash(W * .02, H * .95, D * .42, '126,160,170', .9); wash(W * .98, H * .98, D * .4, '176,160,158', .8);
    if (plain) return c;
    wash(W * .82, H * .62, U * 1.05, '250,190,128', .95); wash(W * .82, H * .64, U * .42, '255,226,176', .95); wash(W * .2, H * .56, U * .32, '226,214,186', .5);
    return c  
}

  function smooth(src, w, h) { const c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height); return c }

  class Pane {
    constructor(cv, opt = {}) { this.cv = cv; this.g = cv.getContext('2d'); this.opt = opt; this.patches = []; this.breaths = [] }
    /* iPhones count every canvas until it is collected: hand the big ones back at once. */
    free() { for (const p of this.patches) for (const c of [p.fog, p.tmp]) if (c) c.width = c.height = 1; this.patches = []; this.breaths = [] }
    size(w, h, night = false) {
      this.free(); for (const n of ['scene', 'deep', 'mist', 'dense', 'halo', 'rim', 'ink', 'work', 'edge']) if (this[n]) this[n].width = this[n].height = 1;
      const d = this.d = Math.min(2, root.devicePixelRatio || 1, Math.sqrt(3.2e6 / (w * h))); this.w = w; this.h = h; this.night = night; const L = this.look = LOOK[root.matchMedia && root.matchMedia('(prefers-contrast: more)').matches && !this.dark ? 'more' : night ? 'night' : 'day'];
      this.cv.width = w * d; this.cv.height = h * d; this.cv.style.width = w + 'px'; this.cv.style.height = h + 'px';
      const o = outside(w, h), tiny = light(w, h, L.lit, L.plain);
      this.scene = smooth(o, w * d, h * d);
      const deep = this.deep = mk(w * d, h * d), q = deep.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(outside(w, h, night ? .3 : .4), 0, 0, deep.width, deep.height); q.fillStyle = night ? 'rgba(2,20,28,.46)' : 'rgba(3,30,42,.16)'; q.fillRect(0, 0, deep.width, deep.height);
      this.grain = this.beads(260, L);
      this.mist = this.fogged(tiny, L.veil, L.a, 1); this.dense = this.fogged(tiny, L.dense, .84, 1.5);
      this.halo = mk(w * d, h * d); this.rim = mk(w * d, h * d); this.ink = mk(w * d, h * d); this.work = mk(w * d, h * d);
      for (const n of ['halo', 'rim', 'ink', 'work']) { const x = this[n].getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = x.lineJoin = 'round' }
      const m = this.ink.getContext('2d'); this.pat = m.createPattern(deep, 'no-repeat'); if (this.pat.setTransform) this.pat.setTransform(new DOMMatrix([1 / d, 0, 0, 1 / d, 0, 0]));
      this.patches = []; this.breaths = []; this.edge = null    
}
    beads(n, L) {      
const d = this.d, c = mk(n * d, n * d), g = c.getContext('2d'), r = rng(97); g.scale(d, d);
      for (let i = 0; i < n * n / 5; i++) { const x = r() * n, y = r() * n, s = .2 + .42 * r() * r(), a = (.10 + .26 * r()) * L.grain; g.fillStyle = `rgba(30,74,84,${a * .42})`; g.fillRect(x - s, y - s * .4, s * 2, s * 1.6); g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(x - s * .7, y - s, s * 1.4, s * 1.3) } return c    
}
    fogged(tiny, veil, a, grain) {      
const d = this.d, c = mk(this.w * d, this.h * d), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(tiny, 0, 0, c.width, c.height);
      g.fillStyle = `rgba(${veil},${a})`; g.fillRect(0, 0, c.width, c.height);
      const r = rng(12); for (let i = 0; i < 22; i++) { const x = r() * c.width, y = r() * c.height, R = (.08 + .2 * r()) * Math.max(c.width, c.height), q = g.createRadialGradient(x, y, 0, x, y, R), v = r() < .6 ? '255,255,255' : '70,110,116'; q.addColorStop(0, `rgba(${v},.085)`); q.addColorStop(1, `rgba(${v},0)`); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height) }
      g.globalAlpha = Math.min(1, grain); g.fillStyle = g.createPattern(this.grain, 'repeat'); g.fillRect(0, 0, c.width, c.height); return c    
}

    /* The finger. pts [[x,y,t,h]...]. Water is pushed to the edge (rim, lit from the lamp side); the evening shows through (ink).
       Pressure follows loudness, so every little piece has its own width. */
    line(pts, w, from = 0, to = pts.length) {
      if (to - from < 2) return; const H = this.halo.getContext('2d'), e = this.rim.getContext('2d'), g = this.ink.getContext('2d'); H.strokeStyle = e.strokeStyle = '#fff'; g.strokeStyle = this.pat;
      const run = (x, f, dx, dy) => { let a = pts[from]; for (let i = from + 1; i < to; i++) { const b = pts[i]; x.lineWidth = f(w * (.74 + .42 * (b[3] ?? .6))); x.beginPath(); x.moveTo(a[0] + dx, a[1] + dy); x.lineTo(b[0] + dx, b[1] + dy); x.stroke(); a = b } };
      run(H, v => v + 7, 0, 0); run(e, v => v + .7, .55, .95); run(g, v => v, 0, 0);
      const n = Math.max(9, Math.round(34 / w)); for (let i = from + (n - from % n); i < to - 1; i += n) {        
const a = pts[i - 1], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s = (i / n) % 2 ? 1 : -1, o = w * .5 + 1.6 + ((i * 7) % 5) * .5, x = pts[i][0] - (b[1] - a[1]) / l * o * s, y = pts[i][1] + (b[0] - a[0]) / l * o * s, r = .5 + ((i * 13) % 7) * .13 * Math.min(1.6, w / 5);
        e.fillStyle = '#fff'; e.beginPath(); e.arc(x, y, r, 0, 7); e.fill()      
}    
}
    /* Water that ran down from a heavy stroke. */
    drop(x, y, len, w) {      
const e = this.rim.getContext('2d'), g = this.ink.getContext('2d'), shape = (c, dx, dy, o) => { c.beginPath(); c.moveTo(x - w * .9 - o + dx, y - w * .4); c.quadraticCurveTo(x - w * .32 - o + dx, y + len * .3, x - w * .3 - o + dx, y + len * .7); c.quadraticCurveTo(x - w * .62 - o + dx, y + len + dy, x + dx, y + len + w * .55 + o + dy); c.quadraticCurveTo(x + w * .62 + o + dx, y + len + dy, x + w * .3 + o + dx, y + len * .7); c.quadraticCurveTo(x + w * .32 + o + dx, y + len * .3, x + w * .9 + o + dx, y - w * .4); c.closePath(); c.fill() };
      e.fillStyle = '#fff'; shape(e, .5, .8, .3); g.fillStyle = this.pat; shape(g, 0, 0, 0); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x + w * .12, y + len + w * .1, Math.max(.45, w * .13), 0, 7); g.fill()    
}
    clearInk() { for (const n of ['halo', 'rim', 'ink']) this[n].getContext('2d').clearRect(0, 0, this.w, this.h) }
    write(pg, drops = true) {      
pg.strokes.forEach((k, i) => {        
this.line(k.pts, pg.width);
        if (drops && i % 9 === 4) { const m = k.pts[pg.n * Math.floor(k.pts.length / pg.n / 2)] || k.pts[0]; this.drop(m[0], m[1] + pg.width * .3, pg.s * (9 + (i * 13) % 9), pg.width * .62) }      
})    
}
    /* A hand's width wiped clean, four fingers side by side: the ground of the main button. */
    wipe(x, y, w, h, seed = 3, run = .5) {      
const r = rng(seed * 991), n = 4, t = h / n, W = t * 2, H = this.halo.getContext('2d'), e = this.rim.getContext('2d'), g = this.ink.getContext('2d'), in0 = [.1, .0, .03, .17], in1 = [.78, .2, 0, .5], F = [];
      for (let i = 0; i < n; i++) { const y0 = y + W / 2 + (h - W) * i / (n - 1), a = x + W / 2 + h * .34 * in0[i], b = x + w - W / 2 - h * .42 * in1[(i + seed) % n], k = (r() - .5) * 2.4; F.push([a, y0 + k, b, y0 - k * .6, (r() - .5) * 3]) }
      const go = (c, lw, dx, dy, st) => { c.strokeStyle = st; c.lineWidth = lw; for (const f of F) { c.beginPath(); c.moveTo(f[0] + dx, f[1] + dy); c.quadraticCurveTo((f[0] + f[2]) / 2 + dx, f[1] + f[4] + dy, f[2] + dx, f[3] + dy); c.stroke() } };
      go(H, W + 9, 0, 0, '#fff'); go(e, W + 1, .7, 1.2, '#fff'); go(g, W, 0, 0, this.pat); go(g, W * .8, 0, 0, 'rgba(2,26,36,.3)');
      this.drop(x + w * (run < .5 ? .13 + .2 * run : .74 + .14 * run), y + h - 2, 9 + 9 * r(), 3.4)    
}

    /* Mist that has come back over some rectangles. level 1 = lost here, .5 = thinned, 0 = clear. */
    patch(rects, level = 1, pad = 14, seed = 5) {
      const d = this.d, b = [1e9, 1e9, -1e9, -1e9]; rects.forEach(r => { const e = pad * 2.4 + r.h * .6; b[0] = Math.min(b[0], r.x - e); b[1] = Math.min(b[1], r.y - e); b[2] = Math.max(b[2], r.x + r.w + e); b[3] = Math.max(b[3], r.y + r.h + e) });
      const box = { x: Math.floor(b[0]), y: Math.floor(b[1]), w: Math.ceil(b[2] - b[0]), h: Math.ceil(b[3] - b[1]) }, c = mk(box.w * d, box.h * d), g = c.getContext('2d'), r = rng(seed * 313); g.scale(d, d); g.translate(-box.x, -box.y);
      rects.forEach(q => {        
const n = Math.max(4, Math.round(q.w / (pad * .7))); for (let i = 0; i <= n; i++)for (let j = 0; j < 2; j++) {          
const x = q.x + q.w * i / n + (r() - .5) * pad * 1.1, y = q.y + q.h * (.28 + .44 * j) + (r() - .5) * pad * .7, R = q.h * .5 + pad * (.55 + 1.05 * r()), z = g.createRadialGradient(x, y, R * .25, x, y, R);
          z.addColorStop(0, 'rgba(0,0,0,.8)'); z.addColorStop(.55, 'rgba(0,0,0,.42)'); z.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = z; g.fillRect(x - R, y - R, R * 2, R * 2)        
}      
});
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(this.dense, -box.x * d, -box.y * d);
      const p = { rects, box, pad, fog: c, level, trail: [], wiped: null }; this.patches.push(p); return p    
}

    /* The voice wipes the mist for good: nothing to redraw afterwards. */
    rub(p, x, y, r, a) { const g = p.fog.getContext('2d'), d = this.d; g.setTransform(d, 0, 0, d, -p.box.x * d, -p.box.y * d); g.globalCompositeOperation = 'destination-out'; const z = g.createRadialGradient(x, y, r * .2, x, y, r); z.addColorStop(0, `rgba(0,0,0,${a})`); z.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = z; g.fillRect(x - r, y - r, r * 2, r * 2) }

    /* One frame of everything, or of one rectangle only. */
    paint(box, now = 0) {
      const g = this.g, d = this.d, b = box || { x: 0, y: 0, w: this.w, h: this.h }; g.setTransform(1, 0, 0, 1, 0, 0);
      const X = Math.max(0, Math.floor(b.x * d)), Y = Math.max(0, Math.floor(b.y * d)), W = Math.min(this.cv.width - X, Math.ceil(b.w * d)), H = Math.min(this.cv.height - Y, Math.ceil(b.h * d)); if (W <= 0 || H <= 0) return;
      const put = (c, a = 1) => { g.globalAlpha = a; g.drawImage(c, X, Y, W, H, X, Y, W, H) };
      put(this.mist); put(this.halo, this.look.halo); put(this.rim, this.look.rim); put(this.ink);
      g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip();
      for (const p of this.patches) {        
if (p.level <= .004) continue; const q = p.box; if (q.x > b.x + b.w || q.x + q.w < b.x || q.y > b.y + b.h || q.y + q.h < b.y) continue;
        let src = p.fog;
        if (p.trail.length) {          
const t = p.tmp || (p.tmp = mk(src.width, src.height)), x = t.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, t.width, t.height); x.globalAlpha = 1; x.drawImage(src, 0, 0); x.globalCompositeOperation = 'destination-out'; x.setTransform(d, 0, 0, d, -q.x * d, -q.y * d);
          for (const f of p.trail) { const z = x.createRadialGradient(f.x, f.y, f.r * .2, f.x, f.y, f.r); z.addColorStop(0, `rgba(0,0,0,${f.a})`); z.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = z; x.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2) } src = t        
}
        g.globalAlpha = Math.min(1, .9 * p.level + (p.level > .8 ? .025 * Math.sin(now / 1100) : 0)); g.drawImage(src, q.x * d, q.y * d)      
}
      g.restore(); g.globalAlpha = 1    
}

    /* Someone breathes on the clear night pane: the listener's tap. The word is cut out of the breath. */
    night2(now, draw) {
      const g = this.g, d = this.d, W = this.cv.width, H = this.cv.height; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(this.scene, 0, 0); g.fillStyle = 'rgba(3,22,31,.34)'; g.fillRect(0, 0, W, H);
      const x = this.work.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, this.w, this.h);
      this.breaths = this.breaths.filter(b => now - b.t < b.life);
      for (const b of this.breaths) {        
const e = Math.max(0, now - b.t), up = 1 - Math.pow(1 - Math.min(1, e / 520), 3), k = Math.max(0, (e - 1000) / (b.life - 1000)), down = 1 - k * k * (3 - 2 * k);
        for (const s of b.puffs) { const R = s.r * (.5 + .5 * up) * (1 - .3 * k), X = b.x + s.x * up, Y = b.y + s.y * up, z = x.createRadialGradient(X, Y, 0, X, Y, R), a = s.a * up * down; for (let i = 0; i <= 6; i++) { const u = i / 6; z.addColorStop(u, `rgba(0,0,0,${a * Math.pow(1 - u * u, 2)})`) } x.fillStyle = z; x.fillRect(X - R, Y - R, R * 2, R * 2) }      
}
      if (draw) { x.globalCompositeOperation = 'xor'; draw(x) }
      x.globalCompositeOperation = 'source-over'; if (!this.edge) this.edge = this.border(); x.drawImage(this.edge, 0, 0, this.w, this.h);
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-in'; x.drawImage(this.dense, 0, 0);
      g.drawImage(this.work, 0, 0)    
}
    /* Mist left around the edges of the pane, where no hand has been. */
    border() {      
const c = mk(this.w / 4, this.h / 4), g = c.getContext('2d'), W = c.width, H = c.height, r = rng(77), per = 2 * (W + H), z0 = this.w > 900 ? 1.7 : 1, ph = r() * 6; let q = 0;
      while (q < per) {        
let p = q, x, y, side = 1; if (p < W) { x = p; y = 0; side = .3 } else if ((p -= W) < H) { x = W; y = p } else if ((p -= H) < W) { x = W - p; y = H; side = .5 } else { x = 0; y = H - (p - W) }
        const R = Math.max(2, z0 * side * (5.4 + 3 * Math.sin(q * .021 + ph) + 3 * Math.sin(q * .057) + 3 * r())), z = g.createRadialGradient(x, y, 0, x, y, R); z.addColorStop(0, 'rgba(0,0,0,.26)'); z.addColorStop(.6, 'rgba(0,0,0,.1)'); z.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = z; g.fillRect(x - R, y - R, R * 2, R * 2); q += 1.6      
} return c    
}
    breath(x, y, now, size = 150) { const r = rng(Math.round(x * 31 + y * 17 + now) % 9973 + 3), p = [{ x: 0, y: -size * .12, r: size * 1.25, a: .72 }]; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + r(), m = size * (.35 + .5 * r()); p.push({ x: Math.cos(a) * m * 1.15, y: Math.sin(a) * m * .8 - size * .18, r: size * (.4 + .55 * r()), a: .42 }) } this.breaths.push({ x, y, t: now, life: 3400, puffs: p }) }
  }
  root.Pane = Pane;
})(window);
