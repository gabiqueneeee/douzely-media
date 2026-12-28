# python3 day/2026-12-28/singvoice.py : makes our library voices sing exactly the notes a scene needs (pip install pyworld). The voice is taken apart (pitch, colour, breath), gets a new pitch curve and is put together again. No credits.
# sing(file, from, to, seconds, notes, ...) : notes = [(second, Hz), ...], the pitch glides between them. hold: the part of the recording (from, to) that is stretched. body: over 1 makes the singer smaller
import os, numpy as np, librosa, soundfile as sf, pyworld as pw, subprocess
here = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../..'); sr = 44100; P = 5.0
def sing(name, a, b, secs, notes, hold=None, vib=(5.6, .0, .0), body=1., loud=((0, 1),), breath=1., glide=.06, dark=None):
    y = librosa.load(f'{here}/snd/{name}.mp3', sr=sr)[0][int(a * sr):int(b * sr)].astype(float); f0, t = pw.harvest(y, sr, f0_floor=60, f0_ceil=900, frame_period=P); sp = pw.cheaptrick(y, f0, t, sr); ap = pw.d4c(y, f0, t, sr); n = round(secs * 1000 / P); m = len(f0); T = np.arange(n) * P / 1000
    if hold: h0, h1 = (hold[0] - a) * 200, (hold[1] - a) * 200; tail = m - 1 - h1; k = n - h0 - tail; i = np.arange(n, dtype=float); pp = h0 + np.abs(((i - h0) * .55 + (h1 - h0)) % (2 * (h1 - h0)) - (h1 - h0)); idx = np.where(i < h0, i, np.where(i < h0 + k, pp, m - 1 - (n - 1 - i)))
    else: idx = np.linspace(0, m - 1, n)
    idx = np.clip(idx, 0, m - 1); lo = np.floor(idx).astype(int); hi = np.minimum(lo + 1, m - 1); w = (idx - lo)[:, None]; S = np.exp(np.log(sp[lo] + 1e-16) * (1 - w) + np.log(sp[hi] + 1e-16) * w); A = ap[lo] * (1 - w) + ap[hi] * w; voiced = (f0[lo] > 0)
    if hold: voiced = voiced | ((np.arange(n) >= h0) & (np.arange(n) < h0 + k))
    if body != 1: B = S.shape[1]; q = np.arange(B) / body; S = np.stack([np.interp(q, np.arange(B), r) for r in S])
    e = np.interp(T, [x for x, _ in loud], [v for _, v in loud])
    if dark is not None: d = np.interp(T, [x for x, _ in dark], [v for _, v in dark]); fr = np.arange(S.shape[1]) * sr / 2 / (S.shape[1] - 1); S = S * (1 / (1 + (fr[None] / np.maximum(120, d[:, None])) ** 4))
    F = np.exp(np.interp(T, [x for x, _ in notes], np.log([v for _, v in notes]))); g = max(1, int(glide * 200)); F = np.exp(np.convolve(np.pad(np.log(F), g, 'edge'), np.ones(2 * g + 1) / (2 * g + 1), 'valid')); v = vib[1] + (vib[2] - vib[1]) * np.clip(T / secs, 0, 1); F = F * (1 + v * np.sin(2 * np.pi * vib[0] * T + .3 * np.sin(2.1 * T))); F = np.where(voiced, F, 0)
    o = pw.synthesize(F.astype(float).copy(order='C'), S.copy(order='C'), np.clip(A * breath, 0, 1).copy(order='C'), sr, P); o = o[:int(secs * sr)]; x = np.interp(np.arange(len(o)) / sr, T, e); o = o * x; return o / (abs(o).max() + 1e-9)
def hall(x, d=1.2, wet=.25, seed=3): r = np.random.default_rng(seed).normal(size=int(d * sr)) * np.exp(-np.arange(int(d * sr)) / sr / (d / 5)); from scipy.signal import fftconvolve, butter, sosfilt; r = sosfilt(butter(2, (250, 5000), 'band', fs=sr, output='sos'), r); w = fftconvolve(x, r)[:len(x)]; return x + wet * w / (abs(w).max() + 1e-9)
def save(name, y): y = y / abs(y).max() * .9; sf.write('/tmp/_s.wav', y, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_s.wav', '-b:a', '160k', f'{here}/snd/{name}.mp3'], check=True); print(name, round(len(y) / sr, 2), 's')
if __name__ == '__main__':
    # the mouse: hums, then sings, then has no air left. Seconds as in scripts/bird-note.json, from the start of the beat "hum"
    N = [(0, 262), (.35, 262), (.42, 330), (.95, 330), (1.05, 392), (1.3, 440), (1.9, 660), (2.6, 988), (3.1, 1174), (3.7, 1174), (4.6, 1318), (5.0, 1318), (5.25, 1240), (5.45, 1290), (5.62, 700)]
    save('v_hum1', hall(sing('v_mouse1', 4.12, 5.5, 5.65, N, hold=(4.3, 5.2), vib=(6.2, .004, .028), body=1.16, loud=((0, 0), (.06, .3), (.33, .3), (.38, .12), (.44, .36), (.9, .4), (1.2, .55), (2.2, .9), (4.9, 1), (5.15, .8), (5.3, .35), (5.42, .6), (5.65, 0)), dark=((0, 700), (.9, 900), (1.6, 6000), (5, 12000))), .9, .16))
    # the bear: a question that climbs, an opera, a lullaby
    save('v_bearask', sing('v_bear1', 4.18, 5.06, 1.25, [(0, 92), (.35, 96), (.7, 150), (1.0, 300), (1.25, 470)], vib=(5, 0, .0)))
    O = [(0, 147), (.3, 147), (.36, 220), (.72, 220), (.78, 294), (1.12, 294), (1.18, 370), (1.55, 370), (1.62, 440), (2.9, 440), (2.98, 494), (3.4, 494), (3.46, 587), (4.6, 587)]; L = ((0, .8), (.1, 1), (4.6, 1)); f = lambda k, vb: sing('v_bear1', 8.76, 10.0, 4.6, [(t, h * k) for t, h in O], hold=(9.0, 9.85), vib=(vb, .02, .045), loud=L)
    save('v_opera1', hall(f(1, 5.6), 1.6, .3)); T = np.arange(int(4.6 * sr)) / sr; g = np.clip((T - 1.5) / .4, 0, 1); save('operachoir', hall(g * (f(.5, 5.2) + .7 * f(1.26, 5.9) + .6 * f(1.5, 5.4)), 1.8, .4))
    save('v_bearlull', hall(sing('v_bear1', 11.98, 12.62, 1.5, [(0, 196), (.62, 196), (.7, 247), (1.5, 247)], hold=(12.18, 12.26), vib=(5, .004, .02)), 1.2, .15))
