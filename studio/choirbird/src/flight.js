import { parseSong, score } from './choir.js';
import { PITCH } from './worlds.js';
import { pathX } from './world.js';
import { vibrato } from './measure.js';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const colourOf = (p, m) => (m - p.low + 2) / Math.max(8, p.high - p.low + 4);
export const pitchHex = (c) => PITCH[Math.max(0, Math.min(7, Math.round(c * 7)))];
// Move the song to where this person sings with ease: a little under the middle of their range.
export function fit(p, range) {
  const lo = range?.lo ?? 52, hi = range?.hi ?? 71;
  const c = lo + (hi - lo) * 0.46, mid = (p.low + p.high) / 2;
  let s = Math.round(c - mid);
  if (p.low + s < lo + 1 && p.high + s < hi - 2) s += Math.min(lo + 1 - (p.low + s), hi - 2 - (p.high + s));
  return Math.round(s);
}
export const fold = (m, t) => { let d = m - t; while (d > 6.5) d -= 12; while (d < -6.5) d += 12; return d; };

const middle = (a) => (a.length > 1 ? a.slice().sort((x, y) => x - y)[a.length >> 1] : undefined);
export class Flight {
  constructor(app, song, { straight = false } = {}) {
    this.app = app; this.p = parseSong(song); this.song = song; this.straight = straight;
    this.shift = fit(this.p, app.S.range); this.spb = 60 / (song.bpm * (song.ease ?? 0.84));
    this.Zb = 6.4 * this.spb; this.state = 'ready'; this.err = []; this.wob = []; this.agi = []; this.sheet = { trace: [], notes: [], src: {} }; this.takes = []; this.cut = 0; this.vibs = []; this.loud = []; this.done2 = []; this.breath = 0; this.held = 0; this.off = 9; this.clock = 0; this.streak = 0; this.stripes = 1; this.pts = 0; this.tally = [0, 0, 0]; this.full = 0; this.rate = 0; this.ni = 0; this.stuck = 0; this.lead = null; this.ahead = 0; this.leftAt = 0; this.lastHit = -9; this.firm = song.kind === 'Breath';
    // lay the tune out along the way: hear a line, then sing it
    this.lines = []; const bars = []; let at = 3.2 / this.spb; const seen = {};
    this.p.phrases.forEach((ph, i) => {
      const b0 = ph[0].b, end = ph[ph.length - 1], len = end.b + end.l - b0, sig = ph.map((n) => n.m + ':' + n.l).join(' ');
      const put = (kind) => { const o = { kind, i, at, len, notes: ph.map((n) => ({ m: n.m + this.shift, raw: n.m, k: this.p.mel.indexOf(n), b: at + n.b - b0, l: n.l })) }; o.notes.forEach((n) => { n.bar = bars.length; bars.push({ b: n.b, l: n.l, m: n.m, c: colourOf(this.p, n.raw), hide: false }); }); this.lines.push(o); at += len; };
      if (!straight && !seen[sig]) { put('hear'); at += 0.75 / this.spb; }
      seen[sig] = 1; put('sing'); at += 1.05 / this.spb;
    });
    this.bars = bars; this.end = at; this.total = this.lines.filter((l) => l.kind === 'sing').reduce((a, l) => a + l.notes.length, 0); this.done = 0;
  }
  async start() {
    const { world: w, sound: s } = this.app; w.base = (this.p.low + this.p.high) / 2 + this.shift; w.show = 0;
    this.z0 = w.z; this.off = 0; this.page(0);
    // the line you repeat is sung by the recorded choir, a few voices only
    this.guides = {}; const key = this.app.voiceKey;
    for (const l of this.lines) if (l.kind === 'hear') { const b0 = l.notes[0].b; this.guides[l.i] = s.sing(key, { part: 'guide', gain: 0.95, pan: 0, notes: l.notes.map((n) => ({ t: 0.1 + (n.b - b0) * this.spb, d: n.l * this.spb * 0.96, m: n.m, v: 1 })), voice: { seed: 3, vowel: 'aah', groups: 2 } }, 0.1 + l.len * this.spb + 0.5); }
    // while you fly, the inner voices are already being prepared
    this.prepare();
    s.record(); this.state = 'fly';
    return new Promise((r) => (this.finish = r));
  }
  // only 96 bars can be in the air at once, so long songs are laid out in stages
  page(from) {
    const w = this.app.world; this.p0 = from; w.setBars(this.bars.slice(from, from + 90).map((n) => ({ z: this.z0 - n.b * this.Zb, len: Math.max(0.5, n.l * this.Zb - 0.62), y: w.yOf(n.m), c: n.c, fill: n.fill || 0 })));
  }
  setBar(i, f, g) { this.bars[i].fill = f; this.app.world.bar(i - this.p0, f, g); }
  prepare() {
    const sc = (this.sc = score(this.p, { shift: this.shift, size: this.app.size, bpm: this.song.bpm })); this.parts = [];
    this.ready = (async () => { await Promise.all(Object.values(this.guides)); for (const pt of sc.parts.filter((x) => x.part !== 'melody')) { this.parts.push(await this.app.sound.sing('choir', pt, sc.total)); } })();
  }
  tick(dt) {
    if (this.state !== 'fly') return null;
    const { world: w, sound: s, ui } = this.app; const b = (this.z0 - w.z) / this.Zb; this.b = b;
    let L = null; for (const l of this.lines) if (b >= l.at - 0.5 / this.spb && b < l.at + l.len + 0.02) { L = l; break; }
    const next = this.lines.find((l) => l.at + l.len > b); const g = w.flock[1];
    let want = 1, y, level = 0, eye;
    const me = this.app.voice(); // {on, m}
    if (next && next !== this.cur) { this.cur = next; if (this.bars.length > 90) { const f = next.notes[0].bar; if (f - this.p0 > 60) this.page(Math.max(0, f - 6)); } ui.turn(next.kind, this); }
    if (next) { const mid = next.notes.reduce((a, n) => a + n.m, 0) / next.notes.length; eye = w.yOf(mid); }
    // keep only the parts where you sing, and write down every pitch with its place in the recording
    { const singing = L && L.kind === 'sing' && b >= L.at, rec = s.mark, sr = s.ctx.sampleRate; if (singing && !this.seg) this.seg = { from: Math.max(this.takes.at(-1)?.to || 0, rec - 0.12 * sr), base: this.cut }; if (!singing && this.seg) { this.seg.to = rec; this.takes.push(this.seg); this.cut += (this.seg.to - this.seg.from) / sr; this.seg = null; } if (this.seg) { this.pos = this.seg.base + (rec - this.seg.from) / sr; const p = Math.max(0, this.pos - 0.035); if (p - (this.lastP ?? -1) > 0.018) { this.sheet.trace.push(me.on ? [+p.toFixed(3), +me.m.toFixed(2)] : [+p.toFixed(3), 0]); this.lastP = p; if (me.on && me.rms) this.loud.push(me.rms); } } }
    this.clock += dt; if (L?.kind !== 'hear' && me.on) { this.off = 0; this.held += dt; this.breath = Math.max(this.breath, this.held); } else if ((this.off += dt) > 0.16) this.held = 0; // the longest sound on one breath
    if (L && L.kind === 'hear') {
      if (b >= L.at - 0.1 / this.spb && !L.on) { L.on = 1; this.guides[L.i].then((q) => { s.play(q, undefined, { gain: 1 }); }); }
      let n = L.notes.filter((n) => b >= n.b - 0.03)[0] && L.notes.filter((n) => b >= n.b - 0.03).pop(); n = n || L.notes[0];
      L.notes.forEach((q) => { const f = Math.max(0, Math.min(1, (b - q.b) / q.l)); if (f > 0) this.setBar(q.bar, f, f < 1 ? 1 : 0); });
      g.hy = w.yOf(n.m); g.want = b > L.at && b < L.at + L.len ? 1 : 0; g.dz = -1.5; g.dx = -1.1; y = w.yOf(n.m) - 2.2;
    } else {
      g.want = 0; g.hy = g.dz = g.dx = undefined; const l = L || next;
      if (l && l.kind === 'sing') {
        if (!l.on) { l.on = 1; this.ni = 0; this.noteAt = undefined; this.oct = undefined; }
        const before = b < l.at; let n = l.notes[Math.min(this.ni, l.notes.length - 1)];
        while (!before && this.ni < l.notes.length && b >= n.b + n.l - 0.02) { this.pass(n); this.ni++; n = l.notes[Math.min(this.ni, l.notes.length - 1)]; }
        const early = !before && me.on && this.early(l, n, me.m, b, dt); if (early === 1) n = l.notes[this.ni];
        y = w.yOf(n.m) - 0.5;
        if (me.on) {
          // roomy at the start, roomier on quick notes, once you are on the note, and the longer you look for it
          const e = fold(me.m, n.m), tol = (n.l * this.spb < 0.5 ? 1.3 : 0.95) + (n.on ? 0.3 : 0) + Math.min(1.2, this.stuck * 0.4); const hit = Math.abs(e) < tol || early === 2; level = 0.35 + Math.min(0.65, me.rms * 7);
          this.pull = (this.pull || 0) + ((hit ? 0.55 : 0) - (this.pull || 0)) * Math.min(1, dt * 9); if (this.oct === undefined || Math.abs(me.m + this.oct - n.m) > 8.5) this.oct = 12 * Math.round((n.m - me.m) / 12); y = w.yOf(n.m + Math.max(-9, Math.min(9, me.m + this.oct - n.m)) * (1 - this.pull)); // the same octave from note to note, so the bird never flips the wrong way
          if (before) { if (hit && l.at - b < 0.6 / this.spb) want = 1.7; } else if (early !== 2) { const sliding = !n.on && (n.in = (n.in || 0) + dt) < 0.12 && Math.abs(e) > 0.5; if (hit) n.on = 1; if (Math.abs(e) < 0.6) this.leftAt = this.clock; if (!sliding) this.err.push(Math.abs(e)); (n.e ||= []).push(Math.abs(e)); (n.s ||= []).push(e); n.sung = (n.sung || 0) + (hit ? dt : 0); this.raw = me.m - e; n.t0 ??= this.clock; n.near = Math.abs(e) < 0.6 ? (n.near || 0) + dt : 0; if (n.near > 0.05 && n.got === undefined) n.got = Math.max(0, this.clock - n.t0 - n.near); if (hit) this.lastHit = this.clock; want = hit || this.clock - this.lastHit < 0.25 ? 1 : Math.abs(e) < 2 ? 0.5 : 0.2; this.stuck = hit ? 0 : this.stuck + dt; l === this.cur && ui.hint(hit || this.stuck < 0.3 ? 0 : e > 0 ? -1 : 1, Math.abs(e)); if (hit) { this.quiet = 0; w.bloom(4 + this.stripes * 3, 3); if (Math.random() < dt * 14) w.burst(1, undefined, pitchHex(this.bars[n.bar].c)); } }
        } else if (!before) { // a breath or a new syllable is not a mistake, and a note you let go near its end counts as sung
          const left = (n.b + n.l - b) * this.spb, rest = n.on && (left < 0.6 || (!this.firm && b - n.b > n.l * 0.5)); const go = rest || this.clock - this.lastHit < 0.3; want = go ? (rest ? 1.3 : 1) : 0; this.quiet = (this.quiet || 0) + dt; if (!go) this.stuck += dt * 0.6; if (!go && this.quiet > 0.35 && l === this.cur) ui.hint(2); }
        // a line can never be a wall: after a while the bird is carried over
        if (this.stuck > 3.5) { want = 0.9; n.help = 1; if (this.stuck > 5) this.stuck = 1.5; }
        // you moved on before the bird did: it hurries to where you are
        if (this.lead) { const gap = (this.lead.b - b) * this.spb + this.clock - this.lead.at; if (gap < 0.03 || this.clock - this.lastHit > 0.3) this.lead = null; else want = Math.max(want, Math.min(3.2, 1 + gap * 5)); }
        if (before && l.at - b < 0.25 / this.spb && !me.on) { want = 0.0; this.quiet = (this.quiet || 0) + dt; if (this.quiet > 0.6) ui.hint(2); if (this.quiet > 5) { this.quiet = 0; this.again(l); } } else if (before && me.on) this.quiet = 0;
        if (!before) { const f = Math.max(0, Math.min(1, (b - n.b) / n.l)); this.setBar(n.bar, f, 1); }
      } else y = this.lastY ?? 0;
    }
    this.lastY = y;
    this.aim = (this.aim ?? this.rate) + (want - (this.aim ?? this.rate)) * Math.min(1, dt * 11); this.rate += (this.aim - this.rate) * Math.min(1, dt * 11); w.speed = (this.rate * this.Zb) / this.spb;
    if (b > this.end - 0.9 / this.spb) this.land();
    return { y, level, eye, stiff: me.on && this.cur?.kind === 'sing' ? 13 : 5, ribbon: level > 0 ? 1 : 0, stripes: this.stripes, rays: this.stripes > 4 ? 1 : 0 };
  }
  // Are you already on the next note? 1: yes, go there. 2: it looks like it, wait a moment before deciding.
  early(l, n, m, b, dt) {
    let i = this.ni, to = n.b + n.l; while (i + 1 < l.notes.length && l.notes[i + 1].m === n.m) { i++; to = l.notes[i].b + l.notes[i].l; } // the same note twice in a row is one long note here
    const q = l.notes[i + 1]; if (!q) { this.ahead = 0; return 0; }
    const e = Math.abs(fold(m, n.m)), d = Math.abs(fold(m, q.m)), left = (to - b) * this.spb, all = (to - n.b) * this.spb;
    if (!(d < 0.9 && d < e - 0.15 && (n.on || all < 0.5) && (left < 0.8 || (!this.firm && Math.max(b - n.b, (n.sung || 0) / this.spb) > (to - n.b) * 0.5)))) { this.ahead = 0; return 0; }
    this.close = d < 0.6 ? (this.ahead ? this.close : 0) + dt : 0; if ((this.ahead += dt) < 0.05) return 2;
    for (; this.ni <= i; this.ni++) { const o = l.notes[this.ni]; if (!o.e) { o.e = n.e; o.quick = 1; } this.pass(o); }
    q.t0 = this.leftAt || this.clock; q.near = this.close; q.on = 1; this.lead = { b: q.b, at: this.clock - this.ahead }; this.ahead = 0; this.stuck = 0; this.lastHit = this.clock; return 1;
  }
  // how close was that note? 2 perfect, 1 good, 0 through. In-tune notes in a row add stripes to the ribbon.
  pass(n) {
    if (n.ok) return; n.ok = 1; const { world: w, ui } = this.app; const e = (n.e || []).slice().sort((a, b) => a - b), mid = e.length ? e[e.length >> 1] : 9; const k = n.help ? 0 : mid < 0.3 ? 2 : mid < 0.7 ? 1 : 0; this.tally[k]++; n.k2 = k;
    { const i = this.cur ? this.cur.notes.indexOf(n) : -1, b = i > 0 && this.cur.notes[i - 1]; if (b && n.got !== undefined && b.ok && Math.abs(b.m - n.m) >= 1 && Math.abs(b.b + b.l - n.b) < 0.05) this.agi.push(n.got); if (n.l * this.spb > 1 && n.s?.length > 40) { const v = n.s.slice(18), a = v.reduce((x, y) => x + y, 0) / v.length; this.wob.push(Math.sqrt(v.reduce((x, y) => x + (y - a) ** 2, 0) / v.length)); } }
    const was = this.stripes; this.streak = k ? this.streak + (k === 2 ? 1.5 : 1) : Math.max(0, this.streak - 3); this.stripes = Math.min(5, 1 + Math.floor(this.streak / 3)); const got = [1, 2, 3][k] * this.stripes; this.pts += got;
    { const v = (n.s || []).slice(7), p = this.pos || 0, held = (n.s || []).length / 60; if (v.length > 6 && !n.help && !n.quick) { const a = v.slice().sort((x, y) => x - y)[v.length >> 1], ab = v.reduce((x, y) => x + Math.abs(y), 0) / v.length; const i = this.cur ? this.cur.notes.indexOf(n) : -1, b = i > 0 && this.cur.notes[i - 1]; this.done2.push({ m: Math.round(this.raw ?? n.m), sec: held, off: a, abs: ab, jump: b && b.ok ? n.m - b.m : null, got: n.got, dev: v.filter((_, j) => j % 3 === 0).map((x) => Math.round(x * 100)) }); if (held > 0.9) { const vb = vibrato(n.s.slice(14), 60); if (vb) this.vibs.push(vb); } } if (!n.quick && !n.help && held > 0.12) this.sheet.src[n.k] = [+(this.noteAt ?? Math.max(0, p - held)).toFixed(3), +p.toFixed(3), this.raw ?? n.m]; if (!n.quick) this.sheet.notes.push([+(this.noteAt ?? Math.max(0, p - held)).toFixed(3), +p.toFixed(3), Math.round(this.raw ?? n.m)]); this.noteAt = p; }
    this.setBar(n.bar, 1, 0); this.done++; const hex = pitchHex(this.bars[n.bar].c); w.burst(k === 2 ? 12 : 5, w.yOf(n.m), hex); ui.progress(this.done / this.total); ui.score(this.pts, got);
    if (this.stripes > was && this.stripes === 5) { this.full++; ui.pop('Full ribbon!', 1); for (let i = 0; i < 5; i++) w.burst(8, undefined); w.bloom(70, 20); } else if (this.stripes > was) ui.pop(`${this.stripes} stripes`); else if (k === 2) ui.pop(this.streak >= 12 ? `Perfect ×${Math.floor(this.streak / 1.5)}` : 'Perfect');
    if (k) w.wave(w.yOf(n.m), this.bars[n.bar].c, k === 2 ? 1 : 0.6); if (k === 2) try { navigator.vibrate?.(8); } catch {}
    if (this.stripes === 5 && was < 5) { w.spin(0); for (let i = 1; i < 5; i++) setTimeout(() => w.spin(i), i * 130); } ui.fever?.(this.stripes === 5);
    // the end of a line: a clean one gets its own moment
    { const l = this.cur; if (l && l.kind === 'sing' && n === l.notes[l.notes.length - 1]) { const g = l.notes.map((q) => q.k2 ?? 0), all = g.every((x) => x > 0), top = g.every((x) => x === 2); if (all && l.notes.length > 2) { this.pts += top ? 20 : 8; ui.score(this.pts); setTimeout(() => { if (this.state !== 'fly') return; ui.pop(top ? 'Flawless line!' : 'Clean line', top); w.spin(0); w.bloom(top ? 60 : 26, 10); for (let i = 0; i < (top ? 4 : 2); i++) w.burst(9); }, 180); } } }
    if (this.app.finger) this.app.sound.tap(n.m + 12, k === 2 ? 0.09 : 0.05);
  }
  again(l) { const g = this.guides[l.i]; if (g) g.then((q) => this.app.sound.play(q, undefined, { gain: 0.8 })); }
  land() { this.state = 'done'; if (this.seg) { this.seg.to = this.app.sound.mark; this.takes.push(this.seg); this.seg = null; } const all = this.app.sound.take(); const len = this.takes.reduce((a, t) => a + Math.floor(t.to) - Math.floor(t.from), 0); let pcm = all; if (len > 1000 && !this.app.finger) { pcm = new Float32Array(len); let i = 0; for (const t of this.takes) { const c = all.subarray(Math.floor(t.from), Math.floor(t.to)); pcm.set(c, i); i += Math.floor(t.to) - Math.floor(t.from); } } const e = this.err; const good = e.filter((x) => x < 0.5).length; this.finish({ pcm, acc: e.length ? good / e.length : 0, secs: (e.length * 1) / 60, pts: this.pts, tally: this.tally, full: this.full, straight: this.straight, sheet: this.sheet, sung: this.done2, vibs: this.vibs, loud: this.loud, skill: { agi: middle(this.agi), ste: middle(this.wob), bre: this.breath > 1 ? this.breath : undefined } }); }
  stop() { this.state = 'off'; this.app.sound.take(); this.app.sound.stop(0.2); this.finish && this.finish(null); }
}

// The concert: the red bird is you, the others are the choir.
export class Concert {
  constructor(app, { parts, sc, p, shift, quick }) { Object.assign(this, { app, parts, sc, p, shift, quick }); }
  begin(at) {
    const { world: w, sound: s } = this.app; this.t0 = at ?? s.ctx.currentTime + 0.35; w.show = 1; w.setBars([]);
    const own = this.parts.some((q) => q.own); this.hs = this.parts.map((q) => s.play(q, this.t0, { gain: q.own ? 0.62 : own ? 0.36 : 0.44, wet: q.own ? 0.55 : 1 }));
    this.on = true; this.cam = 0; return new Promise((r) => (this.finish = r));
  }
  tick(dt) {
    if (!this.on) return null; const { world: w, sound: s } = this.app; const t = s.ctx.currentTime - this.t0; // the sound clock has stopped: say so and wait for a tap, never sit there in silence
    this.still = t === this.t ? (this.still || 0) + dt : 0; if (this.still > 0.5 && !this.nap) { this.nap = 1; s.run(400); this.app.ui.asleep(1); } else if (this.nap && !this.still) { this.nap = 0; this.app.ui.asleep(0); } this.t = t; let level = 0, y = this.y ?? 0;
    this.parts.forEach((q, i) => { const f = w.flock[i]; const n = q.notes.find((n) => t >= n.t - 0.02 && t < n.t + n.d); f.want = n ? 1 : 0; if (n) level += q.part === 'melody' ? 0.3 : 0.07; if (i === 0 && n) y = w.yOf(n.m) * 0.55; else if (n && i) f.hy = this.y * 0.8 + w.yOf(n.m) * 0.1; });
    this.y = y; const u = t / this.sc.total;
    const shots = [[0, { yaw: 0.52, back: 17.5, up: 3.4, lift: 2.4, ahead: -3, sunUp: 140, sun: -0.36 }], [0.28, { yaw: -0.42, back: 16.5, up: 3.2, lift: 2.4, ahead: -2, sunUp: 140, sun: 0.3 }], [0.55, { yaw: 0.1, back: 19, up: 6.4, lift: 2.0, ahead: 0, sunUp: 150, sun: -0.1 }], [0.8, { yaw: 0.66, back: 14, up: 2.6, lift: 2.4, ahead: -3, sunUp: 130, sun: -0.46 }]];
    const k = shots.filter((q) => u >= q[0]).length - 1; if (k >= 0 && k !== this.cam) { this.cam = k; } if (k >= 0) Object.assign(w.shot, shots[k][1], { ease: 0.55 });
    w.speed += (9 - w.speed) * Math.min(1, dt); if (t > this.sc.total + 0.5) this.end();
    return { y, level: Math.min(1, level), eye: y * 0.6 + 0.8, stiff: 3, ribbon: level > 0.05 ? 1 : 0.0 };
  }
  end() { if (!this.on) return; this.on = false; const w = this.app.world; w.flock.forEach((f) => { f.want = 0; f.hy = undefined; }); Object.assign(w.shot, { yaw: 0.66, back: 14.5, up: 3.7, ahead: 5.4, lift: 2.3, sunUp: 96, sun: -0.52, ease: 1.2 }); this.finish(); }
  skip() { this.app.sound.stop(0.6); this.end(); }
}
export { wait };
