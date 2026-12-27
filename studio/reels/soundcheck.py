# python3 soundcheck.py NAME : listens with numbers to scripts/NAME.flac. Any FAULT means: fix it.
# a hit in the first instant, enough body for a phone, a silence just before a punchline, no dead end, the right loudness, nothing too long without a new sound
import sys, os, json, numpy as np, soundfile as sf; here = os.path.dirname(os.path.abspath(__file__))
def look(name, path=None):
    S = json.load(open(f'{here}/scripts/{name}.json')); T = json.load(open(f'{here}/scripts/{name}.time.json')); y, sr = sf.read(path or f'{here}/scripts/{name}.flac'); m = y.mean(1) if y.ndim > 1 else y; bad = []; h = sr // 100
    e = np.sqrt(np.convolve(m ** 2, np.ones(h) / h, 'same'))[::h]; db = 20 * np.log10(e + 1e-6); L = len(m) / sr; f = np.fft.rfftfreq(len(m), 1 / sr); P = np.abs(np.fft.rfft(m)) ** 2; part = lambda a, b: 100 * P[(f >= a) & (f < b)].sum() / P.sum()
    deep, body = part(20, 120), part(100, 400); first = db[:30].max(); top = np.percentile(db, 97)
    if first < top - 6: bad.append(f'no hit in the first third of a second ({first:.0f} dB, the loudest moments are {top:.0f})')
    if deep < 12: bad.append(f'thin: {deep:.0f}% of the sound is under 120 Hz, it needs 12 or more')
    if body < 18: bad.append(f'a phone will not play it: {body:.0f}% between 100 and 400 Hz, it needs 18 or more')
    quiet = db < top - 38; run = []; i = 0
    while i < len(quiet):
        j = i
        while j < len(quiet) and quiet[j]: j += 1
        if j - i >= 10: run.append((i / 100, j / 100))
        i = max(j, i + 1)
    if S.get('film') and not any(.15 <= b - a <= .9 and b < L - .5 for a, b in run): bad.append('no short silence before a punchline: use "hush"')
    if any(b - a > 1.1 for a, b in run): bad.append('a hole in the sound: ' + ', '.join(f'{a:.1f} to {b:.1f} s' for a, b in run if b - a > 1.1))
    if db[-45:-8].max() < top - 24: bad.append('the end is silent: let something run into the start')
    on = np.maximum(0, db[2:] - db[:-2]); k = [i for i in range(3, len(on) - 3) if on[i] > 7 and db[i + 2] > top - 22 and on[i] == on[max(0, i - 8):i + 9].max()]; hits = [i / 100 for i in k]; gap = max((b - a, a) for a, b in zip([0] + hits, hits + [L]))
    if gap[0] > 2.6: bad.append(f'nothing new to hear for {gap[0]:.1f} s from {gap[1]:.1f} s')
    print(f'{name}: {L:.1f} s, deep {deep:.0f}%, body {body:.0f}%, first {first:.0f} dB of {top:.0f}, silences {[(round(a, 2), round(b, 2)) for a, b in run]}, {len(hits)} hits, longest wait {gap[0]:.1f} s at {gap[1]:.1f}'); [print('FAULT', name + ':', b) for b in bad]; return not bad
if __name__ == '__main__': sys.exit(0 if all([look(n) for n in sys.argv[1:]]) else 1)
