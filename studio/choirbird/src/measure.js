// Everything we can honestly read out of a sung line, in the units singers use.
import { S, save, day, today } from './store.js';
export const median = (a) => { const s = a.filter((x) => x !== undefined && !Number.isNaN(x)).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : undefined; };
// vibrato: take the slow drift away, then look for one steady wave between 3.5 and 8.5 times a second
export function vibrato(v, fps) {
  if (v.length < fps * 0.6) return null; const w = Math.round(fps * 0.14), x = v.map((q, i) => { let a = 0, n = 0; for (let j = Math.max(0, i - w); j <= Math.min(v.length - 1, i + w); j++) { a += v[j]; n++; } return q - a / n; });
  const p = x.reduce((a, q) => a + q * q, 0) / x.length; if (p < 0.0025) return null; let best = 0, at = 0; const r = (k) => { let a = 0; for (let i = k; i < x.length; i++) a += x[i] * x[i - k]; return a / (x.length - k) / p; };
  for (let k = Math.floor(fps / 8.5); k <= Math.ceil(fps / 3.5); k++) { const c = r(k); if (c > best) { best = c; at = k; } } if (best < 0.45) return null; const a = r(at - 1), b = r(at + 1), d = (a - b) / (2 * (a - 2 * best + b)) || 0;
  const rate = fps / (at + Math.max(-0.5, Math.min(0.5, d))), z = (Math.PI * rate * (2 * w + 1)) / fps, gain = 1 - Math.sin(z) / z; // taking the drift away also makes the wave a little bigger: undo that
  return { rate: +rate.toFixed(2), wide: Math.round((Math.SQRT2 * Math.sqrt(p) * 100) / gain) }; // wide: cents either side
}
const BIN = 5; // cents
// add one flight to everything we know about this voice
export function keep(id, song, res) {
  const sung = res.sung || []; if (!sung.length) return null; S.notes ||= {}; S.jumps ||= {}; S.hist ||= {}; S.hist0 ||= {}; S.flights ||= [];
  const all = []; let sec0 = Object.values(S.hist0).reduce((a, b) => a + b, 0);
  for (const n of sung) {
    const c = Math.max(-100, Math.min(100, n.off * 100)), q = (S.notes[n.m] ||= [0, 0, 0]); q[0] += n.sec; q[1] += Math.min(1, n.abs) * 100 * n.sec; q[2] += c * n.sec;
    if (n.jump) { const j = (S.jumps[Math.max(-12, Math.min(12, n.jump))] ||= [0, 0, 0, 0]); j[0]++; j[1] += c; j[2] += Math.abs(c); j[3] += n.got ?? 0.6; }
    for (const d of n.dev) { if (Math.abs(d) > 100) continue; all.push(d); const b = Math.round(d / BIN) * BIN; S.hist[b] = +((S.hist[b] || 0) + 0.05).toFixed(2); if (sec0 < 90) { S.hist0[b] = +((S.hist0[b] || 0) + 0.05).toFixed(2); sec0 += 0.05; } }
  }
  const good = sung.filter((n) => n.abs < 0.6 && n.sec > 0.25), lo = Math.min(...good.map((n) => n.m)), hi = Math.max(...good.map((n) => n.m)); const L = (res.loud || []).filter((x) => x > 0.002).sort((a, b) => a - b);
  const f = { id, song: song.id, at: today(), t: Date.now(), acc: +res.acc.toFixed(3), miss: Math.round(median(all.map(Math.abs)) ?? 0), bias: Math.round(median(all) ?? 0), land: res.skill?.agi, ste: res.skill?.ste, bre: res.skill?.bre && +res.skill.bre.toFixed(1), vr: median((res.vibs || []).map((v) => v.rate)), ve: median((res.vibs || []).map((v) => v.wide)), dyn: L.length > 60 ? Math.round(20 * Math.log10(L[Math.floor(L.length * 0.95)] / L[Math.floor(L.length * 0.08)])) : undefined, sec: Math.round(sung.reduce((a, n) => a + n.sec, 0)) };
  if (good.length) { f.lo = lo; f.hi = hi; const d = day(); d.lo = Math.min(d.lo ?? 99, lo); d.hi = Math.max(d.hi ?? 0, hi); if (S.range) { S.range.lo = Math.min(S.range.lo, lo); S.range.hi = Math.max(S.range.hi, hi); } }
  S.flights.unshift(f); const gone = S.flights.splice(60); save(); return { f, gone };
}
// one line for each flight, for people who like their own spreadsheets
export function csv(flights, title) { const h = ['date', 'song', 'in_tune', 'typical_miss_cents', 'bias_cents', 'landing_s', 'drift_cents', 'longest_breath_s', 'vibrato_hz', 'vibrato_cents', 'dynamics_db', 'lowest_midi', 'highest_midi', 'seconds_sung']; return [h.join(','), ...flights.map((f) => [f.at, `"${title(f.song)}"`, f.acc, f.miss, f.bias, f.land ?? '', f.ste !== undefined ? Math.round(f.ste * 100) : '', f.bre ?? '', f.vr ?? '', f.ve ?? '', f.dyn ?? '', f.lo ?? '', f.hi ?? '', f.sec].join(','))].join('\n'); }
// the harmonics in a recording: loudness for each moment (column) and pitch height (row, low at the bottom)
export function spectrum(pcm, sr, cols, rows, lo = 90, hi = 6000) {
  const N = 2048, re = new Float32Array(N), im = new Float32Array(N), win = Float32Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N)), out = new Float32Array(cols * rows); let top = -200, body = 0, ring = 0;
  const step = Math.max(1, (pcm.length - N) / cols);
  for (let c = 0; c < cols; c++) {
    const o = Math.floor(c * step); for (let i = 0; i < N; i++) { re[i] = (pcm[o + i] || 0) * win[i]; im[i] = 0; } fft(re, im); const P = new Float32Array(N / 2); for (let i = 1; i < N / 2; i++) { P[i] = re[i] * re[i] + im[i] * im[i]; const f = (i * sr) / N; if (f < 2000) body += P[i]; else if (f > 2400 && f < 3600) ring += P[i]; }
    for (let r = 0; r < rows; r++) { const f0 = lo * Math.pow(hi / lo, r / rows), f1 = lo * Math.pow(hi / lo, (r + 1) / rows), a = (f0 * N) / sr, b = (f1 * N) / sr; let m = 0; if (b - a < 1.5) { const x = (a + b) / 2, i = Math.floor(x), q = x - i; m = P[i] * (1 - q) + P[i + 1] * q; } else for (let i = Math.floor(a); i <= b; i++) m = Math.max(m, P[i]); const v = 10 * Math.log10(m + 1e-9); out[c * rows + r] = v; if (v > top) top = v; }
  }
  return { out, top, ring: 10 * Math.log10((ring + 1e-9) / (body + 1e-9)), lo, hi };
}
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } } for (let l = 2; l <= n; l <<= 1) { const a = (-2 * Math.PI) / l, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < n; i += l) { let cr = 1, ci = 0; for (let k = 0; k < l / 2; k++) { const p = i + k, q = p + l / 2, xr = re[q] * cr - im[q] * ci, xi = re[q] * ci + im[q] * cr; re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } } }
