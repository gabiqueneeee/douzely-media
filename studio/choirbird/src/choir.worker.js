import { analyse, sing, singSelf } from './choir.js';
import { openBank, singBank } from './bank.js';
const mats = {};
const dense = (m) => m.segs.map((s) => ({ m: s.m, len: s.len, spread: s.spread }));
onmessage = (e) => {
  const { id, op } = e.data;
  try {
    if (op === 'voice') { // learn a voice from a recording
      const m = analyse(e.data.pcm, e.data.sr); mats[e.data.key] = m;
      postMessage({ id, segs: dense(m) });
    } else if (op === 'bank') { mats[e.data.key] = openBank(e.data.pcm, e.data.sr); postMessage({ id });
    } else if (op === 'join') { // one voice made from several recordings
      const a = mats[e.data.a], b = mats[e.data.b];
      mats[e.data.key] = a && b && a.sr === b.sr ? merge(a, b) : a || b; postMessage({ id, segs: dense(mats[e.data.key]) });
    } else if (op === 'sing') {
      const m = mats[e.data.key]; const pcm = m.bank ? singBank(m, e.data.notes, e.data.voice, e.data.total) : e.data.src ? singSelf(m, e.data.notes, e.data.src, {}, e.data.total) : sing(m, e.data.notes, e.data.voice, e.data.total);
      postMessage({ id, pcm }, [pcm.buffer]);
    }
  } catch (err) { postMessage({ id, err: String(err && err.stack || err) }); }
};
function merge(a, b) {
  const pcm = new Float32Array(a.pcm.length + b.pcm.length); pcm.set(a.pcm); pcm.set(b.pcm, a.pcm.length); const o = a.pcm.length, ot = o / a.sr;
  return { pcm, sr: a.sr, frames: [], segs: [...a.segs, ...b.segs.map((s) => ({ ...s, a: s.a + ot, b: s.b + ot, marks: s.marks.map((k) => k + o) }))] };
}
