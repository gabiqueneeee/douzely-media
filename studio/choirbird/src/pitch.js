// Finds the note in a voice. Works on small pieces of sound as they arrive, on the phone itself.
// Method: YIN on a lowered sample rate for speed, then a fine search at the full rate for accuracy.
export class PitchTracker {
  constructor(sr, { hop = 0.0107, fmin = 62, fmax = 1250 } = {}) {
    this.sr = sr;
    this.D = Math.max(1, Math.round(sr / 12000));
    this.lsr = sr / this.D;
    this.W = Math.round(this.lsr * 0.034);
    this.tmax = Math.ceil(this.lsr / fmin) + 2;
    this.tmin = Math.max(3, Math.floor(this.lsr / fmax));
    this.need = (this.W + this.tmax + 2) * this.D;
    this.hop = Math.round((hop * sr) / this.D) * this.D;
    const N = 8 * this.D + 1;
    this.fir = new Float32Array(N);
    let s = 0;
    for (let i = 0; i < N; i++) {
      const x = i - (N - 1) / 2, fc = 0.42 / this.D;
      const si = x === 0 ? 2 * fc : Math.sin(2 * Math.PI * fc * x) / (Math.PI * x);
      this.fir[i] = si * (0.54 - 0.46 * Math.cos((2 * Math.PI * i) / (N - 1)));
      s += this.fir[i];
    }
    for (let i = 0; i < N; i++) this.fir[i] /= s;
    this.buf = new Float32Array(this.need + N + this.hop * 4 + 8192);
    this.n = 0;
    this.pos = 0; // samples consumed so far
    this.d = new Float32Array(this.tmax + 1);
    this.c = new Float32Array(this.tmax + 1);
    this.lo = new Float32Array(this.W + this.tmax + 2);
    this.floor = 0.002;
    this.last = 0;
    this.stable = 0;
  }
  push(chunk, onFrame) {
    let o = 0;
    while (o < chunk.length) {
      const k = Math.min(chunk.length - o, this.buf.length - this.n);
      this.buf.set(chunk.subarray(o, o + k), this.n);
      this.n += k; o += k;
      const N = this.fir.length;
      while (this.n >= this.need + N) {
        onFrame(this.frame());
        this.buf.copyWithin(0, this.hop, this.n);
        this.n -= this.hop;
        this.pos += this.hop;
      }
    }
  }
  frame() {
    const { D, W, tmax, tmin, fir, buf, lo, d, c, sr } = this;
    const N = fir.length, half = (N - 1) / 2;
    let e = 0, mean = 0;
    for (let i = 0; i < lo.length; i++) {
      let a = 0; const p = i * D;
      for (let k = 0; k < N; k++) a += fir[k] * buf[p + k];
      lo[i] = a; mean += a;
    }
    mean /= lo.length;
    for (let i = 0; i < lo.length; i++) { lo[i] -= mean; e += lo[i] * lo[i]; }
    const rms = Math.sqrt(e / lo.length);
    this.floor = rms < this.floor ? this.floor * 0.9 + rms * 0.1 : Math.min(this.floor * 1.0012, 0.02);
    const t = (this.pos + half + (lo.length * D) / 2) / sr;
    const quiet = rms < Math.max(0.0035, this.floor * 2.2);
    if (quiet) { this.last = 0; this.stable = 0; return { t, f0: 0, clear: 0, rms }; }
    let run = 0;
    c[0] = 1;
    for (let tau = 1; tau <= tmax; tau++) {
      let s = 0;
      for (let j = 0; j < W; j++) { const x = lo[j] - lo[j + tau]; s += x * x; }
      d[tau] = s; run += s;
      c[tau] = run > 0 ? (s * tau) / run : 1;
    }
    let best = -1;
    for (let tau = tmin; tau < tmax; tau++) {
      if (c[tau] < 0.13 && c[tau] <= c[tau + 1]) { best = tau; break; }
    }
    if (best < 0) {
      let m = 0.42;
      for (let tau = tmin; tau < tmax; tau++) if (c[tau] < m) { m = c[tau]; best = tau; }
    }
    if (best < 0) { this.stable = 0; return { t, f0: 0, clear: 0, rms }; }
    // Octave guard: if the voice was steady and the new reading jumps an octave, check the old note first.
    if (this.last && this.stable > 4) {
      const r = best / (this.lsr / this.last);
      if (Math.abs(r - 0.5) < 0.05 || Math.abs(r - 2) < 0.12 || Math.abs(r - 3) < 0.15) {
        const o = Math.round(this.lsr / this.last);
        let q = o;
        for (let tau = Math.max(tmin, o - 2); tau <= Math.min(tmax - 1, o + 2); tau++) if (c[tau] < c[q]) q = tau;
        if (c[q] < c[best] + 0.12) best = q;
      }
    }
    const clear = 1 - c[best];
    // Fine search on the untouched sound.
    const WF = W * D, base = half;
    const a = Math.max(2, (best - 1) * D), b = (best + 1) * D;
    let bt = a, bv = Infinity; const v = [];
    for (let tau = a; tau <= b; tau++) {
      let s = 0;
      for (let j = 0; j < WF; j += 2) { const x = buf[base + j] - buf[base + j + tau]; s += x * x; }
      v.push(s);
      if (s < bv) { bv = s; bt = tau; }
    }
    const i = bt - a;
    let p = bt;
    if (i > 0 && i < v.length - 1) {
      const den = v[i - 1] - 2 * v[i] + v[i + 1];
      if (den > 0) p = bt + (0.5 * (v[i - 1] - v[i + 1])) / den;
    }
    const f0 = sr / p;
    if (this.last && Math.abs(Math.log2(f0 / this.last)) < 0.06) this.stable++; else this.stable = 0;
    this.last = f0;
    return { t, f0, clear, rms };
  }
}
export const midi = (f) => 69 + 12 * Math.log2(f / 440);
export const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
export const name = (m) => { const r = Math.round(m); return NAMES[((r % 12) + 12) % 12] + (Math.floor(r / 12) - 1); };
