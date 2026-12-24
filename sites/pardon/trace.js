/* trace.js : turns loudness and pauses into writing. No sound here, only numbers in, shapes out.
   env: loudness 0..1, 50 values per second. sil: [[from,to],...] in seconds. */
(function(root) {
  'use strict';
  const HZ = 50, BW = 14.5, BT = .68;
  /* phrases -> beats. One beat = one slice of about .7 s. From each slice we keep three true things:
     h  how loud its loudest instant is      -> how tall the loop is
     c  how many syllable-like peaks it has  -> one loop, or two or three small arches
     d  a short catch of breath inside it    -> the loop goes under the line */
  function phrases(env, sil, beat = BT) {
    const end = env.length / HZ, out = []; let a = 0;
    const cut = (x, y, rest) => {      
if (y - x < .12) return; const n = Math.max(1, Math.round((y - x) / beat)), b = [];
      for (let i = 0; i < n; i++) {        
const p = x + (y - x) * i / n, q = x + (y - x) * (i + 1) / n, A = Math.floor(p * HZ), B = Math.min(env.length, Math.floor(q * HZ)); let m = 0, c = 0, low = 0, run = 0;
        for (let k = A; k < B; k++) { const v = env[k]; if (v > m) m = v; if (k > 0 && v >= env[k - 1] && v > (env[k + 1] || 0) && v > .12) c++; if (v < .1 && k > A + 3 && k < B - 3) { run++; if (run > low) low = run } else run = 0 }
        b.push({ a: p, b: q, h: m, c: Math.max(1, c), d: low >= 5 })      
}
      out.push({ a: x, b: y, rest, beats: b, w: BW * (beat > BT ? 1 : Math.pow(beat / BT, .72)), len: beat })    
};
    for (const [s, e] of sil) { cut(a, s, e - s); a = e } cut(a, end, 0); return out  
}

  /* One phrase drawn from the left end x0 on the line y. Returns points [x, y, second, loudness]. */
  function script(ph, x0, y, s) {
    const P = [], W = ph.w * s, H = 31 * s, N = Math.max(10, Math.min(34, Math.round(13 * s))); let x = x0;
    ph.beats.forEach((b, i) => {
      const w = W * (.5 + .5 * (b.b - b.a) / ph.len), c = ph.len < .5 ? (b.c >= 3 ? 2.7 : 1) : b.c * BT / ph.len, many = c >= 3.5 && b.h < .72 ? 3 : c >= 2.6 && b.h < .62 ? 2 : 1, h = H * (.14 + .86 * Math.pow(b.h, 1.7)) * (many > 1 ? .52 : 1), L = w / many * (many > 1 ? .05 : .05 + .34 * b.h), n = N * (many > 1 ? many * .7 : 1) | 0, down = b.d && many === 1;
      for (let k = i ? 1 : 0; k <= n; k++) {        
const p = k / n, u = 2 * Math.PI * p * many, v = (1 - Math.cos(u)) / 2, yy = down ? h * .62 * v : -h * v;
        P.push([x + w * p + (down ? -1 : 1) * L * Math.sin(u) - yy * .26, y + yy, b.a + (b.b - b.a) * p, b.h])      
}
      x += w    
});
    const l = P[P.length - 1];
    if (ph.rest >= .7) { const r = Math.min(1, ph.rest / 1.6); for (let k = 1; k <= 12; k++) { const p = k / 12; P.push([l[0] + 15 * s * r * p, l[1] + Math.sin(p * 2.6) * 3.2 * s * r, ph.b, .5 - .5 * p]) } }   /* a long breath leaves a tail */
    else for (let k = 1; k <= 5; k++)P.push([l[0] + 1.3 * s * k, l[1] - .08 * s * k * k, ph.b, .4 - .08 * k]);
    return P  
}

  function flow(list, box, s, keep = 9) {
    let x = box.x, y = 0; const rows = [[]], gap = r => s * (6 + 13 * Math.min(2.2, r)), R = box.x + box.w;
    list.forEach(ph => {
      let rest = ph;
      while (rest) {
        const need = rest.beats.length * ph.w * s, room = R - x - 6 * s;
        if (need > box.w && rest.beats.length <= keep) rows.over = 1;
        if (need <= room || (x <= box.x + 1 && (need <= box.w || rest.beats.length <= keep))) { rows[rows.length - 1].push({ ph: rest, x }); x += need + gap(rest.rest); rest = null }
        else if (rest.beats.length > keep && room > ph.w * s * Math.min(5, keep)) {          
const n = Math.floor(room / (ph.w * s)), A = rest.beats.slice(0, n), B = rest.beats.slice(n);
          rows[rows.length - 1].push({ ph: { a: rest.a, b: A[A.length - 1].b, rest: 0, beats: A, w: ph.w, len: ph.len }, x }); rows.push([]); x = box.x; rest = { a: B[0].a, b: rest.b, rest: rest.rest, beats: B, w: ph.w, len: ph.len }        
}
        else { rows.push([]); x = box.x }
        if (rest === null && x > R - 14 * s) { rows.push([]); x = box.x }      
}    
});
    if (!rows[rows.length - 1].length) rows.pop();
    return rows  
}

  /* The whole talk as a page. Finds the largest hand that fits the box. */
  function page(env, sil, box, max = 1.7, min = .4, keep = 9) {
    let s = max, rows, list;
    for (; ;) { list = phrases(env, sil, s < .62 ? 1.25 : s > 2.2 ? .4 : BT); rows = flow(list, box, s, keep); if ((rows.length * 44 * s <= box.h && !rows.over) || s <= min) break; s *= .965 }
    const pitch = 44 * s, h = rows.length * pitch, top = box.y + Math.max(0, (box.h - h) * (box.v ?? .5)), strokes = [];
    rows.forEach((r, i) => r.forEach(o => strokes.push({ a: o.ph.a, b: o.ph.b, row: i, pts: script(o.ph, o.x, top + pitch * (i + .78), s) })));
    return { s, pitch, width: 3.6 * Math.pow(s, .84), n: Math.max(10, Math.min(34, Math.round(13 * s))), rows: rows.length, strokes, height: h, top }  
}

  /* Rectangles covered by the seconds a..b, one per row, for the fog and for the finger. */
  function where(pg, a, b) {
    const m = new Map();
    for (const k of pg.strokes) {      
if (k.b < a || k.a > b) continue; for (const p of k.pts) {        
if (p[2] < a - .01 || p[2] > b + .01) continue;
        const r = m.get(k.row) || [1e9, 1e9, -1e9, -1e9]; r[0] = Math.min(r[0], p[0]); r[1] = Math.min(r[1], p[1]); r[2] = Math.max(r[2], p[0]); r[3] = Math.max(r[3], p[1]); m.set(k.row, r)      
}    
}
    return [...m.values()].map(r => ({ x: r[0], y: r[1], w: r[2] - r[0], h: r[3] - r[1] }))  
}

  /* Invented voice, for the prototype only. Same numbers for the same seed. */
  function invented(seconds, seed = 7) {
    let z = seed; const R = () => (z = (z * 16807) % 2147483647) / 2147483647, env = new Float32Array(Math.round(seconds * HZ)), sil = []; let t = 0;
    while (t < seconds - 1) {      
const d = Math.min(seconds - t, 1.3 + R() * 4.2), peak = .55 + R() * .45;
      for (let k = 0; k < d * HZ; k++) { const i = Math.floor(t * HZ) + k; if (i < env.length) env[i] = 0 }
      let u = 0; while (u < d - .1) {        
const l = .12 + R() * .16, g = peak * (1 - .42 * u / d) * (.22 + .78 * R());
        for (let k = 0; k < l * HZ; k++) { const i = Math.floor((t + u) * HZ) + k; if (i < env.length) env[i] = Math.max(env[i], g * Math.sin(Math.PI * (k + .5) / (l * HZ))) } u += l + (R() < .09 ? .14 : 0)      
}
      t += d; const q = R() < .2 ? 1.1 + R() * 1.2 : .35 + R() * .45; if (t + q < seconds) sil.push([t, t + q]); t += q    
}
    return { env, sil, seconds }  
}

  root.Trace = { HZ, phrases, script, flow, page, where, invented };
})(typeof window === 'undefined' ? globalThis : window);
