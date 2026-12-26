// Make: build a loop out of your own voice, one bird at a time.
import { parseSong, voicing } from './choir.js';
import { PitchTracker, midi } from './pitch.js';
import { PITCH } from './worlds.js';
import { S, save, day } from './store.js';
import { look } from './progress.js';
const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const MOODS = [
  { id: 'sun', name: 'Sunny', bpm: 92, w: 0, chords: 'C:4 G:4 Am:4 F:4', scale: [0, 2, 4, 7, 9] },
  { id: 'mist', name: 'Misty', bpm: 76, w: 3, chords: 'Am:4 F:4 C:4 G:4', scale: [0, 2, 4, 7, 9] },
  { id: 'rose', name: 'Tender', bpm: 84, w: 2, chords: 'F:4 G:4 Em:4 Am:4', scale: [0, 2, 4, 7, 9] },
  { id: 'gold', name: 'Bright', bpm: 104, w: 1, chords: 'C:4 F:4 C:4 G:4', scale: [0, 2, 4, 7, 9] },
];
export class Maker {
  constructor(app) { this.app = app; this.mood = MOODS[0]; this.layers = []; this.phones = false; this.on = false; }
  get spb() { return 60 / this.mood.bpm; }
  get len() { return 16 * this.spb; }
  key() { const r = this.app.S.range || { lo: 52, hi: 71 }; return Math.round(r.lo + (r.hi - r.lo) * 0.42) - 64; } // half steps to move the C-major loop
  panel(b) {
    const a = this.app; this.b = b; b.innerHTML = '';
    b.append($(`<div><h2>Sing a loop. Add a bird.</h2><p style="margin-top:8px">Pick a mood and your flock hums the chords. Then sing whatever you like on top. We tidy the notes, and it goes round and round.</p></div>`));
    const m = $('<div class="moods" role="radiogroup" aria-label="Mood"></div>'); MOODS.forEach((x) => { const q = $(`<button role="radio" aria-checked="${x === this.mood}">${x.name}</button>`); q.onclick = () => { if (this.busy) return; this.halt(); this.layers = []; this.mood = x; this.bed = null; this.panel(b); }; m.append(q); }); b.append(m);
    const row = $(`<div class="row"><button class="go p" style="background:var(--ink);color:var(--paper)">${this.on ? 'Stop' : 'Start the flock'}</button><button class="go alt r" ${this.on ? '' : 'disabled'}>Add my voice</button></div>`); b.append(row);
    row.querySelector('.p').onclick = () => (this.on ? (this.halt(), this.panel(b)) : this.start()); row.querySelector('.r').onclick = () => this.add();
    this.msg = $('<p class="mk" role="status" style="margin-top:14px;font-weight:650;min-height:1.5em"></p>'); b.append(this.msg);
    if (this.layers.length) { const l = $('<div class="lay"></div>'); this.layers.forEach((x, i) => { const q = $(`<div><i style="background:${PITCH[(i * 2 + 3) % 7]}"></i><b>Bird ${i + 1}</b><button class="soft h" aria-pressed="${!!x.harm}">${x.harm ? 'Harmony on' : 'Add harmony'}</button><button class="soft d">Remove</button></div>`); q.querySelector('.h').onclick = () => this.harmony(x); q.querySelector('.d').onclick = () => { this.quiet(x); this.layers.splice(i, 1); this.panel(b); this.birds(); }; l.append(q); }); b.append($('<h3>In this loop</h3>'), l); }
    const hp = $(`<label class="chk"><input type="checkbox" ${this.phones ? 'checked' : ''}><span>I’m wearing headphones, so keep the music on while I sing</span></label>`); hp.querySelector('input').onchange = (e) => (this.phones = e.target.checked); b.append(hp);
    if (this.layers.length) { const sv = $('<div class="row"><button class="go alt">Save as a sound file</button></div>'); sv.querySelector('button').onclick = () => this.export(); b.append(sv); }
    a.world.setWorld(this.mood.w); a.world.setBars([]); a.flock(this.on ? 4 + this.layers.length : 2); a.drive = (dt) => this.tick(dt);
  }
  say(t) { if (this.msg) this.msg.textContent = t; }
  birds() { this.app.flock(4 + this.layers.length); }
  async start() {
    const { sound: s, app } = { sound: this.app.sound, app: this.app }; if (this.busy) return; this.busy = true; await s.wake(); await s.choir(); this.say('Your flock is warming up…');
    if (!this.bed) this.bed = await this.makeBed(); this.busy = false; this.on = true; this.t0 = s.ctx.currentTime + 0.15; for (const x of this.bed) x.h = s.play(x, this.t0, { loop: true, gain: 0.42 }); for (const l of this.layers) this.sound(l); this.panel(this.b); this.say('');
  }
  // wrap the end of the sound round to the start, so the loop has no gap
  wrap(pcm) { const sr = this.app.sound.ctx.sampleRate, n = Math.round(this.len * sr), o = new Float32Array(n); for (let i = 0; i < pcm.length; i++) o[i % n] += pcm[i]; return o; }
  async makeBed() {
    const p = parseSong({ tune: 'E4:4 G4:4 E4:4 C4:4', chords: this.mood.chords }), k = this.key(), v = voicing(p), sp = this.spb, out = []; this.p = p;
    for (const [part, name, f, pan, g] of [['bass', 'bass', 0.86, 0, 1], ['tenor', 'tenor', 0.95, 0.5, 0.75], ['alto', 'alto', 1, -0.5, 0.75]]) for (const u of [0, 1]) { if (u && part === 'bass') continue;
      const notes = v.map((c) => ({ t: c.b * sp, d: c.l * sp * 0.98, m: c[part] + k, v: 0.85 })); const r = await this.app.sound.sing(this.app.voiceKey, { part, notes, voice: { vowel: part === 'bass' ? 'aah' : 'ooh', formant: f + u * 0.05, detune: u ? 0.07 : -0.02, seed: 5 + out.length * 6, late: 0.01 + u * 0.02, attack: 0.16, release: 0.4 } }, this.len + 0.6); out.push({ pcm: this.wrap(r.pcm), pan: pan * (u ? 1.5 : 0.8), gain: g * (u ? 0.6 : 1) }); }
    return out;
  }
  sound(l) { const s = this.app.sound, c = s.ctx.currentTime, into = this.t0 > c ? 0 : (c + 0.06 - this.t0) % this.len; const at = this.t0 > c ? this.t0 : c + 0.06; l.h = s.play(l, at, { loop: true, offset: into, gain: 0.8 }); if (l.harm) l.harm.h = s.play(l.harm, at, { loop: true, offset: into, gain: 0.5 }); }
  quiet(l) { for (const x of [l, l.harm]) if (x?.h) { const n = this.app.sound.ctx.currentTime; x.h.g.gain.setTargetAtTime(0, n, 0.06); x.h.s.stop(n + 0.4); x.h = null; } }
  halt() { if (!this.on) return; this.on = false; this.app.sound.stop(0.35); this.app.sound.dry && this.app.sound.dry.gain.setTargetAtTime(1, this.app.sound.ctx.currentTime, 0.02); }
  async add() {
    const a = this.app, s = a.sound; if (this.busy || !this.on) return; if (this.layers.length >= 6) return this.say('Six birds is a full nest. Remove one to add another.');
    if (a.finger) return this.say('Making loops needs a microphone.'); this.busy = true; if (!s.live && !(await a.micOn())) { this.busy = false; return; }
    const c = s.ctx, L = this.len; let start = this.t0 + Math.ceil((c.currentTime - this.t0 + this.spb * 4) / L) * L; if (start - c.currentTime > this.spb * 9) start = start - L / 2; this.half = ((start - this.t0) % L) / L > 0.25;
    // count the last four beats, then listen for one time round
    for (let i = 4; i > 0; i--) { const t = start - i * this.spb; await this.until(t); s.tap(i === 1 ? 88 : 81, 0.1); this.say(`${i}…`); }
    if (!this.phones) s.dry.gain.setTargetAtTime(0.0001, start - 0.12, 0.03);
    await this.until(start - 0.02); s.record(); this.rec = start; this.say('Sing! Follow the sun: it beats in time.'); await this.until(start + L); const pcm = s.take(); this.rec = 0; if (!this.phones) s.dry.gain.setTargetAtTime(1, c.currentTime, 0.05); this.say('Tidying your notes…');
    const lat = Math.min(0.25, (c.baseLatency || 0.01) + (c.outputLatency || 0.03) + 0.03); const l = await this.tidy(pcm, lat, this.half ? L / 2 : 0); this.busy = false;
    if (!l) { this.say('We didn’t hear enough of a tune. Try again, a little louder.'); return; }
    S.made++; const d = day(); d.n++; d.s += L * 0.7; S.sung += L * 0.7; this.layers.push(l); S.nest = Math.max(S.nest || 0, this.layers.length); save(); const nw = look(); this.sound(l); this.panel(this.b); this.birds(); this.say(this.layers.length === 1 ? 'That’s you, going round. Add another bird.' : 'Lovely. Another?'); if (nw.length) this.app.toast(`${nw[0].name} has joined your flock.`);
  }
  until(t) { const c = this.app.sound.ctx; return new Promise((r) => { const k = () => (c.currentTime >= t ? r() : setTimeout(k, Math.max(4, Math.min(60, (t - c.currentTime) * 800)))); k(); }); }
  // hear the notes, move each to the nearest one that belongs, and sing them again
  async tidy(pcm, lat, shiftT) {
    const s = this.app.sound, sr = s.ctx.sampleRate, k = ((this.key() % 12) + 12) % 12, fr = []; const tr = new PitchTracker(sr); tr.push(pcm, (f) => fr.push({ t: f.t - lat, m: f.f0 && f.clear > 0.75 ? midi(f.f0) : 0, rms: f.rms }));
    const ok = (m) => this.mood.scale.includes((((m - k) % 12) + 12) % 12); const snap = (m) => { let b = Math.round(m), d = 9; for (let x = Math.floor(m) - 2; x <= m + 3; x++) if (ok(x) && Math.abs(x - m) < d) { d = Math.abs(x - m); b = x; } return b; };
    const notes = []; let cur = null, gap = 0; for (const f of fr) { if (!f.m) { if (cur && ++gap > 6) { cur = null; } continue; } gap = 0; if (cur) cur.av += (f.m - cur.av) * 0.12; const n = snap(f.m); if (!cur || (Math.abs(f.m - cur.c) > 0.9 && ++cur.off > 5)) { cur = { t: f.t, e: f.t, ms: [], c: f.m, av: f.m, off: 0 }; notes.push(cur); } else if (Math.abs(f.m - cur.c) <= 0.9) cur.off = 0; cur.ms.push(f.m); const q = [...cur.ms].sort((x, y) => x - y); cur.c = q[q.length >> 1]; cur.e = f.t; }
    const grid = this.spb / 4; const N = notes.filter((n) => n.e - n.t > 0.09).map((n) => ({ t: Math.max(0, n.t + (Math.round(n.t / grid) * grid - n.t) * 0.75), d: Math.max(0.12, n.e - n.t), m: snap(n.c), v: 1 })); if (!N.length || N.reduce((a, n) => a + n.d, 0) < 1) return null;
    for (let i = 0; i < N.length - 1; i++) if (N[i].t + N[i].d > N[i + 1].t) N[i].d = Math.max(0.06, N[i + 1].t - N[i].t); N.forEach((n) => (n.t += shiftT));
    const key = 'mk' + Date.now(); const r = await s.learn(key, pcm); const use = r.segs.reduce((a, b) => a + b.len, 0) > 0.8 ? key : this.app.voiceKey; const l = { notes: N, key: use, pan: [0, -0.35, 0.35, -0.6, 0.6, 0.15][this.layers.length], gain: 1 }; l.pcm = this.wrap((await s.sing(use, { notes: N, voice: { seed: 3 + this.layers.length * 9, vib: 0.1, scoop: 0.15 } }, this.len + 0.5 + shiftT)).pcm); return l;
  }
  async harmony(l) {
    if (l.harm) { const h = l.harm; l.harm = null; if (h.h) this.quiet(h); return this.panel(this.b); } const s = this.app.sound, k = ((this.key() % 12) + 12) % 12, maj = [0, 2, 4, 5, 7, 9, 11]; const third = (m) => { let c = 0, x = m; while (c < 2) { x++; if (maj.includes((((x - k) % 12) + 12) % 12)) c++; } return x; };
    this.say('Finding the notes above yours…'); const notes = l.notes.map((n) => ({ ...n, m: third(n.m) })); l.harm = { pan: -l.pan || 0.4, gain: 1, pcm: this.wrap((await s.sing(l.key, { notes, voice: { seed: 71, formant: 1.04, detune: 0.05, late: 0.02 } }, this.len + 0.6)).pcm) }; if (this.on) { this.quiet({ h: l.h }); l.h = null; this.sound(l); } this.panel(this.b); this.say('');
  }
  tick(dt) {
    const { world: w, sound: s } = this.app; w.show = 0.35; w.speed += ((this.on ? 6.5 : 3) - w.speed) * 0.04; if (!this.on) return { y: Math.sin(w.time * 0.6) * 0.5, level: 0 };
    const t = s.ctx.currentTime - this.t0, beat = t / this.spb, ph = beat - Math.floor(beat), pos = ((t % this.len) + this.len) % this.len; let level = 0.55 * Math.exp(-ph * 4); this.layers.forEach((l, i) => { const n = l.notes.find((n) => pos >= n.t % this.len && pos < (n.t % this.len) + n.d); const f = w.flock[4 + i]; if (f) { f.want = n ? 1 : 0; } if (n) level += 0.12; }); [1, 2, 3].forEach((i) => (w.flock[i].want = 0.6));
    const v = this.app.voice(); if (this.rec && v.on) return { y: Math.max(-3, Math.min(5, (v.m - (64 + this.key())) * 0.4)), level: Math.min(1, level + 0.3), ribbon: 1, stiff: 12 }; const l = this.layers[this.layers.length - 1], n = l && l.notes.find((n) => pos >= n.t % this.len && pos < (n.t % this.len) + n.d);
    return { y: n ? (n.m - (64 + this.key())) * 0.4 : 0, level, ribbon: n ? 1 : 0, stiff: 6 };
  }
  // mix two times round and hand it over as a WAV file
  async export() {
    const sr = this.app.sound.ctx.sampleRate, n = Math.round(this.len * sr), O = new OfflineAudioContext(2, n * 2 + sr * 2, sr); const out = O.createGain(); out.gain.value = 0.9; const cv = O.createConvolver(); cv.buffer = this.app.sound.rev.buffer; const wet = O.createGain(); wet.gain.value = 0.5; out.connect(O.destination); out.connect(wet); wet.connect(cv); cv.connect(O.destination);
    const put = (x, g) => { const s = O.createBufferSource(); const b = O.createBuffer(1, x.pcm.length, sr); b.copyToChannel(x.pcm, 0); s.buffer = b; s.loop = true; const gg = O.createGain(); gg.gain.value = (x.gain ?? 1) * g; const p = O.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, x.pan || 0)); s.connect(gg); gg.connect(p); p.connect(out); s.start(0); s.stop(this.len * 2); }; this.bed.forEach((x) => put(x, 0.42)); this.layers.forEach((l) => { put(l, 0.8); if (l.harm) put(l.harm, 0.5); });
    const r = await O.startRendering(), L = r.getChannelData(0), R = r.getChannelData(1); let pk = 0.01; for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const g = 0.92 / pk, d = new DataView(new ArrayBuffer(44 + L.length * 4)); const str = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); str(0, 'RIFF'); d.setUint32(4, 36 + L.length * 4, true); str(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true); d.setUint32(24, sr, true); d.setUint32(28, sr * 4, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true); str(36, 'data'); d.setUint32(40, L.length * 4, true); for (let i = 0; i < L.length; i++) { d.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i] * g)) * 32767, true); d.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i] * g)) * 32767, true); }
    this.app.give(new Blob([d.buffer], { type: 'audio/wav' }), 'choirbird-loop.wav');
  }
}
