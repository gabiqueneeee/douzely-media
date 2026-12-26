// Sky Run: no song, no end. Your voice is the only control. Everyone gets the same sky each day,
// moved to sit inside their own range.
import { today } from './store.js';
import { fold, pitchHex } from './flight.js';
import { pathX, STEP } from './world.js';
const SCALE = [-12, -10, -8, -5, -3, 0, 2, 4, 7, 9, 12]; // five notes to the octave: any order of them sounds like a tune
const dice = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = (h + 0x6d2b79f5) | 0; let x = Math.imul(h ^ (h >>> 15), 1 | h); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
export class SkyRun {
  constructor(app, seed = today()) {
    this.app = app; const r = app.S.range || { lo: 52, hi: 71 }; this.mid = Math.round(r.lo + (r.hi - r.lo) * 0.45); const half = Math.min(8, Math.max(4, (r.hi - r.lo) * 0.34)); this.deg = SCALE.filter((x) => Math.abs(x) <= half);
    this.rnd = dice('sky ' + seed); this.gates = []; this.seeds = []; this.k = Math.floor(this.deg.length / 2); this.m = 0; this.next = 0; this.life = 3; this.row = 0; this.best = 0; this.rings = 0; this.perfect = 0; this.caught = 0; this.pts = 0; this.stripes = 1; this.full = 0; this.state = 'off'; this.sung = 0;
  }
  speedAt(m) { return Math.min(17.5, 8.6 + m / 145); }
  start() {
    const w = this.app.world; w.base = this.mid; w.show = 0; w.setBars([]); w.noRun(); this.z0 = w.z; this.laid = 34; this.n = 0; this.state = 'run'; this.dist = 0; this.place = 0; this.ym = this.mid; w.setWorld(0);
    for (let i = 0; i < 7; i++) this.lay(); return new Promise((r) => (this.finish = r));
  }
  // rings come in fours, then there is room to breathe
  lay() {
    const v = this.speedAt(this.laid), easy = this.laid < 220; const breath = this.n % 4 === 0 && this.n > 0; const step = v * (breath ? 2.1 : easy ? 1.55 : Math.max(0.98, 1.4 - this.laid / 3200)); const at = this.laid + step;
    const big = easy ? 1 : this.laid < 700 ? 2 : 3; let d = 0; do { d = Math.round((this.rnd() * 2 - 1) * (big + 0.49)); } while ((d === 0 && this.rnd() < 0.8) || this.k + d < 0 || this.k + d >= this.deg.length); const from = this.k; this.k += d; const m = this.mid + this.deg[this.k];
    const g = { at, m, i: this.n, r: Math.max(1.12, 1.75 - this.laid / 2600), c: (this.deg[this.k] + 9) / 18, gone: 0 }; const a = this.mid + this.deg[from], c = breath ? 5 : 4;
    for (let i = 1; i <= c; i++) { const u = i / (c + 1), e = u * u * (3 - 2 * u); this.seeds.push({ at: this.laid + step * u, m: a + (m - a) * e, on: 1 }); }
    this.gates.push(g); this.laid = at; this.n++;
  }
  tick(dt) {
    if (this.state !== 'run') return null; const { world: w, ui } = this.app, me = this.app.voice(); this.dist = this.z0 - w.z; const d = this.dist;
    let level = 0; if (me.on) { let m = me.m; while (m - this.mid > 9.5) m -= 12; while (m - this.mid < -9.5) m += 12; this.ym += (m - this.ym) * (1 - Math.exp(-16 * dt)); level = 0.35 + Math.min(0.65, (me.rms || 0) * 7); this.sung += dt; this.quiet = 0; } else { this.quiet = (this.quiet || 0) + dt; if (this.quiet > 0.35) this.ym = Math.max(this.mid - 9, this.ym - dt * 2.6); } // silence lets the bird sink, slowly
    while (this.laid < d + 95) this.lay();
    w.speed += (this.speedAt(d) - w.speed) * Math.min(1, dt * 1.5);
    for (const g of this.gates) {
      if (!g.hit && d >= g.at) {
        g.hit = 1; const e = Math.abs(this.ym - g.m), ok = e * STEP < g.r * 1.02; const hex = pitchHex(g.c);
        if (ok) { g.ok = 1; this.rings++; this.row++; const top = e < 0.6; if (top) this.perfect++; const was = this.stripes; this.stripes = Math.min(5, 1 + Math.floor(this.row / 3)); this.pts += this.stripes + (top ? 1 : 0); w.burst(top ? 16 : 8, w.yOf(g.m), hex); w.bloom(8 + this.stripes * 8, 6); if (this.stripes === 5 && was < 5) { this.full++; ui.pop('Full ribbon!', 1); } else if (top) ui.pop('Perfect'); if (this.row % 12 === 0 && this.life < 3) { this.life++; ui.lives(this.life); ui.pop('A feather back', 1); } if (this.app.finger) this.app.sound.tap(g.m + 12, 0.08); }
        else { this.life--; this.row = 0; this.stripes = 1; w.hit = 1; ui.lives(this.life); this.life ? ui.pop(this.ym < g.m ? 'Too low' : 'Too high') : ui.pop('No feathers left', 1); try { navigator.vibrate && navigator.vibrate(40); } catch {} if (!this.life) { this.over(); } }
      }
      if (g.ok) g.gone = Math.min(1, g.gone + dt * 3);
    }
    for (const q of this.seeds) if (q.on && d >= q.at - 0.3) { q.on = 0; if (Math.abs(this.ym - q.m) * STEP < 1.05) { this.caught++; this.pts += 1; } }
    this.gates = this.gates.filter((g) => g.at > d - 14); this.seeds = this.seeds.filter((q) => q.at > d - 1 && q.on);
    for (let i = 0; i < 10; i++) { const g = this.gates[i]; g && g.at < d + 130 ? w.setGate(i, pathX(this.z0 - g.at), w.yOf(g.m), this.z0 - g.at, g.r, g.c, g.gone) : w.setGate(i, 0, 0, 0, 0, 0); }
    for (let i = 0; i < 90; i++) { const q = this.seeds[i]; q ? w.setSeed(i, pathX(this.z0 - q.at), w.yOf(q.m), this.z0 - q.at, 0.3) : w.setSeed(i, 0, 0, 0, 0); }
    const pl = Math.floor(d / 400) % 4; if (pl !== this.place) { this.place = pl; w.setWorld(pl); }
    ui.meters(d, this.pts); const g = this.gates.find((x) => !x.hit); if (d < 60 && g) ui.hint(me.on ? (Math.abs(this.ym - g.m) < 1.6 ? 0 : this.ym > g.m ? -1 : 1) : 2, 1); else ui.hint(9);
    return { y: w.yOf(this.ym), level, eye: w.yOf(this.ym) * 0.5, stiff: 14, ribbon: me.on ? 1 : 0.25, stripes: this.stripes, rays: this.stripes > 4 ? 1 : 0 };
  }
  over() { this.state = 'done'; const o = { far: Math.round(this.dist), rings: this.rings, perfect: this.perfect, caught: this.caught, pts: this.pts, full: this.full, secs: this.sung }; setTimeout(() => this.finish(o), 900); }
  stop() { if (this.state === 'run') { this.state = 'off'; this.finish(null); } }
}
