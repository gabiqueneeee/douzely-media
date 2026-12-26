// BestBits: "Minute forty"
import { cl, lerp, at, ease, out, pop, drop, rnd, g, T, R, P, O, bg, person, bubble, scissors, captions, endCard } from '../kit.js';
export const SECONDS = 18; const F = 'Unb', Y = '#ffd60a', K = '#111', X = '#ff5a4e';
const WHO = [['short', '#f2c49b', '#3a2417', '#2f6fed'], ['long', '#c98d5e', '#1c1210', '#e0447c'], ['bald', '#f4cfae', '#7a5a3a', '#1f9c70'], ['bun', '#f4cfae', '#bdbbb6', '#8d5bd0'], ['short', '#8f5b3a', '#120c0a', '#f08a24'], ['long', '#f6d8bd', '#c06a2a', '#2f6fed']];
const POS = [[190, 1290], [400, 1270], [612, 1290], [820, 1275], [300, 1520], [712, 1520]];
export function make(canvas, cap, st) {
  canvas.style.display = 'none'; const say = captions(cap, 'font:800 60px/1.15 Unb;color:#111;letter-spacing:-2.4px');
  const clock = (s) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(Math.floor(s) % 60).padStart(2, '0')}`; const gone = [3.0, 2.2, 3.5, 99, 2.7, 3.9];
  return (i) => { const t = i / 30; let h = bg(Y); const talk = Math.abs(Math.sin(t * 9)) * (0.4 + 0.6 * rnd(Math.floor(t * 7)));
    const sec = t < 4 ? 2400 * ease(t / 4) : t < 7.5 ? 2400 + (t - 4) * 2 : t < 8.75 ? lerp(2407, 4320, ease(at(t, 7.5, 8.6))) : 4320 + (t - 8.75) * 1.2, hot = t > 8.6;
    if (t < 11.1) {
      // the recording slides by
      const off = sec * 0.55; let w = ''; for (let k = 0; k < 47; k++) { const n = Math.floor(off / 23) + k, x = 25 + k * 23 - (off % 23), a = 22 + 150 * rnd(n) * (0.35 + 0.65 * Math.abs(Math.sin(n * 0.21))), good = hot && x > 390 && x < 690; w += R(x - 7, 700 - a / 2, 14, a, 7, good ? X : K); } h += w;
      h += g(540, 700, 1, R(-7, -130, 14, 260, 7, X) + R(-138, -190, 276, 78, 12, X) + T(0, -133, clock(sec), 50, { f: F, w: 800, c: K }));
      // the host: a microphone that never stops
      h += g(540, hot ? 1052 : 1000, (hot ? 0.8 : 1) + 0.02 * talk, P('M0 40V150M-70 150H70', 'none', K, 18) + P('M-92 -40C-92 70 92 70 92 -40', 'none', K, 14) + R(-68, -170, 136, 210, 68, '#fff', K, 11) + P('M-62 -112H62M-66 -80H-40M66 -80H40', 'none', '#cfcfca', 7) + O(-26, -82, 12, K) + O(26, -82, 12, K) + `<ellipse cx="0" cy="-34" rx="26" ry="${(5 + 22 * talk).toFixed(1)}" fill="${K}"/>`, Math.sin(t * 5) * 3);
      const bub = [[0.5, 'So… um…', 235, 900], [1.5, 'yeah, no, totally', 830, 930], [2.6, 'as I said earlier', 240, 950], [3.6, 'anyway, um', 845, 900], [5.2, 'where was I?', 235, 910], [6.4, 'so, yeah', 850, 930]]; for (const [a, q, x, y] of bub) if (t > a && t < a + 1.25) h += g(x, y, pop(at(t, a, a + 0.2)) * (1 - 0.0 * t), bubble(0, 0, 70 + q.length * 20, 84, q, { z: 36 }));
      if (hot && t > 8.95) h += g(540, 838, pop(at(t, 9.0, 9.3)), bubble(0, 0, 730, 112, '…and THAT’S when the goat|got into the lift.', { z: 42, c: '#fff', tail: 60 }));
      WHO.forEach(([style, skin, hair, shirt], k) => { const [x, y] = POS[k], a = gone[k], mum = k === 3, sl = mum ? t > 6.95 : t > a - 1.1, u = mum ? 0 : ease(at(t, a, a + 0.45)); if (u >= 1) return; const nod = sl ? 7 + 4 * Math.sin(t * 2.4 + k) : 0;
        h += g(0, 700 * u, 1, person({ x: lerp(x, mum ? 540 : x, mum ? ease(at(t, 4.1, 4.7)) : 0), y: y + (mum ? 135 * ease(at(t, 4.1, 4.7)) : 0), s: mum ? lerp(0.78, 1.15, ease(at(t, 4.1, 4.7))) : 0.78, style, skin, hair, shirt, eye: sl ? 'closed' : 'open', mouth: sl ? 'o' : mum ? 'smile' : t > a - 1.8 ? 'flat' : 'smile', look: [0, -1], tilt: nod * (k % 2 ? 1 : -1), blush: mum ? 1 : 0 }));
        if (mum && t > 4.5) h += g(800, 1330, pop(at(t, 4.6, 4.9)), R(-112, -52, 224, 104, 20, X, K, 9) + T(0, 21, 'Mum', 58, { f: F, w: 800, c: '#fff' }), 6);
        if (sl && (mum || t < a)) for (let z = 0; z < 3; z++) { const v = (t * 0.7 + z / 3) % 1; h += g((mum ? 640 : x + 50) + v * 60, (mum ? 1210 : y - 130) - v * 120, 0.5 + v, T(0, 0, 'z', 60, { f: F, w: 800 }), 10, 1 - v); } });
    } else {
      // cut it out, put it on a phone, and people come back
      const cut = at(t, 11.1, 11.75), fly = ease(at(t, 11.75, 12.25)), S = 1; for (let k = 0; k < 47; k++) { const x = 25 + k * 23, a = 22 + 150 * rnd(k + 104) * (0.35 + 0.65 * Math.abs(Math.sin((k + 104) * 0.21))), good = x > 390 && x < 690; if (!good) h += `<g opacity="${(1 - fly).toFixed(2)}">${R(x - 7, 700 - a / 2, 14, a, 7, K)}</g>`; }
      const px = 504, py = lerp(700, 850, fly); h += g(px, py, lerp(1, 1, fly), (fly > 0 ? `<g opacity="${fly.toFixed(2)}">` + R(-190, -330, 380, 660, 46, K) + R(-168, -306, 336, 612, 30, X) + '</g>' : '') + Array.from({ length: 13 }, (_, k) => { const a = (30 + 120 * Math.abs(Math.sin(k * 1.3 + (fly > 0.9 ? t * 9 : 0)))) * lerp(1.25, 0.85, fly); return R(-150 + k * 23, -a / 2 - 90 * fly, 14, a, 7, fly > 0.5 ? '#fff' : X); }).join('') + (fly > 0.95 ? ['THAT’S when', 'THE GOAT', 'got into', 'THE LIFT'].map((q, k) => { const a = 12.3 + k * 0.42; return t > a && (t < a + 0.42 || k === 3) ? g(0, 130, pop(at(t, a, a + 0.15)), T(0, 0, q, k % 2 ? 50 : 40, { f: F, w: 800, c: k % 2 ? Y : '#fff', s: K, sw: 16 })) : ''; }).join('') : ''));
      if (t < 12) h += scissors(lerp(120, 392, cut), 700, 1, cut * 3, 0, K, '#fff'); if (t < 12 && cut > 0.5) h += g(0, 0, 1, scissors(lerp(980, 690, cut), 700, 1, cut * 3, 180, K, '#fff'));
      WHO.concat(WHO.slice(0, 3)).forEach(([style, skin, hair, shirt], k) => { const u = pop(at(t, 12.35 + k * 0.09, 12.75 + k * 0.09)); if (!u) return; const x = 120 + (k % 5) * 205 + (k > 4 ? 100 : 0), y = k > 4 ? 1620 : 1400; h += person({ x, y: y + (1 - u) * 500 - 14 * Math.abs(Math.sin(t * 7 + k)), s: 0.74, style, skin, hair, shirt, eye: 'wide', mouth: k % 3 ? 'o' : 'smile', look: [(504 - x) / 500, -1] }); });
    }
    h += endCard(t, 14.35, { name: 'BestBits', line: 'We cut your podcast|into its best bits.|Three sample clips, free.', url: 'bestbits.douzely.com', back: Y, ink: K, chip: K, chipInk: Y, f: F, z: 122, art: [60, 130, 210, 150, 240, 110, 70].map((a, k) => R(-140 + k * 42, 60 - a / 2, 24, a, 12, k === 3 || k === 4 ? X : K)).join('') });
    st.innerHTML = h; say(t, [[0, 3.85, 'Your podcast is|1 hour 52 minutes', 288], [4.0, 7.2, 'By minute 40, only|your mum is listening', 288], [7.5, 8.7, 'And the best bit?'], [8.75, 10.9, '1 hour 12.'], [11.0, 14.3, 'We cut it out, so|people hear it']]); };
}
