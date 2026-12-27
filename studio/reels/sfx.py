# Our own big sounds, all made by code, so nobody else owns them. python3 sfx.py demo  writes every one to /tmp/sfx/NAME.wav and measures it.
# Rules built in: a boom always has a crack on top (2 to 6 kHz) and a body at 100 to 300 Hz, because phones cannot play what is under 100 Hz.
# mix.py asks here first: fx(name, {pitch, dur, gain}). Lengths are in seconds, every sound starts on its first sample so it can sit exactly on a picture.
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
sr = 44100
def T(d): return np.arange(int(d * sr)) / sr
def F(x, kind, f, n=2): return sosfilt(butter(n, f, kind, fs=sr, output='sos'), x)
def noise(n, seed=1): return np.random.default_rng(seed).normal(size=n)
def glide(f0, f1, d, tau=None):  # a sine whose pitch falls or climbs; tau: how fast it gets there
    t = T(d); f = f1 + (f0 - f1) * np.exp(-t / tau) if tau else f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / sr)
def env(t, a, tau): return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / tau)
def drive(x, k): return np.tanh(x * k) / np.tanh(k)
def room(x, d=.8, wet=.2, seed=3, lo=250, hi=6500):  # a hall made of falling noise
    n = noise(int(d * sr), seed) * np.exp(-T(d) / (d / 5)); n = F(F(n, 'high', lo), 'low', hi); y = fftconvolve(x, n)[:len(x) + len(n) // 2]; y /= np.abs(y).max() + 1e-9; o = np.zeros(len(y)); o[:len(x)] = x; return o + y * wet * np.abs(x).max()
def pad(x, n): return np.pad(x, (0, max(0, n - len(x))))[:max(n, len(x))]
def add(*xs): n = max(len(x) for x in xs); return sum(pad(x, n) for x in xs)
def late(x, s): return np.concatenate([np.zeros(int(s * sr)), x])
def crack(ms=7, f=(1800, 7000), seed=2): t = T(.09); return F(noise(len(t), seed), 'band', f) * np.exp(-t / (ms / 1000)) * .9
def fade(x, s=.02): n = min(len(x), int(s * sr)); x = x.copy(); x[-n:] *= np.linspace(1, 0, n); return x
def saw(f, t, ph=0): return 2 * ((f * t + ph) % 1) - 1
def vowel(x, fs=((730, 90, 1), (1090, 110, .6), (2440, 170, .3))): return sum(F(x, 'band', (max(60, f - b), f + b)) * g for f, b, g in fs)

def boom(k=1, d=1.5):  # the big one, for a face or a word
    t = T(d); a = glide(150 * k, 46 * k, d, .055) * env(t, .001, .42); b = drive(glide(300 * k, 118 * k, d, .06) * env(t, .001, .3), 5) * .5; return fade(room(drive(add(a, b, crack(5)), 1.6), 1.1, .16), .2)
def nuke(k=1, d=3.2):  # the end of the world: long, rolling, with a tail
    t = T(d); a = glide(120 * k, 30 * k, d, .16) * env(t, .002, 1.0); r = F(noise(len(t), 5), 'low', 420) * env(t, .01, .95) * 2.2; g = F(noise(len(t), 6), 'band', (500, 3200)) * env(t, .002, .22) * .8; c = drive(glide(260 * k, 95 * k, d, .15) * env(t, .002, .7), 6) * .45; return fade(room(drive(add(a, r * .8, g, c, crack(12)), 1.8), 1.6, .2), .5)
def sonic(k=1):  # the crack of something faster than sound, two claps
    x = add(crack(14, (900, 9000)), late(crack(10, (700, 7000), 9) * .8, .045), boom(k * .9, 1.0) * .8); return room(x, 1.4, .3)
def slap(k=1): t = T(.18); return add(F(noise(len(t), 11), 'band', (700 * k, 5200)) * env(t, .0005, .018) * 1.4, np.sin(2 * np.pi * 210 * k * t) * env(t, .001, .03) * .6)
def punch(k=1): t = T(.4); return drive(add(glide(210 * k, 60 * k, .4, .03) * env(t, .001, .09), F(noise(len(t), 12), 'low', 1700) * env(t, .001, .03) * 1.2, crack(4) * .8), 2.2)
def pipe(k=1, d=2.4):  # a metal tube on a stone floor, our own notes, three bounces
    def ring(a): t = T(d); return sum(g * np.sin(2 * np.pi * 611 * k * r * t + i) * np.exp(-t / (dd * d / 2.4)) for i, (r, g, dd) in enumerate([(1, .5, .75), (2.756, .8, .6), (5.404, .6, .42), (8.93, .35, .25), (1.013, .4, .7), (2.79, .5, .5)])) * a
    return fade(room(drive(add(ring(1), crack(3) * 1.2, late(ring(.45), .27), late(ring(.2), .43), late(ring(.09), .52)), 1.3), .9, .16), .2)
def glass(k=1, d=1.3):
    r = np.random.default_rng(4); y = np.zeros(int(d * sr)); t = T(.5)
    for i in range(46): a = int(r.exponential(.16) * sr); f = r.uniform(2300, 9500) * k; s = np.sin(2 * np.pi * f * t) * np.exp(-t / r.uniform(.02, .12)) * r.uniform(.05, .3); n = min(len(s), len(y) - a); y[a:a + n] += s[:n] if n > 0 else 0
    return fade(add(y, F(noise(int(.2 * sr), 7), 'high', 2500) * env(T(.2), .001, .03) * 1.1), .1)
def wallbreak(k=1): t = T(1.4); r = np.random.default_rng(8); y = np.zeros(len(t)); [y.__setitem__(slice(a, a + 1800), y[a:a + 1800] + F(r.normal(size=1800), 'low', r.uniform(500, 2600)) * np.exp(-np.arange(1800) / 330) * r.uniform(.3, 1)) for a in (np.sort(r.exponential(.23, 34)) * sr).astype(int) if a + 1800 < len(y)]; return fade(drive(add(punch(.8 * k) * 1.1, y * .9, F(noise(len(t), 9), 'low', 900) * env(t, .002, .25)), 1.7), .2)
def shock(k=1, d=1.6):  # air pushed outwards: a boom that opens like a fan
    t = T(d); n = noise(len(t), 13); w = np.zeros(len(t)); m = 24
    for i in range(m): a, b = i * len(t) // m, (i + 1) * len(t) // m; w[a:b] = F(n, 'band', (180, 700 + 5200 * np.exp(-i / 5)))[a:b]
    return fade(add(boom(k * .85, 1.2), w * env(t, .02, .42) * .9), .3)
def zap(k=1, d=.7): t = T(d); r = np.random.default_rng(3); g = np.repeat(r.uniform(0, 1, 70) > .45, len(t) // 70 + 1)[:len(t)]; return fade(add(F(saw(118 * k, t) * g + noise(len(t), 14) * g, 'high', 900) * env(t, .001, .22) * .9, crack(9, (1500, 9500)) * 1.3), .06)
def thunder(k=1, d=2.6): t = T(d); r = noise(len(t), 15); return fade(room(drive(add(F(r, 'low', 260 * k) * env(t, .02, .8) * 2.4 * (.6 + .4 * np.sin(2 * np.pi * 5.3 * t + 2 * np.sin(2 * np.pi * 1.7 * t))), F(r, 'band', (900, 6000)) * env(t, .001, .07) * 1.5), 1.6), 1.2, .2), .4)
def riser(k=1, d=1.6):  # climbs, then stops dead: put the next thing exactly on its end
    t = T(d); u = t / d; n = noise(len(t), 16); y = np.zeros(len(t)); m = 40
    for i in range(m): a, b = i * len(t) // m, (i + 1) * len(t) // m; f = 260 * 26 ** (i / m); y[a:b] = F(n, 'band', (f, min(f * 1.9, 19000)))[a:b]
    s = np.sin(2 * np.pi * np.cumsum(150 * k * 5 ** u) / sr) * .5 + np.sin(2 * np.pi * np.cumsum(151.5 * k * 5 ** u) / sr) * .35; tr = 1 - .55 * (np.sin(2 * np.pi * np.cumsum(5 + 17 * u ** 2) / sr) > 0) * u; return (y * .8 + s) * u ** 1.8 * tr
def choir(k=1, d=2.4, chord=(130.8, 196, 261.6, 311.1, 392)):  # aaah, for something that deserves none of it
    t = T(d); y = np.zeros(len(t))
    for i, f in enumerate(chord):
        for j, c in enumerate((-9, 0, 8)): v = 1 + .004 * np.sin(2 * np.pi * (4.8 + .3 * j) * t + i + j); y += 2 * ((np.cumsum(f * k * 2 ** (c / 1200) * v) / sr + .37 * i + .11 * j) % 1) - 1
    return fade(room(vowel(y / 8) * np.minimum(1, t / .22) * np.minimum(1, (d - t) / .25 + .0), 2.0, .45, lo=180), .3)
def doom(k=1, d=2.0):  # brass from the deep: two low notes a semitone apart
    t = T(d); y = sum(saw(f * k * (1 + .002 * j), t, j * .3) for f in (55, 58.3, 110, 116.5) for j in (-1, 0, 1)); b = np.zeros(len(t)); m = 30
    for i in range(m): a, c = i * len(t) // m, (i + 1) * len(t) // m; b[a:c] = F(y, 'low', 260 + 2100 * np.sin(np.pi * min(1, (i + 1) / m * 1.25)) ** 2)[a:c]
    return fade(room(drive(b / 7 * np.minimum(1, t / .09) * np.exp(-t / 1.4), 2.4), 1.4, .25), .3)
def drums(k=1, d=2.0, bpm=150):  # war drums, faster at the end
    y = np.zeros(int((d + .6) * sr)); a = 0.; i = 0
    while a < d: h = punch(k * (.62 if i % 4 == 0 else .82)) * (1 if i % 4 == 0 else .62); s = int(a * sr); n = min(len(h), len(y) - s); y[s:s + n] += h[:n]; a += 60 / bpm / 2 * (1 - .45 * a / d); i += 1
    return fade(room(y, .9, .2), .2)
def heart(k=1): return add(punch(.55 * k) * .9, late(punch(.5 * k) * .6, .19))
def cowbells(k=1, d=2.0, bpm=140):  # a small dark riff of our own on metal bells over a torn bass
    notes = [0, 0, 3, 0, 5, 3, -2, 0]; y = np.zeros(int((d + .5) * sr)); st = 60 / bpm / 2; i = 0
    while i * st < d:
        t = T(.32); q = 2 ** (notes[i % 8] / 12) * k; b = F(np.sign(np.sin(2 * np.pi * 523 * q * t)) + np.sign(np.sin(2 * np.pi * 787 * q * t)), 'band', (500, 4200)) * env(t, .001, .09) * .4; s = int(i * st * sr); y[s:s + len(b)] += b
        if i % 4 in (0, 3): u = T(.3); c = drive(glide(95 * k, 52 * k, .3, .03) * env(u, .001, .16), 7) * .8; y[s:s + len(c)] += c
        i += 1
    return fade(y, .3)
def drop(k=1, d=.55): t = T(d); f = 620 * k * .12 ** (t / d); return (saw(1, np.cumsum(f) / sr) * .5 + np.sin(2 * np.pi * np.cumsum(f * .5) / sr)) * np.minimum(1, (d - t) / .05) * .5   # everything loses its power
def rewind(k=1, d=.5): t = T(d); return F(noise(len(t), 17), 'band', (700, 6000)) * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(14 + 60 * t / d) / sr)) * (t / d) ** .7 * .9 + np.sin(2 * np.pi * np.cumsum(500 * k * 5 ** (t / d)) / sr) * .22
def microwave(k=1): t = T(1.5); return sum(g * np.sin(2 * np.pi * f * k * t) * np.exp(-t / e) for f, g, e in ((2093, .6, .5), (4210, .2, .25), (6300, .1, .12)))   # food is ready
def chew(k=1):  # one wet bite
    y = np.zeros(int(.3 * sr)); r = np.random.default_rng(6)
    for a in (0, .05, .11, .15): u = T(.035); s = F(r.normal(size=len(u)), 'band', (500 * k, 3400 * k)) * env(u, .002, .008); i = int(a * sr); y[i:i + len(s)] += s * r.uniform(.6, 1.2)
    return y * 1.1
def gulp(k=1): t = T(.24); return np.sin(2 * np.pi * np.cumsum((210 + 420 * np.sin(np.pi * t / .24) ** 2) * k) / sr) * np.sin(np.pi * t / .24) * .9
def squeak(k=1): t = T(.2); return np.sin(2 * np.pi * np.cumsum(1500 * k * (1 + .35 * np.sin(np.pi * t / .2) + .05 * np.sin(2 * np.pi * 60 * t))) / sr) * np.sin(np.pi * t / .2) ** .6 * .55
def honk(k=1): t = T(.34); f = 233 * k * (1 - .08 * t / .34); return fade(drive(vowel(saw(1, np.cumsum(f * np.ones(len(t))) / sr) + .5 * saw(1.01, np.cumsum(f * np.ones(len(t))) / sr), ((900, 200, 1), (1750, 260, .8), (3000, 300, .4))) * np.minimum(1, t / .015), 3), .06) * .8
def fart(k=1): t = T(.55); f = 88 * k * (1 + .25 * np.sin(2 * np.pi * 7 * t)) * (1 - .35 * t / .55); return F(drive(saw(1, np.cumsum(f) / sr) * (.6 + .4 * np.sin(2 * np.pi * 23 * t)), 3), 'low', 1300) * np.sin(np.pi * t / .55) ** .5 * .8
def slide(k=1, d=.5, up=True): t = T(d); u = t / d if up else 1 - t / d; return np.sin(2 * np.pi * np.cumsum(420 * k * 4 ** u * (1 + .012 * np.sin(2 * np.pi * 6 * t))) / sr) * np.sin(np.pi * t / d) ** .4 * .5
def slidedown(k=1, d=.6): return slide(k, d, False)
def cloth(k=1): t = T(.3); return F(noise(len(t), 18), 'band', (400 * k, 2600 * k)) * np.sin(np.pi * t / .3) ** 2 * .8
def zoom(k=1, d=.28): t = T(d); u = t / d; return F(noise(len(t), 19), 'band', (900 * k, 7000)) * u ** 3 * 1.3 + np.sin(2 * np.pi * np.cumsum(200 * k * 9 ** u) / sr) * u ** 2 * .4   # the camera rushes in: end it on the cut
def swish(k=1): t = T(.2); return F(noise(len(t), 20), 'band', (900 * k, 5200 * k)) * np.sin(np.pi * (t / .2) ** .6) ** 2 * .9
def alarm(k=1, d=1.4): t = T(d); f = np.where((t * 2.9) % 1 < .5, 700, 930) * k; return F(np.sign(np.sin(2 * np.pi * np.cumsum(f) / sr)), 'band', (500, 3800)) * .34 * np.minimum(1, (d - t) / .03)
def glitch(k=1, d=.35):
    r = np.random.default_rng(21); y = np.zeros(int(d * sr)); a = 0
    while a < len(y) - 900: n = int(r.uniform(.008, .04) * sr); f = r.choice([90, 220, 880, 1900, 3300]) * k; s = np.sign(np.sin(2 * np.pi * f * T(.05)[:n])) * r.uniform(.15, .5); y[a:a + n] = s[:len(y) - a]; a += int(n * r.uniform(1, 1.7))
    return y
def pingstorm(k=1, d=1.2):  # far too many messages
    r = np.random.default_rng(22); y = np.zeros(int((d + .4) * sr)); u = T(.3)
    for i in range(int(d * 17)): f = r.choice([1046, 1175, 1318, 1568]) * k; s = np.sin(2 * np.pi * f * u) * np.exp(-u / .06) * .3; a = int(r.uniform(0, d) ** 1 * sr); y[a:a + len(s)] += s
    return y
def wrongbuzz(k=1): t = T(.55); return F(np.sign(np.sin(2 * np.pi * 116 * k * t)) + np.sign(np.sin(2 * np.pi * 123 * k * t)), 'low', 2600) * .4 * np.minimum(1, (.55 - t) / .03)
def cash(k=1): return add(crack(3) * .5, late(microwave(k * .9) * .8, .06), late(microwave(k * 1.34) * .6, .13))
def rumble(k=1, d=2.0): t = T(d); return F(noise(len(t), 23), 'band', (45, 240 * k)) * (.7 + .3 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, np.minimum(t / .25, (d - t) / .15)) * 2.6
def space(k=1, d=2.0): t = T(d); return room(sum(np.sin(2 * np.pi * f * k * t + .5 * np.sin(2 * np.pi * .4 * t)) for f in (110, 164.8, 220.4)) * .22 * np.minimum(1, np.minimum(t / .3, (d - t) / .3)), 1.6, .4)
def ringing(k=1, d=1.4): t = T(d); return np.sin(2 * np.pi * 4100 * k * t) * np.exp(-t / .6) * .16   # the ear after a bang
def bird(k=1): t = T(.16); return np.sin(2 * np.pi * np.cumsum(3100 * k * (1 + .22 * np.sin(2 * np.pi * 13 * t))) / sr) * np.sin(np.pi * t / .16) ** 2 * .5
def cricket(k=1): t = T(.5); return np.sin(2 * np.pi * 4300 * k * t) * (np.sin(2 * np.pi * 30 * t) > 0) * np.sin(np.pi * t / .5) * .3
def levelup(k=1): return add(*[late(np.sign(np.sin(2 * np.pi * f * k * T(.16))) * env(T(.16), .002, .07) * .28, i * .07) for i, f in enumerate((523, 659, 784, 1046, 1318))])
def tapestop(x, d=.5):  # give it a piece of music: it slows down and dies
    n = int(d * sr); u = np.linspace(0, 1, n); pos = np.cumsum((1 - u) ** 1.4); y = np.interp(pos, np.arange(len(x)), x); return y * np.linspace(1, .5, n)
# the ones people should come to know: one for each business
LOGO = dict(fivedaysite=lambda: add(punch(.9), late(microwave(1), .1)), mendmyapp=lambda: add(pipe(1.2, 1.2) * .6, late(squeak(.8), .16)), bestbits=lambda: add(swish(1.3), late(honk(1.2), .1)), secondorder=lambda: add(cricket(1), late(squeak(1.6) * .8, .2)), lightershop=lambda: add(fart(1.5) * .4, late(levelup(1), .1)), biendit=lambda: add(slap(1.2), late(bird(.8), .1)), choirbird=lambda: add(bird(1), late(choir(1, .7) * .7, .12)))
LONG = {'boom', 'nuke', 'pipe', 'glass', 'shock', 'zap', 'thunder', 'riser', 'choir', 'doom', 'drums', 'cowbells', 'drop', 'rewind', 'slide', 'slidedown', 'zoom', 'alarm', 'glitch', 'pingstorm', 'rumble', 'space', 'ringing'}
HITS = 'boom nuke sonic slap punch pipe glass wallbreak shock zap thunder'.split(); BUILD = 'riser choir doom drums heart cowbells rumble space alarm'.split(); FUNNY = 'chew gulp squeak honk fart slide slidedown cloth bird cricket ringing microwave'.split(); APP = 'pingstorm wrongbuzz cash glitch rewind drop levelup'.split(); MOVE = 'zoom swish'.split(); ALL = HITS + BUILD + FUNNY + APP + MOVE
def has(n): return n in ALL or n.startswith('logo_')
def fx(n, p={}):
    if n.startswith('logo_'): x = LOGO[n[5:]]()
    else: a = [p.get('pitch', 1)] + ([p['dur']] if 'dur' in p and n in LONG else []); x = globals()[n](*a)
    return x / (np.abs(x).max() + 1e-9) * (.95 if n in HITS else .75 if n in BUILD else .7)
def measure(x):  # how much of it a phone can play, and where its first loud moment is
    f = np.fft.rfftfreq(len(x), 1 / sr); P = np.abs(np.fft.rfft(x)) ** 2; s = P.sum(); b = lambda a, c: round(100 * float(P[(f >= a) & (f < c)].sum() / s)); i = int(np.argmax(np.abs(x) > .5 * np.abs(x).max())); return dict(seconds=round(len(x) / sr, 2), deep=b(0, 100), body=b(100, 400), mid=b(400, 2000), sharp=b(2000, 20000), loud_at=round(i / sr, 3))
if __name__ == '__main__':
    import os, soundfile as sf; os.makedirs('/tmp/sfx', exist_ok=True)
    for n in ALL + ['logo_' + k for k in LOGO]: x = fx(n); sf.write(f'/tmp/sfx/{n}.wav', x, sr); print(f'{n:14}', *[f'{k} {v}' for k, v in measure(x).items()])
