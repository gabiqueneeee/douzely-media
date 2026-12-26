// Turns one voice into many. Takes a recording of someone humming, cuts it into single
// vibrations of their voice, and lays those out again at new pitches (PSOLA), so every
// singer in the choir keeps the sound of that person. No server, no model.
import { PitchTracker, midi, freq } from './pitch.js';

export function analyse(pcm, sr) {
  const tr = new PitchTracker(sr), fr = [];
  const pad = new Float32Array(pcm.length + tr.need + 400);
  pad.set(pcm);
  tr.push(pad, (f) => fr.push(f));
  // steady stretches of voice
  const runs = [];
  let cur = null;
  for (const f of fr) {
    const ok = f.f0 > 0 && f.clear > 0.8 && f.t < pcm.length / sr;
    const m = ok ? midi(f.f0) : 0;
    if (ok && cur && Math.abs(m - cur.lm) < 0.7 && Math.abs(m - cur.av) < 1.1 && f.rms > cur.rm * 0.45) { cur.fr.push(f); cur.lm = m; cur.av += (m - cur.av) * 0.06; cur.rm = Math.max(cur.rm * 0.995, f.rms); }
    else {
      if (cur) runs.push(cur);
      cur = ok ? { fr: [f], lm: m, av: m, rm: f.rms } : null;
    }
  }
  if (cur) runs.push(cur);
  const segs = [];
  for (const r of runs) {
    if (r.fr.length < 14) continue;
    const mid = r.fr.map((f) => midi(f.f0)).sort((a, b) => a - b);
    const med = mid[mid.length >> 1];
    const spread = mid[Math.floor(mid.length * 0.9)] - mid[Math.floor(mid.length * 0.1)];
    let rms = 0; r.fr.forEach((f) => (rms += f.rms)); rms /= r.fr.length;
    const s = { a: r.fr[0].t, b: r.fr[r.fr.length - 1].t, m: med, spread, rms, fr: r.fr };
    s.len = s.b - s.a;
    s.marks = marksOf(pcm, sr, s);
    if (s.marks.length > 16) segs.push(s);
  }
  const top = Math.max(0, ...segs.map((s) => s.rms));
  return { pcm, sr, frames: fr, segs: segs.filter((s) => s.rms > top * 0.2) };
}

function marksOf(x, sr, s) {
  const per = (t) => {
    const i = Math.min(s.fr.length - 1, Math.max(0, Math.round(((t - s.a) / Math.max(1e-6, s.b - s.a)) * (s.fr.length - 1))));
    return sr / s.fr[i].f0;
  };
  const A = Math.floor(s.a * sr), B = Math.min(x.length - 2, Math.floor(s.b * sr));
  // smooth a little so the search follows the main vibration, not the breath
  const P0 = per(s.a), w = Math.max(1, Math.round(P0 / 10));
  const y = new Float32Array(B - A + 1);
  let acc = 0;
  for (let i = A - w; i <= A + w; i++) acc += x[i] || 0;
  for (let i = A; i <= B; i++) { y[i - A] = acc; acc += (x[i + w + 1] || 0) - (x[i - w] || 0); }
  let hi = 0, lo = 0;
  for (let i = 0; i < y.length; i++) { if (y[i] > hi) hi = y[i]; if (y[i] < lo) lo = y[i]; }
  const sg = hi >= -lo ? 1 : -1;
  const mid = y.length >> 1;
  let p = mid, v = -1e9; const PM = per((A + mid) / sr);
  for (let i = Math.max(0, mid - PM); i < Math.min(y.length, mid + PM); i++) { const q = sg * y[i | 0]; if (q > v) { v = q; p = i | 0; } }
  const out = [p];
  for (const dir of [1, -1]) {
    let c = p;
    for (;;) {
      const P = per((A + c) / sr), g = c + dir * P;
      if (g < P || g > y.length - P) break;
      let bi = Math.round(g), bv = -1e9;
      const r = P * 0.18;
      for (let i = Math.max(0, Math.ceil(g - r)); i <= Math.min(y.length - 1, g + r); i++) {
        const q = sg * y[i] - (Math.abs(i - g) / P) * Math.abs(hi - lo) * 0.25;
        if (q > bv) { bv = q; bi = i; }
      }
      c = bi;
      if (dir > 0) out.push(c); else out.unshift(c);
    }
  }
  return out.map((i) => i + A);
}

const rnd = (seed) => { let s = (seed * 9301 + 49297) >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };

// notes: [{ t, d, m, v }] in seconds and MIDI numbers. voice: how this singer differs from the others.
export function sing(mat, notes, voice = {}, total) {
  const { sr, pcm, segs } = mat;
  const { formant = 1, detune = 0, late = 0, vib = 0.16, vibRate = 5.3, seed = 1, near = 0, attack = 0.07, release = 0.2, scoop = 0.35, breath = 1 } = voice;
  const R = rnd(seed);
  const end = total || Math.max(...notes.map((n) => n.t + n.d)) + 0.6;
  const L = Math.ceil(end * sr);
  const out = new Float32Array(L), win = new Float32Array(L);
  if (!segs.length) return out;
  let prev = null, home = null;
  notes.forEach((n, ni) => {
    const next = notes[ni + 1];
    const start = n.t + late + (R() - 0.5) * 0.018;
    const legatoIn = prev && n.t - (prev.t + prev.d) < 0.03;
    const legatoOut = next && next.t - (n.t + n.d) < 0.03;
    const same = legatoIn && prev.m === n.m;
    // the stretch of voice closest to this note, preferring long steady ones
    let seg = segs[0], bs = 1e9;
    for (const s of segs) {
      const q = Math.abs(s.m - n.m - near) + s.spread * 1.5 + (s.len < 0.5 ? 4 : s.len < 1 ? 1.5 : 0) + R() * 1.2 - (s === home ? 6 : 0);
      if (q < bs) { bs = q; seg = s; }
    }
    home = seg; // stay with one vowel, so the singer does not change face mid-line
    const M = seg.marks, lo = Math.floor(M.length * 0.1) + 1, hi = Math.max(lo + 6, Math.ceil(M.length * 0.9) - 2);
    let sp = lo + R() * (hi - lo), dir = R() < 0.5 ? 1 : -1;
    const ph = R() * 6.28, vr = vibRate * (0.94 + R() * 0.12), dph = R() * 6.28;
    const g0 = (0.11 / seg.rms) * (n.v ?? 1);
    const tail = legatoOut ? 0.05 : release;
    const T0 = start, T1 = start + n.d + tail;
    let t = T0;
    const frm = legatoIn && !same ? prev.m - n.m : 0;
    while (t < T1) {
      const u = t - T0;
      const vibIn = Math.min(1, Math.max(0, (u - 0.28) / 0.45));
      let m = n.m + detune + vib * vibIn * Math.sin(2 * Math.PI * vr * u + ph) + 0.05 * Math.sin(1.7 * u + dph);
      if (frm) m += frm * Math.exp(-u / 0.022);
      else if (!same) m -= scoop * Math.exp(-u / 0.04);
      const f = freq(m), step = sr / f;
      // follow the recording at its own speed, turning back at the ends
      const k = Math.min(M.length - 2, Math.max(1, Math.round(sp)));
      const P = (M[k + 1] - M[k - 1]) / 2;
      sp += dir * Math.min(1.6, (step / P) * 0.9);
      if (sp > hi) { sp = hi; dir = -1; } else if (sp < lo) { sp = lo; dir = 1; }
      let env = 1;
      const at = legatoIn ? (same ? 0.05 : 0.03) : attack;
      if (u < at) env *= legatoIn ? 0.45 + 0.55 * (u / at) : Math.sin((u / at) * 1.5708);
      const left = T1 - t;
      if (left < tail) env *= Math.pow(left / tail, legatoOut ? 1 : 1.6);
      env *= 1 + 0.05 * Math.sin(2.3 * u + ph);
      const g = g0 * env, half = P / formant;
      const c = t * sr, i0 = Math.ceil(c - half), i1 = Math.floor(c + half), src = M[k];
      for (let i = Math.max(0, i0); i <= Math.min(L - 1, i1); i++) {
        const dx = i - c, w = 0.5 + 0.5 * Math.cos((Math.PI * dx) / half);
        const q = src + dx * formant, qi = Math.floor(q), fq = q - qi;
        out[i] += g * w * ((pcm[qi] || 0) * (1 - fq) + (pcm[qi + 1] || 0) * fq);
        win[i] += w;
      }
      t += step / sr;
    }
    prev = n;
  });
  for (let i = 0; i < L; i++) if (win[i] > 1) out[i] /= win[i];
  // gentle low cut: small phones boom otherwise
  let z = 0, px = 0; const a = Math.exp((-2 * Math.PI * 70) / sr);
  for (let i = 0; i < L; i++) { const x = out[i]; z = a * (z + x - px); px = x; out[i] = z; }
  return out;
}

// The lead: what the player really sang, note by note. Each note keeps its own attack, vowel, vibrato and breath; it is only moved to the
// moment the song needs it and drawn most of the way to the right pitch. src[i] = [start, end, pitch sung] in seconds of the recording, or null.
export function singSelf(mat, notes, src, { pull = 0.85, keep = 0.75 } = {}, total) {
  const { sr, pcm, segs } = mat, L = Math.ceil((total || Math.max(...notes.map((n) => n.t + n.d)) + 0.6) * sr), out = new Float32Array(L), all = []; if (!segs.length) return out;
  for (const g of segs) for (let i = 1; i < g.marks.length - 1; i++) all.push({ c: g.marks[i], P: (g.marks[i + 1] - g.marks[i - 1]) / 2 }); all.sort((a, b) => a.c - b.c);
  const midOf = (P) => midi(sr / P), votes = {}; notes.forEach((n, i) => { const q = src[i]; if (q) { const o = Math.round((q[2] - n.m) / 12) * 12; votes[o] = (votes[o] || 0) + n.d; } });
  const oct = +(Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0] || 0), level = segs.reduce((a, g) => a + g.rms * g.len, 0) / segs.reduce((a, g) => a + g.len, 0); let lastGood = null;
  notes.forEach((n, i) => {
    const prev = notes[i - 1], next = notes[i + 1], joinIn = prev && n.t - (prev.t + prev.d) < 0.06, joinOut = next && next.t - (n.t + n.d) < 0.06, goal = n.m + oct; let own = true;
    let ms = src[i] ? all.filter((k) => k.c > (src[i][0] - 0.04) * sr && k.c < (src[i][1] + 0.05) * sr) : []; if (ms.length < 12) { own = false; let g = lastGood && Math.abs(lastGood.m - goal) < 4 ? lastGood : segs.reduce((a, b) => (Math.abs(b.m - goal) - Math.min(1, b.len) < Math.abs(a.m - goal) - Math.min(1, a.len) ? b : a)); ms = all.filter((k) => k.c > g.a * sr && k.c < g.b * sr); if (ms.length < 12) return; }
    const ps = ms.map((k) => midOf(k.P)).sort((a, b) => a - b), med = ps[ps.length >> 1]; if (own) lastGood = { m: med, a: ms[0].c / sr, b: ms.at(-1).c / sr };
    let en = 0, cnt = 0; for (let j = ms[0].c | 0; j < ms.at(-1).c; j += 3) { en += pcm[j] * pcm[j]; cnt++; } const rms = Math.sqrt(en / Math.max(1, cnt)) || level, g0 = (0.11 / (0.65 * rms + 0.35 * level)) * (n.v ?? 1);
    const miss = med - goal - Math.round((med - goal) / 12) * 12, off = own ? Math.max(-1, Math.min(1, miss)) : 0; // a little of the real miss stays in, so it still sounds like a person
    const tail = joinOut ? 0.06 : 0.22, T0 = n.t, T1 = n.t + n.d + tail, span = (ms.at(-1).c - ms[0].c) / sr, inn = own ? 0.02 : 0.06, a0 = 0.35, b0 = 0.82; let at = ms[0].c, dir = 1, k = 0, t = T0;
    // the breath or consonant just before the note, untouched
    if (own && !joinIn) { const nn = Math.round(0.07 * sr), s0 = Math.round(ms[0].c) - nn, d0 = Math.round(T0 * sr) - nn; for (let j = 0; j < nn; j++) if (d0 + j >= 0 && s0 + j >= 0) out[d0 + j] += (pcm[s0 + j] || 0) * g0 * Math.sin((j / nn) * 1.5708) * Math.min(1, (nn - j) / 400); }
    const long = span < n.d + tail * 0.5; let win = 0;
    while (t < T1) {
      while (k < ms.length - 1 && Math.abs(ms[k + 1].c - at) <= Math.abs(ms[k].c - at)) k++; while (k > 0 && Math.abs(ms[k - 1].c - at) < Math.abs(ms[k].c - at)) k--;
      const M = ms[k], here = midOf(M.P), wander = Math.max(-0.9, Math.min(0.9, here - med)), u = t - T0, f = freq(goal + wander * keep + off * (1 - pull)), step = 1 / f;
      let env = u < inn ? Math.sin((u / inn) * 1.5708) : 1; if (joinIn && u < 0.05) env *= 0.5 + 0.5 * (u / 0.05); const left = T1 - t; if (left < tail) env *= joinOut ? left / tail : Math.pow(left / tail, 1.5);
      const h = M.P, c = t * sr, i0 = Math.ceil(c - h), i1 = Math.floor(c + h), sc = Math.min(1.25, (step * sr) / M.P); for (let j = Math.max(0, i0); j <= Math.min(L - 1, i1); j++) { const dx = j - c, q = M.c + dx, qi = Math.floor(q), fr = q - qi; out[j] += g0 * env * sc * (0.5 + 0.5 * Math.cos((Math.PI * dx) / h)) * ((pcm[qi] || 0) * (1 - fr) + (pcm[qi + 1] || 0) * fr); }
      at += dir * step * sr; const A = ms[0].c + (ms.at(-1).c - ms[0].c) * a0, B = ms[0].c + (ms.at(-1).c - ms[0].c) * b0;
      if (long && T1 - t > 0.18 * span + 0.02) { if (at > B) dir = -1; else if (at < A && dir < 0) dir = 1; } else { dir = 1; if (at > ms.at(-1).c) { at = ms.at(-1).c; } } // hold a long note in its steady middle, then use its real ending
      t += step;
    }
  });
  return out;
}

// ---------- arranging: a tune plus chord names becomes a choir score ----------
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function parseNote(s) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(s);
  return PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1);
}
export function parseChord(s) {
  const m = /^([A-G])([#b]?)(maj7|m7|7|m|dim|sus4|)(?:\/([A-G])([#b]?))?$/.exec(s);
  if (!m) throw new Error('chord ' + s);
  const acc = (x) => (x === '#' ? 1 : x === 'b' ? -1 : 0);
  const root = (PC[m[1]] + acc(m[2]) + 12) % 12;
  const iv = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], dim: [0, 3, 6], sus4: [0, 5, 7] }[m[3]];
  const bass = m[4] ? (PC[m[4]] + acc(m[5]) + 12) % 12 : root;
  return { root, pcs: iv.map((x) => (root + x) % 12), third: (root + iv[1]) % 12, bass };
}
// tune: "C4:1 D4:.5 r:1", chords: "C:4 G7:4" (lengths in beats)
export function parseSong(song) {
  const mel = []; let b = 0;
  const phrases = []; let ph = [];
  for (const tok of song.tune.trim().split(/\s+/)) {
    if (tok === '|') { if (ph.length) phrases.push(ph); ph = []; continue; }
    const [n, l] = tok.split(':'); const d = +l;
    if (n !== 'r') { const o = { b, l: d, m: parseNote(n) }; mel.push(o); ph.push(o); }
    b += d;
  }
  if (ph.length) phrases.push(ph);
  const ch = []; let cb = 0;
  for (const tok of song.chords.trim().split(/\s+/)) {
    if (tok === '|') continue;
    const [n, l] = tok.split(':');
    if (n !== 'r') ch.push({ b: cb, l: +l, ...parseChord(n) });
    cb += +l;
  }
  const ms = mel.map((x) => x.m);
  return { ...song, mel, phrases, ch, beats: b, chordBeats: cb, low: Math.min(...ms), high: Math.max(...ms) };
}
export function voicing(p) {
  const at = (b) => { let r = p.mel[0]; for (const n of p.mel) if (n.b <= b + 1e-6) r = n; return r.m; };
  const mid = (p.low + p.high) / 2;
  let prev = null; const res = [];
  for (const c of p.ch) {
    let top = 1e9;
    for (const n of p.mel) if (n.b < c.b + c.l - 1e-6 && n.b + n.l > c.b + 1e-6) top = Math.min(top, n.m);
    if (top > 200) top = at(c.b);
    const s = at(c.b);
    let best = null, bv = 1e9;
    const bl = mid - 24, bh = mid - 9;
    for (let ba = Math.ceil(bl); ba <= bh; ba++) {
      if (((ba % 12) + 12) % 12 !== c.bass) continue;
      for (let te = ba + 3; te <= mid; te++) {
        if (!c.pcs.includes(((te % 12) + 12) % 12)) continue;
        for (let al = te + 2; al <= Math.min(top + 0, te + 12); al++) {
          if (!c.pcs.includes(((al % 12) + 12) % 12)) continue;
          const set = new Set([ba, te, al, s].map((x) => ((x % 12) + 12) % 12));
          let q = 0;
          if (!set.has(c.third)) q += 9;
          for (const pc of c.pcs) if (!set.has(pc)) q += pc === c.pcs[3] ? 5 : 1.5;
          const th = [ba, te, al, s].filter((x) => ((x % 12) + 12) % 12 === c.third).length;
          if (th > 1) q += 2.5 * (th - 1);
          if (top - al > 9) q += (top - al - 9) * 0.7;
          if (te - ba > 14) q += (te - ba - 14) * 0.6;
          if (al === top) q += 2;
          q += Math.abs(ba - (mid - 17)) * 0.12 + Math.abs(te - (mid - 9)) * 0.16;
          if (prev) {
            q += Math.abs(ba - prev[0]) * 0.18 + Math.abs(te - prev[1]) * 0.55 + Math.abs(al - prev[2]) * 0.55;
            const nw = [ba, te, al, s];
            for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
              const x = (prev[j] - prev[i]) % 12, y = (nw[j] - nw[i]) % 12;
              if (x === y && (x === 0 || x === 7) && prev[i] !== nw[i] && Math.sign(nw[i] - prev[i]) === Math.sign(nw[j] - prev[j])) q += 5;
            }
          }
          if (q < bv) { bv = q; best = [ba, te, al, s]; }
        }
      }
    }
    if (!best) best = prev || [Math.round(mid - 17), Math.round(mid - 9), Math.round(mid - 5), s];
    prev = best;
    res.push({ b: c.b, l: c.l, bass: best[0], tenor: best[1], alto: best[2] });
  }
  return res;
}
// Full score in seconds. shift moves the song into the singer's own range.
export function score(p, { shift = 0, bpm = p.bpm, size = 8, lead = 0.25, build = false } = {}) {
  const s = 60 / bpm, v = voicing(p);
  const mel = p.mel.map((n) => ({ t: lead + n.b * s, d: n.l * s * 0.97, m: n.m + shift, v: 1 }));
  const inner = (k, g) => {
    const o = [];
    for (const c of v) {
      const q = o[o.length - 1];
      if (q && q.m === c[k] + shift && Math.abs(q.t + q.d - (lead + c.b * s)) < 0.02 && q.d < 3.6 * s) q.d += c.l * s;
      else o.push({ t: lead + c.b * s, d: c.l * s, m: c[k] + shift, v: g });
    }
    return o;
  };
  // a floating line above the tune, on chord notes, for the bigger choirs
  const desc = [];
  p.ch.forEach((c, i) => {
    const base = Math.max(...p.mel.filter((n) => n.b < c.b + c.l && n.b + n.l > c.b).map((n) => n.m), p.low);
    let m = null, q = 1e9;
    for (let x = base + 3; x <= base + 14; x++) if (c.pcs.includes(((x % 12) + 12) % 12)) {
      const w = Math.abs(x - (desc.length ? desc[desc.length - 1].raw : p.high + 5)) + (((x % 12) + 12) % 12 === c.third ? 0 : 0.8);
      if (w < q) { q = w; m = x; }
    }
    const l = desc[desc.length - 1];
    if (l && l.raw === m && l.d < 3.6 * s) l.d += c.l * s; else desc.push({ t: lead + c.b * s, d: c.l * s, m: m + shift, raw: m, v: 0.5 });
  });
  const half = lead + (p.beats * s) / 2;
  const late = (a) => (build ? a.filter((n) => n.t >= half - 0.05) : a);
  const parts = [
    { part: 'melody', notes: mel, voice: { formant: 1, detune: 0, seed: 3, vib: 0.14 }, pan: 0, gain: 1 },
    { part: 'alto', notes: inner('alto', 0.8), voice: { formant: 0.99, detune: 0.04, seed: 7, late: 0.012, vib: 0.12 }, pan: -0.45, gain: 0.72 },
    { part: 'tenor', notes: inner('tenor', 0.8), voice: { formant: 0.94, detune: -0.03, seed: 11, late: 0.018, vib: 0.12 }, pan: 0.45, gain: 0.72 },
    { part: 'bass', notes: inner('bass', 0.95), voice: { formant: 0.86, detune: 0.02, seed: 17, late: 0.008, vib: 0.08 }, pan: 0.1, gain: 0.95 },
    { part: 'melody', notes: mel, voice: { formant: 1.05, detune: 0.07, seed: 23, late: 0.022, vib: 0.18 }, pan: -0.25, gain: 0.5 },
    { part: 'alto', notes: inner('alto', 0.8), voice: { formant: 1.05, detune: -0.06, seed: 29, late: 0.026, vib: 0.15 }, pan: -0.75, gain: 0.5 },
    { part: 'tenor', notes: inner('tenor', 0.8), voice: { formant: 1.0, detune: 0.07, seed: 31, late: 0.03, vib: 0.14 }, pan: 0.75, gain: 0.5 },
    { part: 'high', notes: late(desc), voice: { formant: 1.08, detune: 0.03, seed: 37, late: 0.02, vib: 0.2, attack: 0.16 }, pan: 0.3, gain: 0.42 },
    { part: 'melody', notes: mel, voice: { formant: 0.95, detune: -0.08, seed: 41, late: 0.03, vib: 0.16 }, pan: 0.3, gain: 0.45 },
    { part: 'bass', notes: inner('bass', 0.95), voice: { formant: 0.9, detune: -0.05, seed: 43, late: 0.02, vib: 0.08 }, pan: -0.15, gain: 0.55 },
    { part: 'high', notes: late(desc), voice: { formant: 1.02, detune: -0.06, seed: 47, late: 0.034, vib: 0.2, attack: 0.18 }, pan: -0.5, gain: 0.32 },
    { part: 'alto', notes: inner('alto', 0.8), voice: { formant: 0.95, detune: 0.1, seed: 53, late: 0.036, vib: 0.15 }, pan: -0.15, gain: 0.35 },
  ].slice(0, size);
  const sound = { melody: 'aah', alto: 'ooh', tenor: 'ooh', bass: 'aah', high: 'ooh' }; parts.forEach((q, i) => { q.voice.vowel = i > 4 && q.part !== 'high' ? 'aah' : sound[q.part]; q.voice.groups = q.part === 'high' ? 2 : 3; });
  const total = lead + p.beats * s + 0.9;
  return { parts, total, spb: s, lead, bpm };
}
export { midi, freq };
