// The choir behind you: recorded choir singers, one recording every two half steps, played by section.
// Recordings: FluidR3 GM by Frank Wen, "Choir Aahs" and "Voice Oohs" (MIT licence, see voice/licence.html).
const SLOT = 3.1, HEAD = 0.2; // seconds per note, and from the tick to the first note
export const AAH = Array.from({ length: 24 }, (_, i) => 37 + i * 2), OOH = [45, 49, 53, 57, 61, 65, 69, 73, 77];
export function openBank(pcm, sr) {
  let t = 0; while (t < sr && Math.abs(pcm[t]) < 0.25) t++; const at = (i) => Math.round(t + (HEAD + i * SLOT) * sr);
  const cut = (list, o) => list.map((m, i) => ({ m, x: pcm.subarray(at(o + i), at(o + i) + Math.floor((SLOT - 0.08) * sr)) }));
  return { bank: 1, sr, aah: cut(AAH, 0), ooh: cut(OOH, AAH.length) };
}
const rnd = (seed) => { let s = (seed * 9301 + 49297) >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
// Each section is three small groups. Each group borrows its sound from a different recording near the note, starts a little apart and drifts a little, as people do.
export function singBank(mat, notes, voice = {}, total) {
  const { sr } = mat, { seed = 1, late = 0, detune = 0, attack = 0.07, release = 0.2, vowel = 'aah', groups = 3 } = voice; const end = total || Math.max(...notes.map((n) => n.t + n.d)) + 0.6, L = Math.ceil(end * sr), out = new Float32Array(L);
  for (let g = 0; g < groups; g++) {
    const R = rnd(seed * 13 + g * 101), set = mat[vowel], lean = [0, 2, -2, 4][g] * (seed % 2 ? 1 : -1), cents = (R() - 0.5) * 0.13 + detune * 0.7, amp = [1, 0.8, 0.8, 0.6][g] / Math.sqrt(groups) , w1 = 0.13 + R() * 0.2, w2 = 0.5 + R() * 0.4, p1 = R() * 6.28, p2 = R() * 6.28;
    notes.forEach((n, ni) => {
      const prev = notes[ni - 1], next = notes[ni + 1], joinIn = prev && n.t - (prev.t + prev.d) < 0.06, joinOut = next && next.t - (n.t + n.d) < 0.06, same = joinIn && prev.m === n.m;
      let s = set[0]; for (const q of set) if (Math.abs(q.m - n.m - lean) < Math.abs(s.m - n.m - lean)) s = q;
      const step = 2 ** ((n.m - s.m) / 12), len = s.x.length, skip = joinIn ? (same ? 0.05 : 0.16) + R() * 0.05 : 0.01; // a joined note begins inside the sound, not with a new breath
      const t0 = n.t + late + (R() - 0.35) * (joinIn ? 0.03 : 0.045) + g * 0.006, inn = joinIn ? (same ? 0.05 : 0.075) : attack + 0.03 + R() * 0.03, tail = joinOut ? 0.09 : release + 0.12 + R() * 0.08, t1 = n.t + n.d + (joinOut ? 0.05 : 0), T1 = t1 + tail;
      const a = Math.max(0, Math.round(t0 * sr)), b = Math.min(L, Math.round(T1 * sr)), lo = 0.9 * sr, hi = len - 4, X = 0.45 * sr; let q = skip * sr, q2 = -1; const v = (n.v ?? 1) * amp, long = Math.min(1, n.d / 1.6);
      for (let i = a; i < b; i++) {
        const t = i / sr, u = t - t0, r = step * (1 + 0.0578 * (cents + 0.035 * Math.sin(6.28 * w1 * t + p1) + 0.02 * Math.sin(6.28 * w2 * t + p2) - (joinIn ? 0 : 0.28 * Math.exp(-u / 0.05))));
        let y; { const k = q | 0, f = q - k; y = s.x[k] * (1 - f) + s.x[k + 1] * f; } q += r;
        if (q > hi - X && q2 < 0) q2 = lo + R() * 0.2 * sr; // long notes: slide into an earlier stretch of the same recording
        if (q2 >= 0) { const m = Math.min(1, (q - (hi - X)) / X), k = q2 | 0, f = q2 - k; y = y * Math.cos(m * 1.5708) + (s.x[k] * (1 - f) + s.x[k + 1] * f) * Math.sin(m * 1.5708); q2 += r; if (m >= 1 || q >= hi) { q = q2; q2 = -1; } }
        let e = u < inn ? Math.sin((Math.max(0, u) / inn) * 1.5708) : 1; const left = T1 - t; if (left < tail) e *= joinOut ? Math.sin((left / tail) * 1.5708) : Math.pow(left / tail, 1.5);
        if (same && u < 0.12) e *= 0.55 + 0.45 * (u / 0.12);
        e *= 1 - 0.16 * long + 0.22 * long * Math.sin(Math.min(1, u / Math.max(0.1, n.d)) * 3.14); // a held note swells and settles
        out[i] += y * e * v;
      }
    });
  }
  return out;
}
