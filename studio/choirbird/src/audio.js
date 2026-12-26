// Everything that listens and everything that plays.
import { freq, midi } from './pitch.js';
const blobOf = async (u) => URL.createObjectURL(new Blob([await (await fetch(u)).text()], { type: 'text/javascript' }));
const isApple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export class Sound {
  constructor(base) { this.base = base; this.frames = []; this.now = { f0: 0, m: 0, clear: 0, rms: 0 }; this.rec = null; this.live = false; this.sung = 0; this.w = null; this.jobs = {}; this.k = 0; this.playing = []; }
  async wake() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C({ latencyHint: 'interactive' });
      const c = this.ctx; this.out = c.createGain(); this.out.gain.value = 1;
      this.dry = c.createGain(); this.wet = c.createGain(); this.wet.gain.value = 0.5; this.rev = c.createConvolver(); this.rev.buffer = this.hall(2.9);
      this.lim = c.createDynamicsCompressor(); Object.entries({ threshold: -9, knee: 8, ratio: 5, attack: 0.004, release: 0.2 }).forEach(([k, v]) => (this.lim[k].value = v));
      this.dry.connect(this.out); this.dry.connect(this.wet); this.wet.connect(this.rev); this.rev.connect(this.out); this.out.connect(this.lim); this.lim.connect(c.destination);
      const wu = this.base + 'choir.worker' + V + '.js'; try { this.w = new Worker(wu); } catch (e) { if (!ART) throw e; this.w = new Worker(await blobOf(wu)); } this.w.onmessage = (e) => { const j = this.jobs[e.data.id]; delete this.jobs[e.data.id]; if (j) e.data.err ? j[1](new Error(e.data.err)) : j[0](e.data); };
    }
    await this.run();
    return this.ctx;
  }
  // Phones put the sound to sleep when the microphone closes, a call comes in or the page was away. Asking for it back can also never answer, so never wait long.
  async run(ms = 700) {
    const c = this.ctx; if (!c) return false; const t0 = performance.now();
    while (c.state !== 'running' && performance.now() - t0 < ms) { try { c.resume().catch(() => {}); } catch {} await new Promise((r) => setTimeout(r, 60)); }
    return c.state === 'running';
  }
  hall(sec) {
    const c = this.ctx, n = Math.floor(sec * c.sampleRate), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate, k = 0.12 + 0.6 * Math.min(1, t / 1.6); const x = (Math.random() * 2 - 1) * Math.exp(-t * 2.5) * Math.min(1, t / 0.018); lp += (x - lp) * (1 - k); d[i] = lp * 0.55; } }
    return b;
  }
  // microphone: the sound goes into the page and nowhere else
  async listen(fake) {
    await this.wake(); const c = this.ctx;
    if (!this.hasEar) { const u = this.base + 'ear.worklet' + V + '.js'; try { await c.audioWorklet.addModule(u); } catch (e) { if (!ART) throw e; await c.audioWorklet.addModule(await blobOf(u)); } this.hasEar = true; }
    if (navigator.audioSession) try { navigator.audioSession.type = 'play-and-record'; } catch {}
    if (fake) { this.src = c.createGain(); this.fakeIn = this.src; }
    else {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
      this.src = c.createMediaStreamSource(this.stream);
    }
    const e = (this.ear = new AudioWorkletNode(c, 'ear', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] }));
    const z = c.createGain(); z.gain.value = 0; this.src.connect(e); e.connect(z); z.connect(c.destination);
    e.port.onmessage = (q) => {
      if (q.data.c) { if (this.rec) { this.rec.push(q.data.c); this.rn += q.data.c.length; } return; }
      const f = q.data.f; const ok = f.f0 > 0 && f.clear > 0.72; const m = ok ? midi(f.f0) : 0;
      const h = this.frames; h.push({ m, rms: f.rms, clear: f.clear, at: performance.now() }); if (h.length > 40) h.shift();
      // three in a row before we believe it: a click or a cough is not a note
      const l = h.slice(-3); const v = l.length === 3 && l.filter((x) => x.m > 0).length >= 2;
      if (v) { const a = l.filter((x) => x.m > 0).map((x) => x.m).sort((p, q) => p - q); this.now = { m: a[a.length >> 1], rms: f.rms, clear: f.clear, on: true, at: performance.now() }; if (this.live) this.sung += 512 / c.sampleRate; }
      else this.now = { ...this.now, on: false, rms: f.rms };
      this.onframe && this.onframe({ m: v && ok ? m : 0, rms: f.rms, clear: f.clear });
    };
    this.live = true;
  }
  deaf() { if (this.stream) this.stream.getTracks().forEach((t) => t.stop()); if (this.ear) { this.ear.port.postMessage('stop'); this.ear.disconnect(); } this.ear = this.stream = null; this.live = false; this.now = { m: 0, rms: 0, on: false }; }
  // iPhones turn the speaker down while the microphone is open, so close it for the concert
  // It opens again at the next tap that needs it (fly, warm, skyrun): opening it here could hang the screen after a concert.
  async pause() { if (isApple && this.stream) { this.deaf(); if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch {} await new Promise((r) => setTimeout(r, 120)); } return this.run(); }
  record() { this.rec = []; this.rn = 0; }
  // how far into the recording we are, in samples
  get mark() { return this.rn || 0; }
  take() { const r = this.rec || []; this.rec = null; const n = r.reduce((a, b) => a + b.length, 0), o = new Float32Array(n); let i = 0; for (const c of r) { o.set(c, i); i += c.length; } return o; }
  job(o, tr = []) { const id = ++this.k; return new Promise((a, b) => { this.jobs[id] = [a, b]; this.w.postMessage({ id, ...o }, tr); }); }
  learn(key, pcm, sr = this.ctx.sampleRate) { return this.job({ op: 'voice', key, pcm, sr }); }
  join(key, a, b) { return this.job({ op: 'join', key, a, b }); }
  // the recorded choir, fetched once
  choir() { return (this.bank ||= (async () => { const b = await (await fetch(this.base + 'voice/bank-1.mp3')).arrayBuffer(); const a = await new Promise((r, j) => this.ctx.decodeAudioData(b, r, j)); const x = a.getChannelData(0).slice(); await this.job({ op: 'bank', key: 'choir', pcm: x, sr: a.sampleRate }, [x.buffer]); })().catch((e) => { this.bank = null; throw e; })); }
  // the player's own recording, moved into the song's time
  async lead(key, part, src, total) { const r = await this.job({ op: 'sing', key, notes: part.notes, src, voice: {}, total }); return { ...part, own: 1, pcm: r.pcm }; }
  async sing(key, part, total) { if (key === 'choir') await this.choir(); const r = await this.job({ op: 'sing', key, notes: part.notes, voice: part.voice, total }); return { ...part, pcm: r.pcm }; }
  buffer(pcm, sr = this.ctx.sampleRate) { const b = this.ctx.createBuffer(1, Math.max(1, pcm.length), sr); b.copyToChannel(pcm, 0); return b; }
  play(part, at = this.ctx.currentTime + 0.05, { gain = 1, wet = 1, offset = 0, dur, loop = false, sr } = {}) {
    const c = this.ctx, s = c.createBufferSource(); s.buffer = part.buf || (part.buf = this.buffer(part.pcm, sr)); s.loop = loop; const g = c.createGain(); g.gain.value = (part.gain ?? 1) * gain; const p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (p.pan) p.pan.value = part.pan || 0;
    s.connect(g); g.connect(p); if (wet === 1) p.connect(this.dry); else { p.connect(this.out); const w = c.createGain(); w.gain.value = wet; p.connect(w); w.connect(this.wet); }  dur ? s.start(at, offset, dur) : s.start(at, offset); const h = { s, g, at }; this.playing.push(h); s.onended = () => { this.playing = this.playing.filter((x) => x !== h); }; return h;
  }
  stop(t = 0.4) { const n = this.ctx?.currentTime || 0; this.playing.forEach((h) => { try { h.g.gain.cancelScheduledValues(n); h.g.gain.setValueAtTime(h.g.gain.value, n); h.g.gain.linearRampToValueAtTime(0, n + t); h.s.stop(n + t + 0.05); } catch {} }); this.playing = []; }
  // a soft wooden tap and a small bell, made on the spot
  tap(m = 84, v = 0.12, at) { const c = this.ctx; if (!c) return; const t = at || c.currentTime; const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(freq(m), t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.5); o.connect(g); g.connect(this.dry); o.start(t); o.stop(t + 0.55); const o2 = c.createOscillator(), g2 = c.createGain(); o2.frequency.value = freq(m) * 2.76; g2.gain.setValueAtTime(v * 0.35, t); g2.gain.exponentialRampToValueAtTime(0.0005, t + 0.12); o2.connect(g2); g2.connect(this.dry); o2.start(t); o2.stop(t + 0.15); }
}
