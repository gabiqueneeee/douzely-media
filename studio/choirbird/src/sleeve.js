// Each song has a record sleeve. When you finish it, the sleeve carries your name and the date.
import { WORLDS, RIBBON, PITCH } from './worlds.js';
import { placeOf } from './map.js';
// a gold record: the same picture, printed in gold
const GOLD = { sky: ['#6e4308', '#94600d', '#b98016', '#d9a227', '#eec352', '#f8dd8c'], sun: ['#fffbe0', '#ffe99a', '#e8b32a', '#a86c10'], strata: ['#5a3506', '#8a5a0c', '#bd8518', '#e3b23a'], shade: '#3a2004', water: ['#4a2b06', '#f6d774'], ink: '#331a03', paper: '#fff8dc' };
const hash = (s) => { let h = 7; for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h; };
export const worldFor = (id) => placeOf[id]?.w ?? hash(id) % 4;
export function birdPath(g, x, y, s, a, flap, c, ink, paper) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  const wing = (d, cs) => { cs.forEach((q, i) => { const k = 1 - i * 0.2; g.fillStyle = q; g.beginPath(); g.moveTo(0.3 * k, 0); g.quadraticCurveTo(0.12, d * 0.75 * k, -0.35 - 0.25 * (1 - k), d * 1.35 * k); g.quadraticCurveTo(-0.6, d * 0.5 * k, -0.42 * k, 0); g.fill(); }); };
  wing(-flap * 0.85, [ink, RIBBON[2], paper]);
  g.fillStyle = c; g.beginPath(); g.moveTo(1.02, -0.04); g.quadraticCurveTo(0.8, -0.24, 0.5, -0.13); g.quadraticCurveTo(0, -0.2, -0.8, 0.02); g.lineTo(-1.35, -0.1); g.lineTo(-1.2, 0.06); g.lineTo(-1.35, 0.2); g.quadraticCurveTo(-0.3, 0.28, 0.45, 0.16); g.quadraticCurveTo(0.8, 0.12, 1.02, -0.04); g.fill();
  g.fillStyle = RIBBON[1]; g.beginPath(); g.moveTo(0.94, -0.12); g.lineTo(1.25, -0.02); g.lineTo(0.94, 0.03); g.fill();
  g.fillStyle = ink; g.beginPath(); g.arc(0.76, -0.09, 0.035, 0, 7); g.fill();
  wing(flap, [ink, RIBBON[2], RIBBON[1], paper, c]); g.restore();
}
export function art(g, S, id, { birds = 3, w = WORLDS[worldFor(id)] } = {}) {
  const h = hash(id), r = (n, m) => ((h >>> n) % 1000) / 1000 * m; g.save(); g.beginPath(); g.rect(0, 0, S, S); g.clip();
  w.sky.forEach((c, i) => { g.fillStyle = c; g.beginPath(); const y = S * (i * 0.125 - 0.02); g.moveTo(0, y); g.bezierCurveTo(S * 0.35, y - S * 0.04, S * 0.65, y + S * 0.05, S, y); g.lineTo(S, S); g.lineTo(0, S); g.fill(); });
  const sx = S * (0.32 + r(3, 0.4)), sy = S * (0.53 + r(6, 0.06)), R = S * (0.105 + r(9, 0.02)); [[2.5, w.sun[3]], [2.2, w.sky[3]], [1.98, w.sun[2]], [1.6, w.sky[4]], [1.42, w.sun[1]], [1, w.sun[0]]].forEach(([k, c]) => { g.fillStyle = c; g.beginPath(); g.arc(sx, sy, R * k, 0, 7); g.fill(); });
  for (let k = 0; k < 4; k++) { const y0 = S * (0.56 + k * 0.075), a = S * (0.10 - k * 0.012), f = 1.3 + r(k * 4 + 2, 1.6), ph = r(k * 3 + 5, 6); for (let b = 0; b < 3; b++) { g.fillStyle = [w.strata[(3 - k + 4 + b) % 4], w.strata[(2 - k + 4 + b) % 4], k > 1 ? w.shade : w.strata[(1 - k + 8) % 4]][b]; g.beginPath(); g.moveTo(0, S); for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(u * S, y0 + b * S * 0.03 - a * Math.pow(Math.abs(Math.sin(u * 3.14 * f + ph)), 1.5)); } g.lineTo(S, S); g.fill(); } }
  g.fillStyle = w.water[0]; g.beginPath(); g.moveTo(0, S * 0.87); g.quadraticCurveTo(S * 0.5, S * 0.83, S, S * 0.88); g.lineTo(S, S); g.lineTo(0, S); g.fill();
  const bx = S * (0.55 + r(11, 0.16)), by = S * (0.43 + r(13, 0.08)), sc = S * 0.12; 
  RIBBON.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = S * 0.0155; g.beginPath(); const o = (i - 2) * S * 0.0148; g.moveTo(-S * 0.02, S * 0.62 + o); g.bezierCurveTo(S * 0.18, S * 0.74 + o, S * 0.26, by + S * 0.1 + o, bx - sc * 0.9, by + S * 0.012 + o); g.stroke(); });
  for (let i = birds - 1; i >= 1; i--) birdPath(g, bx + S * (i % 2 ? 0.17 : -0.23) * (1 + i * 0.12), by - S * (0.02 + (i % 3) * 0.05) * (i % 2 ? 1 : 0.8), sc * (0.52 - i * 0.02), -0.12, i % 2 ? 0.9 : -0.7, PITCH[(i * 2 + (h % 3)) % 7], w.ink, w.paper);
  birdPath(g, bx, by, sc, -0.16, 1, PITCH[3], w.ink, w.paper); g.restore();
}
export function lines(g, t, max) { const o = []; let l = ''; for (const q of t.split(' ')) { const n = l ? l + ' ' + q : q; if (g.measureText(n).width > max && l) { o.push(l); l = q; } else l = n; } o.push(l); return o; }
export function sleeve(S, song, o = {}) {
  const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); const w = o.gold ? GOLD : WORLDS[o.world ?? worldFor(song.id)]; art(g, S, song.id, { w, birds: o.birds ?? 3 });
  g.fillStyle = w.paper; g.textBaseline = 'alphabetic'; let fs = S * 0.118; g.font = `${fs}px Caprasimo`; let L = lines(g, song.title, S * 0.86); if (L.length > 1) { fs *= 0.86; g.font = `${fs}px Caprasimo`; L = lines(g, song.title, S * 0.86); } if (L.length > 2) { fs *= 0.8; g.font = `${fs}px Caprasimo`; L = lines(g, song.title, S * 0.86); }
  const top = S * 0.065 + fs * 0.78; L.forEach((t, i) => { g.lineWidth = fs * 0.16; g.strokeStyle = w.ink; g.lineJoin = 'round'; if (o.line) g.strokeText(t, S * 0.065, top + i * fs); g.fillStyle = w.paper; g.fillText(t, S * 0.065, top + i * fs * 0.98); });
  if (o.foot) { g.font = `600 ${S * 0.034}px "Hanken Grotesk Variable"`; g.fillStyle = w.paper; g.fillText(o.foot, S * 0.065, S * 0.945); if (o.foot2) { g.textAlign = 'right'; g.fillText(o.foot2, S * 0.935, S * 0.945); } }
  return c;
}
