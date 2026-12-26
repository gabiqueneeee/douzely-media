"""Draws the films that are READY, one after another. Can be stopped and started again at any time. Log: films/queue.log"""
import os, subprocess, time, glob, sys
B = '/home/claude/biz/films/'; T = '/home/claude/biz/tools/film/'; t0 = time.time(); MAX = float(sys.argv[1]) if len(sys.argv) > 1 else 6900
def log(*a):
    s = time.strftime('%H:%M ') + ' '.join(map(str, a)); print(s, flush=True); open(B + 'queue.log', 'a').write(s + '\n')
def left(): return MAX - (time.time() - t0)
while left() > 60:
    A = [os.path.dirname(p) for p in sorted(glob.glob(B + '*/APPROVED'), key=os.path.getmtime)]; A = [d for d in A if not os.path.exists(d + '/DONE') and not os.path.exists(d + '/FAILED')]; job = None
    for d in A:
        todo = [s for s in open(d + '/APPROVED').read().split() if not os.path.exists(f'{d}/n/{s}.ok')]
        if todo: job = (d, todo[0]); break
        if os.path.exists(d + '/GO'): job = (d, None); break
    if not job: time.sleep(10); continue
    d, s = job; n = os.path.basename(d); a = time.time()
    if s:
        os.makedirs(d + '/n', exist_ok=True); r = subprocess.Popen(['python3', f'{d}/scene_{s}.py'], stdout=open(d + f'/render_{s}.log', 'a'), stderr=subprocess.STDOUT, cwd=d, env=dict(os.environ, BIZ_QUEUE='1')); log('start', n, s)
        while r.poll() is None:
            time.sleep(2)
            if left() < 15: r.terminate(); log('pause', n, s, len(glob.glob(f'{d}/n/{s}_???.jpg'))); sys.exit()
        c = len(glob.glob(f'{d}/n/{s}_???.jpg')); log(n, s, c, 'frames', round((time.time() - a) / 60, 1), 'min', 'exit', r.returncode)
        if r.returncode: open(d + '/FAILED', 'w').write(s)
        else: open(f'{d}/n/{s}.ok', 'w').write('ok')
    else:
        bad = False
        for step in ('mids',):   # the old captions are no longer used: cut2.py makes the film
            r = subprocess.run(['python3', T + 'make.py', n, step], capture_output=True, text=True); log(n, step, 'exit', r.returncode, r.stdout.strip()[-300:].replace('\n', ' | '), r.stderr.strip()[-300:])
            if r.returncode: bad = True; break
        open(d + ('/FAILED' if bad else '/DONE'), 'w').write(time.strftime('%H:%M')); log(n, 'FAILED' if bad else 'DONE', round((time.time() - a) / 60, 1), 'min')
