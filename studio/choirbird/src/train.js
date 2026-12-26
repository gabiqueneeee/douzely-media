// Training: five short games, no song. Each one measures one thing in units singers use, and shows today next to last time.
import { S, save, today, day } from './store.js';
import { pathX } from './world.js';
import { fold, pitchHex, wait } from './flight.js';
import { name } from './pitch.js';
import { note } from './progress.js';

const med = (a) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : undefined; };
const TAU = Math.PI * 2;
// steps: what it takes to reach level 1, 2, 3 ... 10. up: bigger is better.
export const FIVE = [
  { k: 'hold', least: 1.5, name: 'Hold', c: '#e6403f', does: 'Keep one note still', up: 0, steps: [60, 45, 36, 30, 25, 21, 18, 15, 12, 10], show: (v) => `${Math.round(v)} cents`, what: 'of wobble on a long note', gain: (d) => `${Math.round(d)} cents steadier`, tip: 'Listen first. Then hold the same note and fly through the rings.' },
  { k: 'land', least: 0.04, name: 'Rings', c: '#f58a2c', does: 'Jump to a new note fast', up: 0, steps: [2.4, 1.9, 1.5, 1.2, 1, 0.85, 0.72, 0.62, 0.54, 0.47], show: (v) => `${v.toFixed(2)} s`, what: 'to reach a new note', gain: (d) => `${d.toFixed(2)} s quicker`, tip: 'Sing higher or lower until the bird is inside the ring. Then find the next one.' },
  { k: 'ear', least: 2, name: 'Echo', c: '#f2b72c', does: 'Repeat what you hear', up: 0, steps: [130, 95, 72, 56, 45, 36, 29, 23, 18, 14], show: (v) => `${Math.round(v)} cents`, what: 'from the note, with no lines to help', gain: (d) => `${Math.round(d)} cents closer`, tip: 'Listen, then sing it back. There are no lines this time.' },
  { k: 'ran', least: 0.8, name: 'Slide', c: '#1f9c90', does: 'From your lowest to your highest', up: 1, steps: [6, 9, 12, 15, 18, 21, 24, 27, 30, 34], show: (v) => `${(v / 12).toFixed(1)} octaves`, what: 'from low to high', gain: (d) => `${Math.round(d)} half steps wider`, tip: 'Slide down, then up, like a siren. Stop where it stops being comfortable.' },
  { k: 'bre', least: 0.25, name: 'Glide', c: '#2b5f9e', does: 'One long breath', up: 1, steps: [3, 4.5, 6, 8, 10, 12, 14.5, 17, 20, 24], show: (v) => `${v.toFixed(1)} s`, what: 'on one breath', gain: (d) => `${d.toFixed(1)} s longer`, tip: 'Breathe low, pick any easy note, and glide. Stop before it feels tight.' },
];
// did it really move, or is it the same as last time?
export const moved = (q, v, was) => v !== undefined && was !== undefined && (q.up ? v - was : was - v) >= q.least;
export const five = Object.fromEntries(FIVE.map((q) => [q.k, q]));
export const log = (k) => (S.tr?.[k] || []);
export const levelFor = (q, v) => (v === undefined ? 0 : q.steps.filter((s) => (q.up ? v >= s : v <= s)).length);
export const best = (q) => { const v = log(q.k).map((x) => x.v); return v.length ? (q.up ? Math.max(...v) : Math.min(...v)) : undefined; };
export const lev = (k) => levelFor(five[k], best(five[k]));
// how far along the way to the next level, 0 to 1
export const part = (q, v) => { const l = levelFor(q, v); if (v === undefined) return 0; if (l >= 10) return 1; const b = q.steps[l], a = l ? q.steps[l - 1] : q.up ? 0 : b * 1.8; return Math.max(0, Math.min(1, (v - a) / (b - a))); };
export const fill = (q, v) => (v === undefined ? 0 : Math.max(0.06, Math.min(1, (levelFor(q, v) + part(q, v)) / 10)));
export const checked = () => FIVE.every((q) => log(q.k).length);
// before: the last earlier day, or the last try if this is the first day
const before = (q) => { const l = log(q.k), t = today(), old = l.filter((x) => x.d !== t); const pool = old.length ? old.filter((x) => x.d === old.at(-1).d) : l.slice(-1); return pool.length ? med(pool.map((x) => x.v)) : undefined; };
export const first = (q) => { const l = log(q.k); return l.length ? med(l.filter((x) => x.d === l[0].d).slice(0, 3).map((x) => x.v)) : undefined; };
function keepIt(q, v) { (S.tr ||= {})[q.k] ||= []; S.tr[q.k].push({ d: today(), v: +v.toFixed(3) }); S.tr[q.k] = S.tr[q.k].slice(-240); save(); }
// today's three: the one you did least, the lowest level, and one more. The very first time, all five.
export function todays() { if (!checked()) return FIVE.map((q) => q.k); const d = Math.floor(Date.now() / 864e5), done = (q) => log(q.k).length, a = FIVE.slice().sort((x, y) => lev(x.k) - lev(y.k) || done(x) - done(y)); const pick = [a[0].k, FIVE[d % 5].k, FIVE[(d + 2) % 5].k, a[1].k]; return [...new Set(pick)].slice(0, 3); }
export const trainedToday = () => FIVE.some((q) => log(q.k).at(-1)?.d === today());

export class Train {
  constructor(app, ks) { this.app = app; this.ks = ks; this.off = false; this.out = []; this.t = 0; this.ivs = []; }
  // ---- small helpers
  hud(turn, hint = '') { const r = document.getElementById('ui'), a = r.querySelector('.turn'), b = r.querySelector('.hint'); if (a && a.textContent !== turn) { a.textContent = turn; a.classList.remove('enter'); void a.offsetWidth; a.classList.add('enter'); } if (b) b.textContent = hint; }
  big(t) { const e = document.querySelector('#ui .count'); if (e && e.textContent !== t) e.textContent = t; }
  bar(u) { const e = document.querySelector('#ui .bar i'); if (e) e.style.width = Math.max(0, Math.min(1, u)) * 100 + '%'; }
  frame(f) { this.app.drive = (dt) => { this.t += dt; return f(dt) || {}; }; }
  until(f, max = 60) { const t0 = this.t; return new Promise((r) => { const k = () => { if (this.off) return r(null); const v = f(); if (v || this.t - t0 > max) return r(v || null); setTimeout(k, 30); }; k(); }); }
  get mid() { const r = S.range || { lo: 52, hi: 71 }; return Math.round(r.lo + (r.hi - r.lo) * 0.42); }
  get span() { const r = S.range || { lo: 52, hi: 71 }; return Math.max(8, Math.min(16, r.hi - r.lo - 3)); }
  sing(ms, d = 0.7) { const s = this.app.sound; let t = 0.05; const notes = ms.map((m) => { const n = { t, d, m, v: 1 }; t += d; return n; }); return s.sing('choir', { part: 'guide', gain: 1, pan: 0, notes, voice: { seed: 3, vowel: 'aah', groups: 2 } }, t + 0.4).then((q) => ({ q, len: t })); }
  good(m, big = 1) { const w = this.app.world, c = (m - this.mid + 8) / 18; w.wave(undefined, Math.max(0, Math.min(1, c)), big); w.burst(big > 1 ? 14 : 7, undefined, pitchHex(c)); w.bloom(14, 4); try { navigator.vibrate?.(big > 1 ? 25 : 10); } catch {} }
  stop() { this.off = true; this.app.sound.stop(0.2); }
  // ---- the session
  async go() {
    const { app } = this, w = app.world; w.setBars([]); w.base = this.mid; w.show = 0; w.noRun();
    for (let i = 0; i < this.ks.length && !this.off; i++) {
      const q = five[this.ks[i]], was = before(q), top = best(q), l0 = lev(q.k); document.querySelectorAll('#ui .dots i').forEach((e, j) => (e.className = j < i ? 'done' : j === i ? 'now' : ''));
      w.setWorld([0, 1, 2, 3][i % 4]); app.flock([3, 4, 2, 3, 5][FIVE.indexOf(q)]); w.base = this.mid; this.hud(q.name, q.tip); this.big(''); this.bar(0); this.idle(); await wait(i ? 1500 : 2300); if (this.off) break;
      let v = await this[q.k](q); if (this.off) break; w.noRun(); w.setBars([]); this.idle(); let up = 0;
      if (v === undefined || Number.isNaN(v)) { this.hud('Not quite enough', 'We didn’t hear enough to measure. You can try it again later.'); await wait(1900); this.out.push({ q, v: undefined, was }); continue; }
      if (!app.finger) keepIt(q, v); up = app.finger ? 0 : lev(q.k) - l0; const better = was !== undefined && (q.up ? v - was : was - v); this.out.push({ q, v, was, up, top });
      this.big(''); this.hud(q.show(v), up && l0 ? `Level ${lev(q.k)}!` : better >= q.least ? `${cap(q.gain(better))} than last time` : cap(q.what)); w.wave(undefined, 0.6, 1.6); w.spin(0); if (up) { w.bloom(60, 20); if (l0) app.ui.pop(`Level ${lev(q.k)}`, 1); for (let j = 0; j < 4; j++) w.burst(8, undefined); } app.sound.tap(this.mid + 24, 0.08); app.sound.tap(this.mid + 28, 0.07, app.sound.ctx.currentTime + 0.09); if (up) app.sound.tap(this.mid + 31, 0.07, app.sound.ctx.currentTime + 0.18);
      await wait(2100);
    }
    if (this.off) return null; const d = day(); d.n++; note('warm', 1); save(); return this.out;
  }
  idle() { this.goal = 0; const w = this.app.world; this.frame(() => { w.speed += (8 - w.speed) * 0.04; return { y: Math.sin(this.t * 1.2) * 0.6, level: 0.1, eye: 0.3, stiff: 4, ribbon: 0.4, stripes: 3 }; }); }

  // 1. one note, held: rings come past, one every second
  async hold(q) {
    const w = this.app.world, s = this.app.sound, m = this.mid, R = Math.max(1.05, 1.9 - lev('hold') * 0.09), V = 9; let on = 0, quiet = 0, dev = [], hearing = true, z0 = 0, passed = 0, done = false; w.base = m;
    const g = await this.sing([m], 1.6); s.play(g.q); this.hud('Listen', 'This is your note.');
    this.frame((dt) => {
      const v = this.app.voice(); this.goal = hearing ? 0 : m; w.speed += (V - w.speed) * 0.06; if (hearing) return { y: 0, level: 0.3, eye: 0.3, stiff: 6, ribbon: 0.6, stripes: 2 };
      const e = v.on ? fold(v.m, m) : 0, near = v.on && Math.abs(e) < 1.6; if (near) { if (!on) z0 = w.z; on += dt; quiet = 0; if (on > 0.35) dev.push(e); } else if (on) { quiet += dt; if (quiet > 0.6 && on > 1.8) done = true; if (quiet > 0.6 && on <= 1.8) { on = 0; dev = []; passed = 0; } }
      for (let i = 0; i < 7; i++) { const z = (on ? z0 : w.z - 6) - (i + 1) * V, gone = on && w.z < z ? Math.min(1, (z - w.z) / 5) : 0; w.setGate(i, pathX(z), 0, z, R, 0.35 + i * 0.09, gone); }
      if (on > passed + 1) { passed++; this.good(m); this.big(`${passed}`); } this.bar(on / 6); if (on >= 6) done = true;
      this.app.ui.h = null; this.hud('Hold it', !v.on ? 'Sing the note you heard' : e > 0.5 ? 'A little lower ↓' : e < -0.5 ? 'A little higher ↑' : 'That’s it. Keep it still.');
      return { y: w.yOf(m + e), level: v.on ? 0.35 + Math.min(0.6, v.rms * 7) : 0, eye: 0.3, stiff: 11, ribbon: v.on ? 1 : 0, stripes: 1 + Math.min(4, passed), rays: passed > 3 ? 1 : 0 };
    });
    await wait(g.len * 1000 + 250); hearing = false; await this.until(() => done, 15); if (dev.length < 60) return undefined; const a = dev.reduce((x, y) => x + y, 0) / dev.length; return Math.sqrt(dev.reduce((x, y) => x + (y - a) ** 2, 0) / dev.length) * 100;
  }
  // 2. rings at different heights: the next one opens as soon as you are inside this one
  async land(q) {
    const w = this.app.world, m = this.mid, sp = this.span, L = lev('land'), tol = Math.max(0.42, 0.85 - L * 0.045), path = [0, 0.35, 0.1, 0.55, 0.25, 0.7, 0.4, 0, 0.6].map((u) => Math.round(m - sp * 0.28 + u * sp)); let i = 0, inn = 0, t = 0, mute = 0, times = [], done = false, stale = 0; w.base = m; const R = tol * 0.62 + 0.75; let z = w.z - 9; this.hud('Rings', 'Get inside the ring');
    this.frame((dt) => {
      const v = this.app.voice(), T = path[i]; this.goal = T; w.speed += (7 - w.speed) * 0.05; t += dt; mute -= dt; z = w.z - 5.5; const e = v.on ? fold(v.m, T) : 0;
      if (v.on && mute <= 0 && Math.abs(e) < tol) inn += dt; else inn = Math.max(0, inn - dt * 2); w.setGate(0, pathX(z), w.yOf(T), z, R * (1 + 0.05 * Math.sin(this.t * 6)) * (1 - 0.25 * Math.min(1, inn / 0.16)), (T - m + sp * 0.5) / sp, 0);
      if (inn > 0.16) { if (i) times.push(Math.max(0.1, t - 0.16)); this.good(T, times.length % 3 === 0 && i ? 1.5 : 1); if (i && t < 0.9) this.app.ui.pop(t < 0.6 ? 'Lightning' : 'Quick'); this.app.sound.tap(T + 24, 0.05); mute = 0.12; i++; inn = 0; t = 0; stale = 0; this.big(`${path.length - i || ''}`); if (i >= path.length) { done = true; i = path.length - 1; } }
      if (t > 6) { stale++; times.push(6); t = 0; i = Math.min(path.length - 1, i + 1); if (stale > 2) done = true; } this.bar(i / path.length); this.app.ui.h = null; this.hud('Rings', !v.on ? 'Sing to move the bird' : Math.abs(e) < tol ? 'Inside!' : e > 0 ? 'Lower ↓' : 'Higher ↑');
      return { y: v.on ? w.yOf(T + e) : w.y * 0.985, level: v.on ? 0.35 + Math.min(0.6, v.rms * 7) : 0, eye: w.y * 0.35 + 0.3, stiff: 14, ribbon: v.on ? 1 : 0, stripes: 1 + Math.min(4, i >> 1), rays: i > 6 ? 1 : 0 };
    });
    this.big(`${path.length}`); await this.until(() => done, 45); return times.length >= 4 ? med(times) : undefined;
  }
  // 3. hear it, sing it back with nothing to look at, then see how close you were
  async ear(q) {
    const w = this.app.world, s = this.app.sound, m = this.mid, L = lev('ear'), scale = [0, 2, 4, 5, 7, 9]; const rounds = L < 3 ? [[0], [0, 4], [4, 2, 0], [0, 2, 4]] : L < 6 ? [[0, 4], [0, 7, 4], [5, 4, 0], [0, 4, 7, 5]] : [[0, 7, 4], [2, 5, 9, 7], [7, 4, 5, 0], [0, 9, 7, 2]]; const all = [], pre = rounds.map((r) => this.sing(r.map((x) => m - 3 + x), 0.62)); w.base = m;
    for (let k = 0; k < rounds.length && !this.off; k++) {
      const want = rounds[k].map((x) => m - 3 + x), g = await pre[k]; w.setBars([]); let phase = 0, tr = [], quiet = 0, heard = 0, t0 = this.t, done = false; this.big(''); this.hud('Listen', want.length === 1 ? 'One note' : `${want.length} notes`); this.bar(k / rounds.length); s.play(g.q); const other = w.flock[1];
      this.frame((dt) => {
        const v = this.app.voice(); w.speed += (7 - w.speed) * 0.05; const u = this.t - t0; if (phase === 0) { const j = Math.min(want.length - 1, Math.max(0, Math.floor((u - 0.05) / 0.62))); other.want = 1; other.dz = -1.5; other.dx = -1; other.hy = 1; return { y: -1.4, level: 0, eye: 0.2, stiff: 6, ribbon: 0, stripes: 1 }; }
        other.want = 0; other.hy = other.dz = other.dx = undefined; if (phase === 1) { if (v.on) { heard += dt; quiet = 0; tr.push(v.m); } else if (heard) { quiet += dt; if (tr.at(-1) !== 0) tr.push(0); } if ((heard > want.length * 0.26 && quiet > 0.75) || heard > want.length * 1.7) done = true; }
        const o = tr.length && v.on ? Math.round((v.m - m) / 12) * 12 * (Math.abs(v.m - m) > 9 ? 1 : 0) : 0; return { y: v.on && phase === 1 ? w.yOf(v.m - o) : w.y * 0.98, level: v.on ? 0.35 + Math.min(0.6, v.rms * 7) : 0, eye: 0.3, stiff: 11, ribbon: v.on ? 1 : 0, stripes: 2 + Math.min(3, k) };
      });
      await wait(g.len * 1000 + 220); phase = 1; this.goal = want; this.hud('Your turn', 'Sing it back'); await this.until(() => done, 9); if (this.off) return; phase = 2; this.goal = 0; const e = match(tr, want); if (!e) { this.hud('Too quiet', 'Next one'); await wait(900); continue; }
      all.push(...e.map((x) => Math.min(300, Math.abs(x) * 100))); const mean = med(e.map((x) => Math.abs(x) * 100)); // now the lines appear, coloured by how close each note was
      const z = w.z - 5; w.setBars(want.map((n, j) => ({ z: z - j * 4.2, len: 3.4, y: w.yOf(n), c: (n - m + 6) / 14, fill: Math.abs(e[j]) < 0.5 ? 1 : 0 }))); const ok = e.filter((x) => Math.abs(x) < 0.5).length; if (ok === want.length) { this.good(m, 1.7); w.spin(0); this.app.ui.pop(mean < 20 ? 'Perfect ear' : 'All of them', mean < 20); } else if (ok) this.good(m);
      this.hud(`${ok} of ${want.length}`, mean < 25 ? 'Right in the middle' : `About ${Math.round(mean)} cents away. 100 is one half step.`); w.speed = 9; await wait(1700);
    }
    return all.length >= 3 ? med(all) : undefined;
  }
  // 4. a siren, down and then up: the marks show your best so far
  async ran(q) {
    const w = this.app.world, r = S.wide || S.range || { lo: 52, hi: 71 }; let lo = 200, hi = 0, step = 0, sung = 0, hold = [], quiet = 0, last = this.mid, broke = 0; w.base = this.mid; const G = [r.lo, r.hi];
    this.frame((dt) => {
      const v = this.app.voice(); w.speed += (9 - w.speed) * 0.05; if (v.on) { sung += dt; quiet = 0; last = v.m; hold.push(v.m); if (hold.length > 5) hold.shift(); if (hold.length === 5) { const a = Math.max(...hold), b = Math.min(...hold); if (a - b < 2.4) { if (step === 0) lo = Math.min(lo, a); else hi = Math.max(hi, b); } } } else { hold = []; quiet += dt; }
      const z = w.z - 6, M = step ? G[1] : G[0]; w.setGate(0, pathX(z), w.yOf(M), z, 1.5, step ? 0.95 : 0.05, 0); const rec = step ? hi > r.hi + 0.6 : lo < r.lo - 0.6; if (rec && !(broke & (step + 1))) { broke |= step + 1; this.good(M, 2); w.spin(0); this.app.ui.pop('New best', 1); }
      this.big(v.on ? name(v.m) : ''); this.bar((step + Math.min(1, sung / 2.4)) / 2); return { y: w.yOf(v.on ? v.m : last + (this.mid - last) * 0.2), level: v.on ? 0.35 + Math.min(0.6, v.rms * 7) : 0, eye: w.y * 0.8 + 0.3, stiff: 9, ribbon: v.on ? 1 : 0, stripes: 4 };
    });
    this.hud('Slide down', 'Start in the middle. The ring is your lowest note so far.'); await this.until(() => sung > 1 && quiet > 0.5, 9); step = 1; sung = 0; quiet = 0; hold = []; this.hud('Now slide up', 'Gently. The ring is your highest note so far.'); await this.until(() => sung > 1 && quiet > 0.5, 9); if (this.off || lo > 150 || !hi || hi - lo < 3) return undefined;
    // the slide sets the marks; the range that songs are moved to only grows a step at a time, so songs stay comfortable
    if (!this.app.finger) { S.wide = { lo: Math.round(Math.min(r.lo, lo)), hi: Math.round(Math.max(r.hi, hi)) }; const q0 = S.range || r; S.range = { ...q0, lo: Math.max(q0.lo - 1, Math.min(q0.lo, Math.round(lo))), hi: Math.min(q0.hi + 1, Math.max(q0.hi, Math.round(hi))), first: q0.first || { lo: q0.lo, hi: q0.hi, at: today() } }; save(); } return Math.min(44, hi - lo);
  }
  // 5. one breath: the bird glides as long as the sound lasts, and a gate stands where your best one ended
  async bre(q) {
    const w = this.app.world, top = best(q) || 0, V = 11; let on = 0, quiet = 0, c = null, z0 = 0, sec = 0, done = false, broke = false; w.base = this.mid;
    this.frame((dt) => {
      const v = this.app.voice(); w.speed += ((on ? V : 5) - w.speed) * 0.08; if (v.on) { if (!on) { z0 = w.z; c = v.m; } on += dt; quiet = 0; } else if (on) { quiet += dt; if (quiet > 0.3) { if (on > 1.2) done = true; else { on = 0; sec = 0; } } }
      if (Math.floor(on) > sec) { sec = Math.floor(on); if (sec % 2 === 0) this.good(this.mid); this.big(`${sec} s`); w.bloom(20, 4); } if (top && on > top && !broke) { broke = true; this.good(this.mid, 2); w.spin(0); this.app.ui.pop('New best', 1); }
      if (top) { const z = (on ? z0 : w.z) - top * V; w.setGate(0, pathX(z), 0, z, 2.1, 0.8, broke ? Math.min(1, (on - top) * 2) : 0); } this.bar(on / Math.max(6, top * 1.15)); if (on > 40) done = true;
      const sink = on ? 0 : -2.6; return { y: on ? Math.max(-1.5, Math.min(2, w.yOf(this.mid + fold(v.on ? v.m : c, c)) * 0.6)) : sink, level: v.on ? 0.35 + Math.min(0.6, v.rms * 7) : 0, eye: 0.2, stiff: 6, ribbon: on ? 1 : 0, stripes: 1 + Math.min(4, Math.floor(on / 2.5)), rays: on > 8 ? 1 : 0 };
    });
    this.hud('Breathe in…', top ? 'The ring is your longest glide so far.' : 'Then one long, easy sound.'); await wait(1600); this.hud('Glide', 'Any note. Keep going while it’s easy.'); await this.until(() => done, 60); return on > 1.2 ? on - 0.02 : undefined;
  }
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);
// Which sung notes answer which wanted notes? Cut the line into steady stretches, then find the best order-keeping pairing.
export function match(tr, want) {
  const runs = []; let c = []; const push = () => { if (c.length >= 7) runs.push(med(c.slice(Math.min(3, c.length >> 2)))); c = []; }; for (const m of tr) { if (!m) { push(); continue; } if (c.length > 4 && Math.abs(m - med(c.slice(-15))) > 0.75) push(); c.push(m); } push();
  const v = tr.filter((x) => x); if (v.length < want.length * 8) return null; const near = (m, w) => fold(m, w); if (runs.length < want.length) { const n = v.length / want.length; return want.map((w, i) => near(med(v.slice(Math.floor(i * n + n * 0.25), Math.floor(i * n + n * 0.85) + 1)), w)); }
  const R = runs.length, W = want.length, D = Array.from({ length: W + 1 }, () => new Float64Array(R + 1).fill(1e9)); D[0].fill(0); for (let i = 1; i <= W; i++) for (let j = i; j <= R; j++) D[i][j] = Math.min(D[i][j - 1], D[i - 1][j - 1] + Math.min(4, Math.abs(near(runs[j - 1], want[i - 1])))); const out = []; for (let i = W, j = R; i > 0; j--) if (j === i || D[i][j] < D[i][j - 1] - 1e-9) { out.unshift(near(runs[j - 1], want[i - 1])); i--; } return out;
}

// ---- pictures of progress
// five wings: how far each skill has come. The pale shape is where you began.
export function wheel(now = {}, size = 260) {
  const C = 130, R = 92, P = (i, u) => { const a = -Math.PI / 2 + (i / 5) * TAU; return [C + Math.cos(a) * R * u, C + Math.sin(a) * R * u]; }, path = (f) => FIVE.map((q, i) => P(i, Math.max(0.07, f(q))).map((x) => x.toFixed(1)).join(' ')).join('L'); const val = (q) => fill(q, now[q.k] ?? best(q)), old = (q) => fill(q, first(q));
  const petal = (q, i) => { const u = val(q), a = -Math.PI / 2 + (i / 5) * TAU, w = 0.5, r = R * Math.max(0.1, u), x = (b, k) => `${(C + Math.cos(b) * k).toFixed(1)} ${(C + Math.sin(b) * k).toFixed(1)}`; return `<path class="petal" style="--d:${i * 0.09}s;transform-origin:${C}px ${C}px" fill="${q.c}" d="M${C} ${C}L${x(a - w, r)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x(a + w, r)}Z"/>`; };
  const lab = FIVE.map((q, i) => { const [x, y] = P(i, 1.24); return `<text x="${x.toFixed(0)}" y="${(y + 5).toFixed(0)}" text-anchor="middle">${q.name}</text>`; }).join('');
  return `<svg class="wheel" viewBox="0 0 260 260" width="${size}" role="img" aria-label="${FIVE.map((q) => `${q.name}, level ${lev(q.k)}`).join('. ')}">${[0.2, 0.4, 0.6, 0.8, 1].map((u) => `<circle cx="${C}" cy="${C}" r="${R * u}" fill="none" stroke="#33163a" stroke-opacity=".16"/>`).join('')}${FIVE.map(petal).join('')}${checked() && FIVE.some((q) => log(q.k).length > 1) ? `<path d="M${path(old)}Z" fill="none" stroke="#33163a" stroke-width="2" stroke-dasharray="4 4"/>` : ''}<circle cx="${C}" cy="${C}" r="5" fill="#33163a"/>${lab}</svg>`;
}
// the last tries as a small line, better is always up
export function spark(q, W = 120, H = 34) { const v = log(q.k).slice(-14).map((x) => x.v); if (v.length < 2) return ''; const f = v.map((x) => (q.up ? x : -x)), a = Math.min(...f), b = Math.max(...f), X = (i) => 5 + (i / (v.length - 1)) * (W - 10), Y = (x) => H - 6 - ((x - a) / (b - a || 1)) * (H - 12); return `<svg class="spark" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><path d="M${f.map((x, i) => `${X(i).toFixed(1)} ${Y(x).toFixed(1)}`).join('L')}" fill="none" stroke="${q.c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(f.length - 1)}" cy="${Y(f.at(-1)).toFixed(1)}" r="4.5" fill="#33163a"/></svg>`; }
