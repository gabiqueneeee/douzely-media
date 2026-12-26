"""are all 3D pictures of a film there? fills single holes from the two neighbours"""
import sys, os, json; os.chdir('/home/claude/biz/films/' + sys.argv[1]); sys.path.insert(0, '/home/claude/biz/tools/film')
S = json.load(open('cut2.json')); S = S if isinstance(S, list) else S['scenes']; os.makedirs('i', exist_ok=True); bad = 0
have = lambda n, k: next((f'{d}/{n}_{k:03d}.jpg' for d in ('n', 'i') if os.path.exists(f'{d}/{n}_{k:03d}.jpg')), None)
for n in {s['pic'].get('src') for s in S if s['pic'].get('src')}:
    b = max(int(max(s['pic']['a'], s['pic']['b'])) for s in S if s['pic'].get('src') == n)
    for k in range(b + 1):
        if have(n, k): continue
        a, c = have(n, k - 1), have(n, k + 1)
        if a and c:
            import cv2; from mids import mid; cv2.imwrite(f'i/{n}_{k:03d}.jpg', mid(cv2.imread(a), cv2.imread(c)), [1, 95])
        else: bad += 1
print(sys.argv[1], 'missing', bad); sys.exit(1 if bad else 0)
