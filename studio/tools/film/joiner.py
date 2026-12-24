"""waits for the pieces of each film; as soon as a film is complete: joins it, adds the sound, publishes it in m/films"""
import json, subprocess, sys, time, os, glob, shutil
REPO, RUNS, *SL = sys.argv[1:]; RUNS = RUNS.split(); have = lambda s: {int(os.path.basename(p)[:-4]) for p in glob.glob(f'/tmp/in/{s}/*.mp4')}; got = set(); left = list(SL)
def api(path, q): return subprocess.run(['gh', 'api', '--paginate', path, '-q', q], capture_output=True, text=True).stdout.split('\n')
while left:
    names = [(r, n) for r in RUNS for n in api(f'repos/{REPO}/actions/runs/{r}/artifacts?per_page=100', '.artifacts[].name') if n.startswith('seg-') and (r, n) not in got and any(n.startswith(f'seg-{s}-') for s in left)]
    over = not [x for r in RUNS for x in api(f'repos/{REPO}/actions/runs/{r}/jobs?per_page=100', '.jobs[] | select(.name | startswith("draw")) | .status') if x and x != 'completed']
    for r, n in names:
        if subprocess.run(['gh', 'run', 'download', r, '-R', REPO, '-n', n, '-D', f'/tmp/new/{r}/{n}']).returncode == 0:
            for d in glob.glob(f'/tmp/new/{r}/{n}/*/'): shutil.copytree(d, '/tmp/in/' + d.rstrip('/').split('/')[-1], dirs_exist_ok=True)
            got.add((r, n))
    for s in left[:]:
        want = {a for a, b in json.load(open(f'studio/films/{s}/jobs.json'))['jobs']}
        if want <= have(s):
            print('joining', s, flush=True); left.remove(s)
            if subprocess.run(['bash', 'studio/tools/film/join.sh', s, os.getcwd()]).returncode: print('FAILED', s, flush=True); continue
            subprocess.run(f'git add m/films && git commit -qm "Film ready: {s}" && for i in 1 2 3; do git pull -q --rebase && git push -q && break; sleep 5; done', shell=True)
    if over and not names: break
    if left: time.sleep(45)
print('not complete:', {s: sorted({a for a, b in json.load(open(f'studio/films/{s}/jobs.json'))['jobs']} - have(s)) for s in left})
