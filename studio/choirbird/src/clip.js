// Films the concert as an upright video, with the sleeve text on it, inside the browser.
import { WORLDS } from './worlds.js';
import { worldFor, lines } from './sleeve.js';
export async function clip(app, k) {
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null;
  const type = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)); if (!type) return null;
  const { world: w, sound: s } = app; await s.wake(); const W = 720, H = 1280, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const pal = WORLDS[worldFor(k.song.id)];
  const old = [w.W, w.H, w.r.getPixelRatio()]; app.filming = true; w.resize(W, H, 1); const cv = w.r.domElement; cv.style.objectFit = 'cover';
  const dest = s.ctx.createMediaStreamDestination(); s.lim.connect(dest); const st = c.captureStream(30); dest.stream.getAudioTracks().forEach((t) => st.addTrack(t));
  const r = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 6e6, audioBitsPerSecond: 160000 }), out = []; r.ondataavailable = (e) => e.data.size && out.push(e.data); const done = new Promise((a) => (r.onstop = a));
  app.onframe = () => {
    g.drawImage(cv, 0, 0, W, H); g.fillStyle = pal.paper; g.font = '76px Caprasimo'; g.textBaseline = 'alphabetic'; const L = lines(g, k.song.title, W - 110); const y0 = H - 210 - (L.length - 1) * 76; L.forEach((t, i) => g.fillText(t, 54, y0 + i * 76)); g.font = '600 32px "Hanken Grotesk Variable"'; g.fillText(`${k.parts.some((x) => x.own) ? 'I sing the lead. A choir is behind me.' : 'Flown on Choirbird.'}`, 54, H - 150);
    g.font = '34px Caprasimo'; g.fillText('choirbird.douzely.com', 54, H - 84);
  };
  r.start(500); try { await app.playConcert(k); } finally { if (r.state !== 'inactive') r.stop(); await Promise.race([done, new Promise((a) => setTimeout(a, 4000))]); app.onframe = null; app.filming = false; try { s.lim.disconnect(dest); } catch {} w.resize(innerWidth, innerHeight, old[2]); }
  return out.length ? new Blob(out, { type: type.split(';')[0] }) : null;
}
