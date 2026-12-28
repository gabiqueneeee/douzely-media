# One day, many runs at once. python3 day.py claim | save "message" | draw NAME | wait NAME | done NAME '{"title":..,"text":..,"tags":..}' | status | finish
# Every command pulls first and pushes itself, and tries again when another run was faster. DAY is the folder in day/ (today in Hong Kong, or set DAY=2026-12-28).
import sys, os, json, re, time, subprocess, datetime, glob
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.abspath(here + '/../..'); now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))); DAY = os.environ.get('DAY', now.strftime('%Y-%m-%d')); D = f'{here}/day/{DAY}'
def git(*a, ok=True):
    r = subprocess.run(['git', '-c', 'user.name=douzely', '-c', 'user.email=douzely@users.noreply.github.com', *a], cwd=root, capture_output=True, text=True)
    if ok and r.returncode: sys.exit('git ' + ' '.join(a) + '\n' + r.stderr[-600:])
    return r
def push(change, msg, tries=10, undo=()):  # change(): writes the files, returns the paths to add. It is called again after every lost race. undo: files that every run writes, put back before the next try
    for i in range(tries):
        if i:
            for p in undo:
                p = p() if callable(p) else p; git('reset', '-q', 'HEAD', '--', p, ok=False)
                if git('checkout', '-q', 'HEAD', '--', p, ok=False).returncode and os.path.exists(p): os.remove(p)
        git('fetch', '-q'); up = git('rev-parse', 'origin/main').stdout.strip()
        if git('merge-base', '--is-ancestor', up, 'HEAD', ok=False).returncode:
            dirty = bool(git('status', '--porcelain', '--untracked-files=no').stdout.strip()); s = git('stash', ok=False) if dirty else None; r = git('rebase', '-q', 'origin/main', ok=False)
            if r.returncode: git('rebase', '--abort', ok=False); sys.exit('another run changed the same file. Solve it by hand: git pull --rebase\n' + (r.stdout + r.stderr)[-500:])
            if dirty and git('stash', 'pop', ok=False).returncode: sys.exit('your unsaved changes and another run touch the same file: git status')
        paths = change(); git('add', '--sparse', *paths)
        if git('diff', '--cached', '--quiet', ok=False).returncode == 0: return 'nothing new'
        git('commit', '-qm', msg)
        if git('push', '-q', 'origin', 'HEAD:main', ok=False).returncode == 0: return 'pushed'
        git('reset', '-q', '--soft', 'HEAD~1'); time.sleep(3 + 4 * i)
    sys.exit('could not push after ' + str(tries) + ' tries')
def write(p, s): os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w').write(s)
def blocks(): return {int(m[1]): [x.strip() for x in m[3].split(',')] for m in re.finditer(r'^\| (\d+) \| (.+?) \| (.+?) \|$', open(D + '/PLAN.md').read(), re.M)}
def isdone(n): return os.path.exists(f'{D}/{n}.done.json')
def dropped(n): return os.path.exists(f'{D}/{n}.dropped')
def status():
    out = []
    for b, R in blocks().items():
        c = f'{D}/claim-{b}'; t = open(c).read().split()[0] if os.path.exists(c) else ''; out.append((b, t, R)); print(f'block {b:2}', ('since ' + t[11:16] if t else 'free').ljust(12), *[n + (' DONE' if isdone(n) else ' dropped' if dropped(n) else ' ...') for n in R], sep='  ')
    n = sum(isdone(x) for _, _, R in out for x in R); print(n, 'reels done'); return out
def claim(take=None):
    got = {}
    def change():
        free = [b for b, R in blocks().items() if not os.path.exists(f'{D}/claim-{b}')]; old = [b for b, R in blocks().items() if os.path.exists(f'{D}/claim-{b}') and not all(isdone(n) or dropped(n) for n in R) and (now - datetime.datetime.fromisoformat(open(f'{D}/claim-{b}').read().split()[0])).total_seconds() > 3 * 3600]
        b = take if take else free[0] if free else old[0] if old else None
        if b is None: print('nothing is free: no block to take'); sys.exit(0)
        got['b'] = b; write(f'{D}/claim-{b}', now.isoformat(timespec='seconds') + ' ' + os.urandom(4).hex() + '\n'); return [f'{D}/claim-{b}']
    push(change, 'Day plan: a block is taken', undo=[lambda: f"{D}/claim-{got['b']}"]); b = got['b']; P = open(D + '/PLAN.md').read(); print('YOUR BLOCK:', b); [print('\n' + re.search(rf'^\d+\. \*\*{re.escape(n)}\*\*.*$', P, re.M)[0], '\n  (already done)' if isdone(n) else '') for n in blocks()[b]]
def save(msg): print(push(lambda: [here], msg))
def draw(name):
    f = root + '/studio/REELS'
    def change(): s = open(f).read(); write(f, name + (' ' if s == name + '\n' else '') + '\n'); return [f, here]
    print(push(change, 'Draw ' + name, undo=[f]))
def wait(name, minutes=40):
    t = time.time(); had = git('ls-tree', '--name-only', 'origin/main', 'm/reels/').stdout.count(f'/{name}-'); stop = t + minutes * 60
    while time.time() < min(stop, t + 540):
        git('fetch', '-q', ok=False); F = [x for x in git('ls-tree', '--name-only', 'origin/main', 'm/reels/').stdout.split() if re.fullmatch(rf'm/reels/{re.escape(name)}-\d+\.mp4', x)]
        if len(F) > int(os.environ.get('HAD', 0)): print('ready', sorted(F, key=lambda x: int(re.search(r'(\d+)\.mp4', x)[1]))[-1]); return
        time.sleep(30)
    print('not yet: call it again (one call waits 9 minutes at most). If 45 minutes have passed since "draw", look at: gh run list')
def done(name, extra):
    S = json.load(open(f'{here}/scripts/{name}.json')); git('fetch', '-q'); F = [x for x in git('ls-tree', '--name-only', 'origin/main', 'm/reels/').stdout.split() if re.fullmatch(rf'm/reels/{re.escape(name)}-\d+\.mp4', x)]
    if not F: sys.exit('no film in m/reels yet')
    b = S['business']; e = dict(reel=name, file=sorted(F, key=lambda x: int(re.search(r'(\d+)\.mp4', x)[1]))[-1], made=DAY, business=b, hook=S['hook'], title='', text='', link='https://' + json.load(open(here + '/facts.json'))[b]['url'], tags='', ai_pictures=False, posted={}); e.update(extra)
    if not (e['title'] and e['text']): sys.exit('title and text are missing')
    e['marks'] = S.get('marks'); print(push(lambda: [write(f'{D}/{name}.done.json', json.dumps(e, ensure_ascii=False, indent=1) + '\n'), here][1:], f'{name} is done'))
def finish():
    def change():
        Q = json.load(open(here + '/queue.json')); E = [json.load(open(p)) for p in glob.glob(D + '/*.done.json')]; E.sort(key=lambda e: -sum((e.get('marks') or {}).values())); have = {e['reel'] for e in E}; order = []; pool = E[:]
        while pool: last = order[-1]['business'] if order else ''; k = next((e for e in pool if e['business'] != last), pool[0]); order.append(k); pool.remove(k)
        Q['line'] = order + [q for q in Q['line'] if q['reel'] not in have]; write(here + '/queue.json', json.dumps(Q, ensure_ascii=False, indent=1) + '\n'); r = subprocess.run(['node', 'page.mjs', DAY, *[e['reel'] for e in order]], cwd=here, capture_output=True, text=True); print(r.stdout[-300:], r.stderr[-300:]); return [here, *glob.glob(root + f'/m/reels/{DAY}*.html')]
    print(push(change, 'The reels of the day are in the queue', undo=[here + '/queue.json'])); status()
if __name__ == '__main__':
    a = sys.argv[1:] or ['status']; git('fetch', '-q', ok=False)
    if a[0] in ('claim', 'draw', 'wait') and git('cat-file', '-e', f'origin/main:studio/reels/day/{DAY}/PAUSED', ok=False).returncode == 0:  # he said stop: a file named PAUSED in the folder of the day
        sys.exit('STOP. He paused the reels for today. Push what you have with: python3 day.py save "work so far", then end the run with one sentence. Start nothing new.')
    if a[0] == 'claim': claim(int(a[a.index('--take') + 1]) if '--take' in a else None)
    elif a[0] == 'save': save(a[1])
    elif a[0] == 'draw': draw(a[1])
    elif a[0] == 'wait': wait(a[1])
    elif a[0] == 'done': done(a[1], json.loads(a[2]))
    elif a[0] == 'drop': print(push(lambda: [write(f'{D}/{a[1]}.dropped', (a[2] if len(a) > 2 else '') + '\n'), here][1:], f'{a[1]} dropped'))
    elif a[0] == 'finish': finish()
    else: status()
