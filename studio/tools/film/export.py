"""export.py SLUG.. : everything a GitHub machine needs to draw a film, into douzely-media/studio. Films are cut in jobs of about COST pictures."""
import sys, os, json, shutil, subprocess, glob, re, gzip
B = '/home/claude/biz/'; R = '/home/claude/douzely-media/studio/'; COST = int(os.environ.get('COST', 42)); sh = lambda *a: subprocess.check_call(list(map(str, a)))
def put(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy(src, dst)
os.makedirs(R + 'tools/film', exist_ok=True)
for f in ('studio.py', 'props.py', 'exact.py', 'compose.py', 'join.sh', 'job.sh'): put(B + 'tools/film/' + f, R + 'tools/film/' + f)
for slug in sys.argv[1:]:
    F = f'{B}films/{slug}/'; D = f'{R}films/{slug}/'; os.makedirs(D, exist_ok=True); os.chdir(F)
    src = open(B + 'tools/film/cut2.py').read(); G = {'__name__': 'cut2'}; sys_argv = sys.argv; sys.argv = ['cut2.py', slug, 'sound']; exec(compile(src, 'cut2.py', 'exec'), G); sys.argv = sys_argv; os.chdir(F)
    S, END = G['S'], G['END']; need = {}
    def exact(n, x):
        if n in ('tool', 'home') or not (slug == 'flatquote' or os.path.exists(f'{F}scene_{n}.py')) or n == 'room':
            if n == 'room': k = round(x * 2) / 2; p = G['half']('room', x); put(F + p, f'{D}{p}'); return p
            p = next((q for q in (f'n/{n}_{int(x):03d}.jpg', f'i/{n}_{int(x):03d}.jpg') if os.path.exists(q)), None) or f'n/{n}_118.jpg'; put(F + p, f'{D}bg/{os.path.basename(p)}'); return f'bg/{os.path.basename(p)}'
        x = round(x, 3); k = f't/{n}_{round(x * 1000):07d}.jpg'; need[k] = (n, x); return k
    def one(i, k, z):
        s = S[i]; p = s['pic']; L = s['len']; e = k / max(1, L - 1); d = dict(i=i, f=k, n=L, z=z, o=1, r=0, s=1, u=None)
        if p['k'] == 'shot':
            x = p['a'] + (p['b'] - p['a']) * e; d['p'] = exact(p['src'], x); q = p.get('zoom', [1, 1.025]); d['s'] = q[0] + (q[1] - q[0]) * e
        else:
            d['p'] = exact(*p['bg']); d['s'] = 1.06
            if p['k'] == 'app':
                n = p['b'] - p['a']; m = len(glob.glob(p['frames'] + '/u_*.jpg')); wait = max(0, min(10, L - 6 - n)); x = p['a'] + (min(n, max(0, k - wait)) if n <= L - 6 else n * min(1, e / .96)); d['u'] = f"{p['frames']}/u_{min(m - 1, int(x)):04d}.jpg"; d['as'] = 1 + p.get('grow', .02) * e
        return d
    G['one'] = one; states = [G['state'](f) for f in range(END)]
    json.dump(dict(end=END, states=states, need=need), gzip.open(D + 'states.json.gz', 'wt')); open(D + 'page.html', 'w', encoding='utf-8').write(G['page']())
    for u in {s['pic'].get('frames') for s in S if s['pic'].get('frames')}:
        if not os.path.exists(f'{D}{u}.mp4'): sh('ffmpeg', '-y', '-loglevel', 'error', '-framerate', 30, '-start_number', 0, '-i', f'{F}{u}/u_%04d.jpg', '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2', '-c:v', 'libx264', '-crf', 6, '-preset', 'slow', '-pix_fmt', 'yuv444p', f'{D}{u}.mp4')
    sh('ffmpeg', '-y', '-loglevel', 'error', '-i', F + 'cut2/mix.wav', '-c:a', 'flac', D + 'mix.flac')
    if slug == 'flatquote':
        for f in ('kit.py', 'flat.py', 'desk.py', 'phone.py', 'board.py', 'sky.py', 'fg700.ttf', 'bake.pkl'): put('/home/claude/film/' + f, R + 'film/' + f)
        for f in glob.glob('/home/claude/film/tex_*.png'): put(f, R + 'film/' + os.path.basename(f))
    else:
        for f in glob.glob('*.py') + glob.glob('*.ttf') + glob.glob('lab.json') + ['film.json']: put(F + f, D + f)
        for d in ('tex', 'fonts'):
            if os.path.isdir(d): shutil.copytree(d, D + d, dirs_exist_ok=True)
    jobs = []; c0 = 0; got = set()
    for f in range(END):
        k = {l['p'] for l in states[f] if l['p'] in need}
        if (len(got | k) > COST or f - c0 >= 240) and f > c0: jobs.append([c0, f]); c0 = f; got = set()
        got |= k
    jobs.append([c0, END]); json.dump(dict(name=G['J']['name'], end=END, jobs=jobs), open(D + 'jobs.json', 'w')); print(slug, 'pictures', len(need), 'frames', END, 'jobs', len(jobs), subprocess.check_output(['du', '-sh', D], text=True).split()[0], flush=True)
