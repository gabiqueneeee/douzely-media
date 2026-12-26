"""Original music and sound effects for one film, synthesised here, so there is no licence to pay.
usage: score.py SLUG   (reads films/SLUG/film.json -> "audio")
"audio": {"bpm": 112, "key": "F", "mode": "major", "mood": "warm", "seed": 4,
          "parts": [[0, "still"], [120, "groove"], [390, "full"], [510, "end"]],       frame, what the music does from there: still, groove, full, end
          "events": [[14, "pop"], [40, "knock", 0.8, -0.3], ...]}                         frame, sound, loudness 0-1.5, left/right -1..1
moods: warm (marimba, pads), bright (glockenspiel, claps), street (electric piano, brushed beat), waltz (accordion, 3 beats), toy (toy piano), air (harp, long pads), pulse (plucked bass, tight beat)
sounds: pop tick knock thud swish whoosh paper stamp ding bell chime click type whistle splash ball zip creak coin cheer drop snip pen tram buzz rise"""
import sys, json, wave, os, numpy as np
D = f'/home/claude/biz/films/{sys.argv[1]}/'; J = json.load(open(D + 'film.json', encoding='utf-8')); A = J.get('audio', {}); SR = 48000; END = sum(s['len'] for s in J['shots']); T = END / 30 + .05; N = int(SR * T); rng = np.random.default_rng(A.get('seed', 3)); PI2 = 2 * np.pi
MU = np.zeros((2, N)); FX = np.zeros((2, N)); BUS = MU
def put(x, t, g=1., pan=0.):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[:N - i] * g; a = (pan + 1) * np.pi / 4; BUS[0, i:i + len(x)] += x * np.cos(a) * 1.414; BUS[1, i:i + len(x)] += x * np.sin(a) * 1.414
hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(SR * d)) / SR
lp = lambda x, n: np.convolve(x, np.ones(n) / n, 'same'); noise = lambda d: rng.standard_normal(int(SR * d))
def env(t, a, k): return np.minimum(1, t / a) * np.exp(-t * k)
def marimba(m, d=1.5): t = tt(d); f = hz(m); return (np.sin(PI2 * f * t) * np.exp(-t * 4.6) + .33 * np.sin(PI2 * f * 3.93 * t) * np.exp(-t * 17) + .1 * np.sin(PI2 * f * 9.2 * t) * np.exp(-t * 48)) * np.minimum(1, t / .003)
def glock(m, d=2.2): t = tt(d); f = hz(m + 12); return (np.sin(PI2 * f * t) * np.exp(-t * 3) + .4 * np.sin(PI2 * f * 2.76 * t) * np.exp(-t * 7) + .15 * np.sin(PI2 * f * 5.4 * t) * np.exp(-t * 16)) * np.minimum(1, t / .002) * .6
def toy(m, d=1.1): t = tt(d); f = hz(m + 12); return (np.sin(PI2 * f * t) * np.exp(-t * 6) + .5 * np.sin(PI2 * f * 2.01 * t) * np.exp(-t * 10) + .25 * np.sin(PI2 * f * 4.9 * t) * np.exp(-t * 22)) * np.minimum(1, t / .002) * .75
def harp(m, d=1.9): t = tt(d); f = hz(m); return sum(np.sin(PI2 * f * k * t) / k ** 1.5 * np.exp(-t * (2.4 + 1.6 * k)) for k in range(1, 8)) * np.minimum(1, t / .002) * .8
def pluck(m, d=.5): t = tt(d); f = hz(m); return sum(np.sin(PI2 * f * k * t) / k ** 1.3 * np.exp(-t * (5 + 3 * k)) for k in range(1, 7)) * np.minimum(1, t / .002)
def ep(m, d=1.6): t = tt(d); f = hz(m); return np.sin(PI2 * f * t + 1.6 * np.exp(-t * 5) * np.sin(PI2 * f * t) + .5 * np.exp(-t * 14) * np.sin(PI2 * f * 7 * t)) * env(t, .004, 2.3) * (1 + .12 * np.sin(PI2 * 5 * t))
def acc(m, d=.5): t = tt(d); f = hz(m); x = sum(np.sin(PI2 * f * q * k * t) / k ** 1.25 for q in (1, 1.0045) for k in range(1, 9)); return x * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .07) * .28
def pad(ms, d):
    t = tt(d); e = np.minimum(1, t / min(.9, d * .3)) * np.minimum(1, (d - t) / min(1.1, d * .35)); x = 0
    for m in ms:
        for k, a in ((1, 1), (2, .3), (3, .1)): x = x + a * np.sin(PI2 * hz(m) * k * t * (1 + .0007 * (k - 2)) + .35 * np.sin(PI2 * .23 * t + m))
    return x / len(ms) * e
def sub(m, d): t = tt(d); return (np.sin(PI2 * hz(m) * t) + .28 * np.sin(2 * PI2 * hz(m) * t) + .1 * np.sin(3 * PI2 * hz(m) * t)) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .05) * np.exp(-t * 1.6)
def kick(): t = tt(.32); return np.sin(PI2 * (50 * t + 75 / 28 * (1 - np.exp(-t * 28)))) * np.exp(-t * 11)
def hat(d=.05): t = tt(d * 2); x = noise(d * 2)[:len(t)]; return (x - lp(x, 5)) * np.exp(-t / d * 3)
def clap(): t = tt(.22); x = noise(.22)[:len(t)]; b = lp(x, 3) - lp(x, 22); return b * (np.exp(-t * 26) + .7 * np.exp(-((t - .011) / .003) ** 2) + .6 * np.exp(-((t - .022) / .003) ** 2))
def snap(): t = tt(.2); x = noise(.2)[:len(t)]; return (lp(x, 3) - lp(x, 20)) * (np.exp(-t * 28) + .5 * np.exp(-((t - .012) / .004) ** 2)) + .25 * np.sin(PI2 * 190 * t) * np.exp(-t * 40)
def brush(): t = tt(.2); x = noise(.2)[:len(t)]; return (lp(x, 7) - lp(x, 50)) * np.minimum(1, t / .03) * np.exp(-t * 17)
# ---- effects
def sweep(d, up=True): n = int(SR * d); x = rng.standard_normal(n); u = np.linspace(0, 1, n); a = lp(x, 6) - lp(x, 40); b = lp(x, 24) - lp(x, 160); e = np.sin(np.pi * u ** (1.7 if up else .6)) ** 2; return (a * u + 2 * b * (1 - u)) * e if up else (a * (1 - u) + 2 * b * u) * e
def tone(f0, f1, d, k, a=.003): t = tt(d); return np.sin(PI2 * (f1 * t + (f0 - f1) * (1 - np.exp(-t * k)) / k)) * np.minimum(1, t / a)
def fx(n):
    r = rng.uniform
    if n == 'pop': t = tt(.16); return np.sin(PI2 * r(480, 620) * (t + .012 * (1 - np.exp(-t * 60)))) * np.exp(-t * 26) * np.minimum(1, t / .002) * .9
    if n == 'tick': t = tt(.05); return np.sin(PI2 * r(2200, 2700) * t) * np.exp(-t * 130) * .5
    if n == 'click': t = tt(.06); return (np.sin(PI2 * 1500 * t) * np.exp(-t * 160) + .6 * noise(.06)[:len(t)] * np.exp(-t * 420)) * .6
    if n == 'type': t = tt(.06); return (lp(noise(.06), 3)[:len(t)] * np.exp(-t * 200) + .5 * np.sin(PI2 * r(300, 420) * t) * np.exp(-t * 120)) * .6
    if n == 'knock': t = tt(.14); f = r(150, 210); return np.sin(PI2 * (f * t + 40 * np.exp(-t * 60) / 60)) * np.exp(-t * 38) + .18 * noise(.14)[:len(t)] * np.exp(-t * 160)
    if n == 'thud': t = tt(.4); return np.sin(PI2 * (62 * t + 60 / 30 * (1 - np.exp(-t * 30)))) * np.exp(-t * 10) + .3 * lp(noise(.4), 12)[:len(t)] * np.exp(-t * 40)
    if n == 'swish': return sweep(.38, False) * 1.6
    if n == 'whoosh': return sweep(.75) * 2
    if n == 'zip': t = tt(.35); return (noise(.35)[:len(t)] - lp(noise(.35), 9)[:len(t)]) * (.3 + .7 * (np.sin(PI2 * (60 + 160 * t) * t) > 0)) * np.sin(np.pi * t / .35) * .35
    if n == 'paper': d = r(.14, .24); t = tt(d); x = noise(d)[:len(t)]; return (x - lp(x, 14)) * np.minimum(1, t / .05) * np.exp(-t * 20) * (1 + .6 * np.sin(t * 260)) * .8
    if n == 'pen': d = .3; t = tt(d); x = noise(d)[:len(t)]; return (lp(x, 4) - lp(x, 18)) * (.4 + .6 * np.abs(np.sin(t * 34))) * np.sin(np.pi * t / d) * .9
    if n == 'snip': a = fx('click'); b = np.zeros(int(SR * .2)); b[:len(a)] += a; i = int(SR * .07); b[i:i + len(a)] += a[:len(b) - i] * 1.2; return b + .3 * sweep(.2, False)[:len(b)]
    if n == 'stamp': a = fx('thud'); b = fx('knock'); a[:len(b)] += b * .8; return a
    if n in ('ding', 'bell'): return glock(88 if n == 'ding' else 81, 2.4) * 1.2
    if n == 'chime': t = np.zeros(int(SR * 3)); [t.__iadd__(np.pad(glock(m, 2.4), (int(SR * .07 * k), 0))[:len(t)] if len(np.pad(glock(m, 2.4), (int(SR * .07 * k), 0))) >= len(t) else np.pad(np.pad(glock(m, 2.4), (int(SR * .07 * k), 0)), (0, len(t) - len(glock(m, 2.4)) - int(SR * .07 * k)))) for k, m in enumerate((ROOT + 12, ROOT + 16, ROOT + 19, ROOT + 24))]; return t * .8
    if n == 'tram': return np.concatenate([glock(79, .28), glock(79, 1.8)]) * 1.3
    if n == 'whistle': t = tt(.5); return np.sin(PI2 * 2350 * t + 9 * np.sin(PI2 * 27 * t)) * np.minimum(1, t / .015) * np.minimum(1, (.5 - t) / .05) * .35 + .05 * noise(.5)[:len(t)] * np.minimum(1, (.5 - t) / .05)
    if n == 'splash': t = tt(.7); x = noise(.7)[:len(t)]; return (lp(x, 4) - lp(x, 60)) * np.minimum(1, t / .01) * np.exp(-t * 7) * 1.4
    if n == 'ball': return tone(210, 95, .22, 22)[:int(SR * .22)] * np.exp(-tt(.22) * 20) * 1.2
    if n == 'coin': t = tt(.7); return (np.sin(PI2 * 1975 * t) * (t < .07) + np.sin(PI2 * 2637 * t) * (t >= .07) * np.exp(-(t - .07) * 7)) * .3
    if n == 'cheer': t = tt(1.2); x = noise(1.2)[:len(t)]; return (lp(x, 5) - lp(x, 40)) * np.sin(np.pi * np.minimum(1, t / 1.2)) ** .8 * (.7 + .3 * np.sin(PI2 * 9 * t)) * .7
    if n == 'drop': return tone(900, 260, .3, 14) * np.exp(-tt(.3) * 12) * .7
    if n == 'rise': return tone(220, 880, .5, -2.4 if False else 5) * np.sin(np.pi * tt(.5) / .5) * .35
    if n == 'creak': t = tt(.4); return np.sin(PI2 * (180 * t + 60 * t * t) + 3 * np.sin(PI2 * 31 * t)) * np.sin(np.pi * t / .4) * .3
    if n == 'buzz': t = tt(.4); return np.tanh(3 * np.sin(PI2 * 172 * t)) * (.6 + .4 * np.sin(PI2 * 29 * t)) * np.minimum(1, t / .02) * np.minimum(1, (.4 - t) / .04) * .4
    raise SystemExit('unknown sound ' + n)
# ---- harmony
KEY = dict(zip('C C# D Eb E F F# G Ab A Bb B'.split(), range(12))); ROOT = 60 + KEY[A.get('key', 'F')] - (12 if KEY[A.get('key', 'F')] > 6 else 0); MIN = A.get('mode', 'major') == 'minor'; SC = [0, 2, 3, 5, 7, 8, 10] if MIN else [0, 2, 4, 5, 7, 9, 11]
deg = lambda d: ROOT + SC[d % 7] + 12 * (d // 7); MOOD = A.get('mood', 'warm'); BPB = 3 if MOOD == 'waltz' else 4; BT = 60 / A.get('bpm', 112); BAR = BT * BPB
PROG = {'warm': (0, 5, 3, 4), 'bright': (0, 4, 5, 3), 'street': (1, 4, 0, 5), 'waltz': (0, 3, 4, 0), 'toy': (0, 3, 0, 4), 'air': (0, 2, 3, 4), 'pulse': (5, 3, 0, 4)}[MOOD]; PROG = tuple(A.get('chords', PROG))
def chord(c): ns = [deg(c), deg(c + 2), deg(c + 4), deg(c + (8 if MOOD in ('street', 'air') else 7))]; return [n - 12 if n > ROOT + 14 else n for n in ns]
low = lambda c: ROOT + SC[c % 7] - 24 + (12 if ROOT + SC[c % 7] - 24 < 33 else 0)
LEAD = dict(warm=marimba, bright=glock, street=ep, waltz=acc, toy=toy, air=harp, pulse=pluck)[MOOD]
# one melody idea, repeated and answered, so that it feels written
R8 = [[1, 0, 0, 1, 0, 0, 1, 0], [1, 0, 1, 0, 0, 1, 0, 0], [0, 0, 1, 0, 1, 0, 1, 0], [1, 0, 0, 0, 1, 0, 1, 1]] if BPB == 4 else [[1, 0, 1, 0, 1, 0], [1, 0, 0, 0, 1, 1], [1, 0, 1, 1, 1, 0], [1, 0, 0, 0, 0, 0]]
motif = [[(int(rng.integers(0, 4)) if on else None) for on in R8[k]] for k in (0, 1, 0, 3)]
P = A.get('parts', [[0, 'groove']]); P = [[f / 30, w] for f, w in P] + [[T + 9, 'x']]
for (a, w), (b, _) in zip(P, P[1:]):
    b = min(b, T); n = max(1, round((b - a) / BAR + .001)) if w != 'end' else 1; q = 0
    while a + q * BAR < b - .08 and w != 'end':
        t0 = a + q * BAR; c = PROG[q % 4]; ch = chord(c); L = min(BAR, b - t0)
        if w == 'still': put(pad([low(c) + 12] + ch[:3], L + .8), t0, .15); [put(LEAD(ch[(k * 2) % 4] + 12, 1.6), t0 + k * BT, .06, .3 * (-1) ** k) for k in (1, 2) if k * BT < L]; q += 1; continue
        full = w == 'full'; put(pad(ch, L + .6), t0, .085 if not full else .1)
        for k in range(BPB):
            t = t0 + k * BT
            if t >= b - .04: break
            sw = BT * (.5 if MOOD != 'street' else .58)
            if MOOD == 'waltz':
                if k == 0: put(sub(low(c), BT * .9), t, .3); put(kick(), t, .2)
                else: [put(acc(m - 0, BT * .42), t, .1, .2) for m in ch[:3]]; put(brush(), t, .1, .3)
            elif MOOD == 'air':
                if k == 0: put(sub(low(c), BAR * .9), t, .24)
                if full and k % 2 == 0: put(kick(), t, .16)
                for h in range(4): put(harp(ch[(k * 4 + h) % 4] + 12 * ((k + h) % 2), 1.6), t + h * BT / 4, .05, .6 * np.sin(k * 4 + h))
            else:
                if k % 2 == 0 or (full and MOOD in ('bright', 'pulse')): put(kick(), t, .34 if full else .27)
                if k % 2: put({'bright': clap, 'street': brush, 'toy': brush}.get(MOOD, snap)(), t, .2 if full else .14, .08)
                if MOOD != 'toy': [put(hat(.045 if h else .025), t + h * sw, (.075 if h else .035) * (1 if full else .7), .35) for h in (0, 1)]
                for h, o in ((0, 0), (1, 12 if k % 2 else 7)):
                    if h == 0 or k % 2: put(sub(low(c) + o, BT * .46), t + h * sw, .24 if h == 0 else .13)
                if MOOD in ('pulse', 'warm') and full: [put(pluck(ch[(k * 4 + h * 3) % 4] + (24 if (k + h) % 3 == 0 else 12), .45), t + h * BT / 4, .034 + .016 * (h == 0), .55 * (-1) ** h) for h in range(4)]
        mo = motif[q % 4]
        for h, d in enumerate(mo):
            t = t0 + h * BT / 2
            if d is None or t >= b - .05 or (not full and h % 2): continue
            m = ch[d] + (12 if MOOD not in ('waltz', 'street') else 12); put(LEAD(m, 1.5) if MOOD != 'waltz' else acc(m, BT * .9), t, .15 if full else .1, .25 * (-1) ** h)
            if full and MOOD in ('warm', 'bright', 'toy'): put(glock(m, 1.4), t + .012, .035, -.3)
        q += 1
    if w == 'end':
        c = chord(0); put(pad([ROOT - 24 + 12, ROOT - 5] + c, b - a + .8), a, .2); put(sub(low(0), min(3.4, b - a)), a, .34); put(kick(), a, .4)
        for i, m in enumerate((c[0], c[1], c[2], c[0] + 12, c[1] + 12, c[2] + 12, c[0] + 24)): put((LEAD if MOOD != 'waltz' else marimba)(m, 2.4), a + i * BT / 4, .17, -.5 + .16 * i)
        if b - a > 2.4: put(pad([ROOT - 12] + chord(3), 1.6), a + BAR * .5, .08); put(pad([ROOT - 12] + c, 2.4), a + BAR, .12)
BUS = FX
for e in A.get('events', []): put(fx(e[1]), e[0] / 30, .34 * (e[2] if len(e) > 2 else 1), e[3] if len(e) > 3 else 0)
def verb(x, d=1.5, k=4.6):
    n = int(SR * d); ir = np.stack([lp(rng.standard_normal(n) * np.exp(-np.arange(n) / SR * k), 12) for _ in range(2)]); m = 1 << int(np.ceil(np.log2(N + n))); y = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:, :N]; return y / (np.max(np.abs(y)) + 1e-9) * np.max(np.abs(x))
MU += (.3 if MOOD in ('air', 'toy') else .17) * verb(MU); FX += .16 * verb(FX, 1.1, 6)
duck = 1 - .28 * np.clip(lp(np.abs(FX).sum(0), 2400) * 6, 0, 1); x = MU * duck * A.get('music', 1) + FX * A.get('fx', 1)
t = np.arange(N) / SR; x *= np.minimum(1, t / .05) * np.clip((T - t) / 1.2, 0, 1); pk = np.percentile(np.abs(x), 99.7); x = np.tanh(x / pk * .85) * .84
with wave.open(D + 'sound.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes())
print('sound.wav', round(T, 1), 's')
