"""eleven.py status.json : downloads finished voices, cuts them into the scenes of the matching film (cut2/v_XX.wav)"""
import json, sys, subprocess, os, glob, wave, numpy as np
R = json.load(open(sys.argv[1])); F = '/home/claude/biz/films/'; norm = lambda t: ' '.join(t.split())
films = {}
for p in glob.glob(F + '*/cut2.json'): films[norm(' '.join(s['say'] for s in json.load(open(p))['scenes']))] = p.split('/')[-2]
link = {g['generation_id']: g['download_url'] for g in R['generation_links']}; text = {g['id']: g['prompt'] for g in R['generations']}; words = {m['generation_id']: m.get('words') or [] for m in R.get('media', [])}
find = lambda t: next((v for k, v in films.items() if k.startswith(norm(t)[:150]) or norm(t).startswith(k[:150])), None)
for g, u in link.items():
    slug = find(text[g]); D = f'{F}{slug}/cut2/'
    if not slug: print('no film for', g, text[g][:60]); continue
    src = f'{F}{slug}/voice11.mp3'
    if not os.path.exists(src):
        r = subprocess.run(['curl', '-sS', '-L', '-m', '120', '-o', src, u], capture_output=True, text=True)
        if r.returncode or os.path.getsize(src) < 20000: print(slug, 'download failed', r.stderr[-200:]); os.path.exists(src) and os.remove(src); continue
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-ac', '1', '-ar', '24000', '/tmp/v.wav']); w = wave.open('/tmp/v.wav'); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    h = 240; e = np.sqrt((a[:len(a) // h * h].reshape(-1, h) ** 2).mean(1) + 1e-12); th = max(.004, np.percentile(e, 90) * .045); q = e < th; S = json.load(open(f'{F}{slug}/cut2.json'))['scenes']
    gaps = []; i = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if j - i >= 12 and i > 20 and j < len(q) - 20: gaps.append((i, j))
            i = j
        else: i += 1
    on = np.where(~q)[0]; t0, t1 = on[0], on[-1]; n = [len(s['say']) for s in S]; tot = (t1 - t0); K = len(S) - 1; cum = np.cumsum(n) / sum(n); INF = 1e9
    sp = np.cumsum(~q); spk = sp[-1]    # count speech only, so pauses do not shift the estimate
    cost = lambda k, g: abs(sp[g[0]] / spk - cum[k]) * 60 - min(.5, (g[1] - g[0]) / 100) * 6
    best = [[INF] * len(gaps) for _ in range(K)]; back = [[0] * len(gaps) for _ in range(K)]
    for k in range(K):
        for x, gp in enumerate(gaps):
            if k == 0: best[k][x] = cost(k, gp)
            else:
                y = min(range(x), key=lambda z: best[k - 1][z], default=None)
                if y is not None: best[k][x] = best[k - 1][y] + cost(k, gp); back[k][x] = y
    x = min(range(len(gaps)), key=lambda z: best[K - 1][z]); cut = [x]
    for k in range(K - 1, 0, -1): x = back[k][x]; cut.append(x)
    cut = [gaps[c] for c in cut[::-1]]; st = [t0] + [c[1] for c in cut]; en = [c[0] for c in cut] + [t1 + 1]; os.makedirs(D, exist_ok=True); rate = []
    J = json.load(open(f'{F}{slug}/cut2.json')); W = [w for w in words.get(g, []) if w.get('type', 'word') == 'word' and any(c.isalnum() for c in w['text'])]; N = [len([x for x in s['say'].split() if any(c.isalnum() for c in x)]) for s in S]
    if len(W) == sum(N):      # exact word times: cut in the silence between two scenes
        c = np.cumsum(N); st, en = [0], []
        for k in c[:-1]:
            lo, hi = int(W[k - 1]['start'] * 100), int(W[k]['end'] * 100); r = max((x for x in gaps if x[1] > lo and x[0] < hi), key=lambda x: x[1] - x[0], default=None)
            if r is None: m = int((W[k - 1]['end'] + W[k]['start']) * 50); r = (m, m)
            en.append(r[0]); st.append(r[1])
        en.append(t1 + 1); st[0] = t0; cut = list(zip(en[:-1], st[1:])); print('word times used', end=' ')
    else: print('words', len(W), 'of', sum(N), end=' ')
    for i, s in enumerate(S):
        x0, x1 = max(0, st[i] * h - 1200), min(len(a), en[i] * h + 2400); z = a[x0:x1].copy(); z[:240] *= np.linspace(0, 1, 240); z[-1200:] *= np.linspace(1, 0, 1200)
        o = wave.open(f'{D}v_{i:02d}.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(24000); o.writeframes((np.clip(z, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
        open(f'{D}v_{i:02d}.key', 'w').write(json.dumps([s['say'], J['voice'], J.get('speed', 1)])); rate.append(round(n[i] / (len(z) / 24000), 1))
    print(slug, 'length', round(tot / 100, 1), 's | letters per second', rate, '| pauses', [round((c[1] - c[0]) / 100, 2) for c in cut], flush=True)
