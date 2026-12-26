import { PitchTracker } from './pitch.js';
class Ear extends AudioWorkletProcessor {
  constructor() { super(); this.t = new PitchTracker(sampleRate); this.b = new Float32Array(2048); this.n = 0; this.on = true; this.port.onmessage = (e) => { this.on = e.data !== 'stop'; }; }
  process(inp) {
    const x = inp[0] && inp[0][0];
    if (x) {
      this.t.push(x, (f) => this.port.postMessage({ f }));
      this.b.set(x, this.n); this.n += x.length;
      if (this.n >= 2048) { const c = this.b.slice(0, this.n); this.port.postMessage({ c }, [c.buffer]); this.n = 0; }
    }
    return this.on;
  }
}
registerProcessor('ear', Ear);
