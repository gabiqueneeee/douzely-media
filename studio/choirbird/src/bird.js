// One bird model holds every crest and tail; each bird shows only its own.
import * as THREE from 'three';
export function birdGeometry() {
  const P = [], C = [], W = [], K = [];
  let part = 0;
  const tri = (a, b, c, k, w = [0, 0, 0]) => { P.push(...a, ...b, ...c); C.push(k, k, k); W.push(...w); K.push(part, part, part); };
  const quad = (a, b, c, d, k, w) => { tri(a, b, c, k, w && [w[0], w[1], w[2]]); tri(a, c, d, k, w && [w[0], w[2], w[3]]); };
  // colours: 0 body, 1 belly, 2 pattern one, 3 pattern two, 4 pattern three, 5 beak, 6 ink, 7 paper
  const rings = [[-1.36, 0.03, 0.09], [-1.24, 0.15, 0.125], [-1.05, 0.215, 0.14], [-0.84, 0.225, 0.11], [-0.62, 0.255, 0.05], [-0.3, 0.31, -0.01], [0.05, 0.3, -0.03], [0.42, 0.235, -0.01], [0.78, 0.14, 0.02], [1.02, 0.07, 0.035]];
  const N = 12, pt = (r, i) => { const a = (i / N) * Math.PI * 2; return [Math.sin(a) * r[1], Math.cos(a) * r[1] * (Math.cos(a) < 0 ? 1.02 : 0.9) + r[2], r[0]]; };
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < N; i++) {
    const under = i >= 4 && i <= 7, collar = j === 4, cap = j <= 2 && (i <= 2 || i >= 9);
    quad(pt(rings[j], i), pt(rings[j + 1], i), pt(rings[j + 1], i + 1), pt(rings[j], i + 1), collar ? 2 : under ? 1 : cap ? 3 : 0);
  }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283, b = ((i + 1) / 6) * 6.283, q = (x) => [Math.sin(x) * 0.075, Math.cos(x) * 0.07 + 0.1, -1.29]; tri(q(a), [0, 0.02, -1.72], q(b), 5); }
  for (const s of [-1, 1]) {
    const eye = (r, k, o) => { const e = [s * (0.196 + o), 0.185, -1.09]; for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283, b = ((i + 1) / 9) * 6.283; tri(e, [e[0] - s * 0.012, e[1] + Math.cos(a) * r, e[2] + Math.sin(a) * r], [e[0] - s * 0.012, e[1] + Math.cos(b) * r, e[2] + Math.sin(b) * r], k); } };
    eye(0.082, 7, 0); eye(0.048, 6, 0.012);
  }
  // wings: a curved front edge, stripes along the wing, and loose feathers at the back and the tip
  const ns = 9, S = []; for (let i = 0; i <= ns; i++) { const u = i / ns, x = 0.17 + u * 2.25; S.push([x, -0.62 - 0.16 * Math.sin(u * 2.6) + Math.pow(u, 2.6) * 0.72, 0.38 - 0.10 * Math.sin(u * 3) + Math.pow(u, 3) * 0.42]); }
  const cuts = [0, 0.07, 0.36, 0.52, 0.66, 0.8], ck = [6, 0, 2, 3, 4];
  for (const s of [-1, 1]) {
    const f = (q, u) => [s * q[0], 0.07 + 0.075 * Math.sin(Math.pow(u, 0.7) * 3.14) * (1 - q[0] * 0.18), q[1] + (q[2] - q[1]) * u];
    for (let j = 0; j < ns; j++) {
      const a = S[j], b = S[j + 1], w = [s * a[0], s * a[0], s * b[0], s * b[0]];
      for (let k = 0; k < 5; k++) quad(f(a, cuts[k]), f(a, cuts[k + 1]), f(b, cuts[k + 1]), f(b, cuts[k]), ck[k], w);
      // one feather per station
      const A = f(a, 0.8), B = f(b, 0.8), mx = (a[0] + b[0]) / 2, len = 0.30 + 0.12 * (j / ns), tip = [s * (mx + 0.05 + j * 0.012), 0.05, (A[2] + B[2]) / 2 + len], m1 = [s * (a[0] + 0.02), 0.055, A[2] + len * 0.72], m2 = [s * (b[0] - 0.01 + j * 0.012), 0.055, B[2] + len * 0.72], wm = s * mx;
      tri(A, m1, B, 7, [w[0], w[0], w[2]]); tri(m1, m2, B, 7, [w[0], w[2], w[2]]); tri(m1, tip, m2, 6, [w[0], wm, w[2]]);
    }
    // finger feathers
    const e = S[ns]; for (let i = 0; i < 5; i++) { const u0 = i / 5, u1 = (i + 1) / 5, ang = -0.05 + i * 0.30, L = 0.98 - i * 0.11; const R0 = f(e, u0 * 0.8), R1 = f(e, u1 * 0.8), dx = Math.cos(ang) * L, dz = Math.sin(ang) * L + 0.22, tip = [R0[0] + s * dx, 0.05, (R0[2] + R1[2]) / 2 + dz], g0 = [R0[0] + s * dx * 0.62, 0.06, R0[2] + dz * 0.52], g1 = [R1[0] + s * dx * 0.62, 0.06, R1[2] + dz * 0.60]; const wv = (q) => s * Math.abs(q[0]); quad(R0, g0, g1, R1, [2, 3, 4, 7, 0][i], [wv(R0), wv(g0), wv(g1), wv(R1)]); tri(g0, tip, g1, 6, [wv(g0), wv(tip), wv(g1)]); }
  }
  // tails: 1 fan, 2 two long streamers, 3 a fork
  part = 1; for (let i = 0; i < 7; i++) { const a = (i - 3.5) * 0.16, b = (i - 2.5) * 0.16; for (const [r0, r1, k] of [[0, 0.42, 0], [0.42, 0.62, 2], [0.62, 0.8, 3], [0.8, 0.95, 4]]) { const q = (r, an) => [Math.sin(an) * (0.05 + r), 0.045, 0.86 + Math.cos(an) * r]; quad(q(r0, a), q(r1, a), q(r1, b), q(r0, b), k); if (r1 === 0.95) tri(q(0.95, a), q(1.08, (a + b) / 2), q(0.95, b), 6); } }
  part = 2; for (const s of [-1, 1]) { let p0 = [s * 0.05, 0.04, 0.86]; for (let i = 0; i < 9; i++) { const u = (i + 1) / 9, p1 = [s * (0.05 + 0.42 * Math.pow(u, 1.6)), 0.04 + 0.12 * Math.sin(u * 3.1), 0.86 + u * 2.15], wd = i === 8 ? 0.16 : 0.055, w0 = i === 8 ? 0.055 : 0.055; quad([p0[0] - w0, p0[1], p0[2]], [p1[0] - wd, p1[1], p1[2]], [p1[0] + wd, p1[1], p1[2]], [p0[0] + w0, p0[1], p0[2]], [0, 0, 2, 0, 3, 0, 2, 3, 4][i]); p0 = p1; } tri([p0[0] - 0.16, p0[1], p0[2]], [p0[0], p0[1], p0[2] + 0.2], [p0[0] + 0.16, p0[1], p0[2]], 6); }
  part = 3; for (const s of [-1, 1]) { const a = [s * 0.02, 0.045, 0.86], b = [s * 0.13, 0.045, 0.86]; const q = (u, e) => [s * ((e ? 0.13 : 0.02) + u * (e ? 0.62 : 0.42)), 0.045, 0.86 + u * (e ? 1.42 : 0.98)]; const c = [0, 0.35, 0.55, 0.75, 1]; for (let i = 0; i < 4; i++) quad(q(c[i], 0), q(c[i + 1], 0), q(c[i + 1], 1), q(c[i], 1), [0, 2, 3, 6][i]); }
  // crests: 11 three spikes, 12 one long curl, 13 a round crown
  part = 11; for (let i = 0; i < 3; i++) { const z = -1.12 + i * 0.15, h = 0.36 - i * 0.05; for (const s of [-1, 1]) tri([s * 0.05, 0.32, z - 0.05], [0, 0.32 + h, z + 0.22], [0, 0.31, z + 0.1], i % 2 ? 2 : 4); tri([-0.05, 0.32, z - 0.05], [0.05, 0.32, z - 0.05], [0, 0.32 + h, z + 0.22], i % 2 ? 2 : 4); }
  part = 12; { let p0 = [0, 0.31, -1.05]; for (let i = 0; i < 8; i++) { const u = (i + 1) / 8, an = -0.3 + u * 3.6, p1 = [0, 0.33 + 0.42 * Math.sin(Math.min(1.9, u * 2.2)) + (u > 0.75 ? -0.1 * (u - 0.75) * 4 : 0), -1.05 + u * 0.82]; const h = 0.045 + (i === 7 ? 0.05 : 0); quad([p0[0], p0[1] - 0.045, p0[2]], [p1[0], p1[1] - h, p1[2]], [p1[0], p1[1] + h, p1[2]], [p0[0], p0[1] + 0.045, p0[2]], i > 5 ? 4 : 2); p0 = p1; } }
  part = 13; for (let i = 0; i < 5; i++) { const a = -1.1 + i * 0.55, x = Math.sin(a) * 0.13, y = 0.3 + Math.cos(a) * 0.05; const t = [Math.sin(a) * 0.36, 0.3 + Math.cos(a) * 0.36, -0.98]; tri([x - 0.02, y, -1.06], t, [x + 0.02, y, -1.0], 2); for (let j = 0; j < 6; j++) { const q = (n) => [t[0] + Math.sin((n / 6) * 6.283) * 0.065, t[1] + Math.cos((n / 6) * 6.283) * 0.065, t[2]]; tri(t, q(j), q(j + 1), 4); } }
  const g = new THREE.BufferGeometry(), put = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
  put('position', P, 3); put('aC', C, 1); put('aW', W, 1); put('aK', K, 1); return g;
}
