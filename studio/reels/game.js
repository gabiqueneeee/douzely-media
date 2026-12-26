// Real Choirbird pictures under a script: the bird follows the voice in T.pitch
import { World, pathX } from '../choirbird/src/world.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const SHOTS = { side: { yaw: 0.78, back: 12.6, up: 2.8, ahead: 3.0, fov: 46, lift: 1.1, sunUp: 96, sun: -0.4, ease: 2 }, behind: { yaw: 0.3, back: 12.5, up: 3.2, ahead: 5.2, fov: 48, lift: 1.6, sunUp: 110, sun: -0.2, ease: 2 }, close: { yaw: 0.95, back: 8.2, up: 1.6, ahead: 1.2, fov: 44, lift: 0.6, sunUp: 90, sun: -0.5, ease: 2 }, front: { yaw: 0.16, back: 4.6, up: 0.6, ahead: 0, fov: 40, lift: -0.1, sunUp: 96, sun: -0.4, ease: 7 } };
export function game(canvas, S, T) {
  const g = S.game || {}, w = new World(canvas, { preserve: true }); const [CW, CH] = S.size || [1080, 1920]; if (S.size) { canvas.width = CW; canvas.height = CH; canvas.style.cssText = `width:${CW}px;height:${CH}px`; document.body.style.cssText = `width:${CW}px;height:${CH}px`; } w.resize(CW, CH, 1); w.edge.forEach((e) => e.uniforms.uO.value.set((e.o[0] * 6.4) / CW, (e.o[1] * 6.4) / CH)); w.setWorld(g.world || 0, true);
  const P = T.pitch, on = P.filter((x) => x), mid = on.slice().sort((a, b) => a - b)[on.length >> 1] || 55; w.base = mid; w.pad = g.pad ?? 0.05; w.side = g.side ?? 170; w.sd = w.side; w.tail = 1; const V = g.speed || 9; w.speed = V; w.y = P[0] ? w.yOf(P[0]) : -1; w.z = -40; const z0 = w.z; let shot = g.shot || 'side'; Object.assign(w.shot, SHOTS[shot]); Object.assign(w.cur, SHOTS[shot]);
  const f = w.flock; for (let i = 1; i < 25; i++) f[i].on = 0; let ly = 0;
  // rings to fly through, placed where the voice will be
  const rings = []; if (g.rings !== false) for (let t = g.first || 1.1; t < P.length / 30; t += g.every || 1.05) { const m = P[Math.round(t * 30)]; if (m) rings.push({ t, y: w.yOf(m), z: z0 - t * V, gone: 0, c: cl((m - mid + 8) / 16) }); }
  let z = 0; const jobs = (g.do || []).map((x) => ({ ...x }));
  return (i, t) => {
    const dt = 1 / 30, m = P[i], y = m ? w.yOf(m) : ly * 0.97 + Math.sin(t * 1.8) * 0.02; ly = y; const hush = g.hush !== undefined && t > g.hush; if (!hush) w.speed = V; else w.speed += (0.6 - w.speed) * 0.08;
    for (const j of jobs) if (!j.done && t >= j.at) { j.done = 1; if (j.shot) Object.assign(w.shot, SHOTS[j.shot]); if (j.cut) Object.assign(w.cur, SHOTS[j.cut]), Object.assign(w.shot, SHOTS[j.cut]), (w.side = w.sd = j.cut === "front" ? 330 : 170); if (j.shake) w.hit = 1; if (j.spin) w.spin(0); if (j.choir) for (let k = 1; k < 8; k++) { f[k].on = 1; f[k].fresh = 1; f[k].want = 1; w.show = 1; } if (j.burst) w.burst(j.burst); if (j.turn !== undefined) w.turnTo = j.turn; }
    f[0].turn = (f[0].turn || 0) + ((w.turnTo || 0) - (f[0].turn || 0)) * 0.16;
    rings.forEach((r, k) => { if (!r.hit && t >= r.t) { r.hit = 1; w.burst(12, r.y); w.wave(r.y, r.c, 0.8); } if (r.hit) r.gone = Math.min(1, r.gone + dt * 3); if (k < z + 8) w.setGate(k % 8, pathX(r.z), r.y, r.z, 1.5, r.c, r.gone); if (r.hit && r.gone >= 1 && k === z) z++; });
    w.step(dt, { y, level: m ? 0.7 : 0.05, ribbon: m ? 1 : 0, stripes: Math.min(5, 1 + Math.floor(t * 0.9)), stiff: 9, eye: y * 0.6 + 0.3, rays: t > 3 && !hush ? 1 : 0 }); w.render();
  };
}
