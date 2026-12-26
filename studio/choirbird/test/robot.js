// A pretend singer: a buzzy vowel that follows whatever the app asks for.
window.robot = async (opts = {}) => {
  const a = window.choirbird, s = a.sound; a.fake = true; await s.wake(); const c = s.ctx; const g = c.createGain(); g.gain.value = 0;
  const o = c.createOscillator(); const H = 40, re = new Float32Array(H), im = new Float32Array(H); for (let h = 1; h < H; h++) im[h] = 1 / h; o.setPeriodicWave(c.createPeriodicWave(re, im)); o.frequency.value = 200; o.start();
  const f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), sum = c.createGain(); f1.type = f2.type = 'bandpass'; f1.frequency.value = 700; f1.Q.value = 3; f2.frequency.value = 1200; f2.Q.value = 5; o.connect(f1); o.connect(f2); f1.connect(sum); f2.connect(sum); sum.connect(g);
  const join = setInterval(() => { if (s.fakeIn && s.fakeIn !== window._fi) { window._fi = s.fakeIn; g.connect(s.fakeIn); } }, 20);
  const F = (m) => 440 * 2 ** ((m - 69) / 12); let t0 = performance.now(), lastH = '', sl = 0; const base = opts.base || 50; window.rlog = [];
  setInterval(() => {
    let m = 0; const h2 = document.querySelector('.low h2')?.textContent || ''; if (h2 !== lastH) { lastH = h2; sl = performance.now(); rlog.push([((performance.now() - t0) / 1000).toFixed(1), h2]); } const u = (performance.now() - sl) / 1000;
    const T = a.trainer && !a.trainer.off && document.querySelector('.dots') ? a.trainer : null, turn = document.querySelector('.turn')?.textContent || ''; if (turn !== window._lt) { window._lt = turn; window._tt = performance.now(); } const tu = (performance.now() - window._tt) / 1000;
    if (T) { const g = T.goal, e = (opts.err ?? 0.1) * Math.sin(performance.now() / 260); if (Array.isArray(g)) { const j = Math.floor((tu - 0.4) / 0.5); m = tu > 0.4 && j < g.length && ((tu - 0.4) % 0.5) < 0.42 ? g[j] + 0.15 + e : 0; } else if (/Slide down/.test(turn)) m = tu > 0.5 && tu < 3 ? base + 5 - (tu - 0.5) * 6 : 0; else if (/slide up/.test(turn)) m = tu > 0.5 && tu < 3.4 ? base + 5 + (tu - 0.5) * 7 : 0; else if (/^Glide/.test(turn) && !g) m = tu > 0.5 && tu < (opts.breath || 5.5) ? base + 6 + e : 0; else if (g) { window._g = g; m = (window._gm = (window._gm || g) + (g - (window._gm || g)) * 0.09) + e; } }
    else if (a.flight && a.flight.state === 'fly') { const f = a.flight, l = f.cur; if (l && l.kind === 'sing' && f.b > l.at - 0.3) { const n = l.notes[Math.min(f.ni, l.notes.length - 1)]; m = n.m + (opts.err || 0.12) * Math.sin(performance.now() / 700) + (opts.off || 0); } }
    else if (a.run && a.run.state === 'run') m = window.runNote || 0;
    else if (/Hum any/.test(h2)) m = u > 0.8 && u < 3 ? base + 5 : 0; else if (/flying/.test(h2)) m = u < 1.2 ? base + 5 + Math.sin(u * 5) * 2 : 0; else if (/Slide down/.test(h2)) m = u > 0.5 && u < 3 ? base + 5 - (u - 0.5) * 5 : 0; else if (/slide up/.test(h2)) m = u > 0.5 && u < 3.4 ? base + 5 + (u - 0.5) * 6 : 0; else if (/aaah/.test(h2)) m = u > 0.6 && u < 5 ? base + 6 + 0.12 * Math.sin(u * 30) : 0;
    if (m) o.frequency.setTargetAtTime(F(m), c.currentTime, 0.012); g.gain.setTargetAtTime(m ? 0.5 : 0, c.currentTime, 0.02);
  }, 25);
};
