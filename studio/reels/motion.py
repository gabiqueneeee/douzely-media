# python3 motion.py NAME : looks at the pictures of the preview, without any words on them. A reel where nothing moves for one second is refused, and so is a jump where most of the picture changes at once (unless the script says "cuts": [seconds]), and so is flashing, which can make people ill.
import sys, os, json, numpy as np; from PIL import Image; here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); n = sys.argv[1]; d = f'bl/_{n}'; T = json.load(open(f'scripts/{n}.time.json')); S = json.load(open(f'scripts/{n}.json')); import preview
fs = sorted(f for f in os.listdir(d) if f.endswith('.jpg')) if os.path.isdir(d) else []; bad = []
if len(fs) < len(range(0, T['blend'][1], 2)) - 1 or not os.path.exists(d+'/stamp') or open(d+'/stamp').read() != preview.stamp(): print('FAULT', n, 'no preview of this version: run python3 preview.py', n, 'and LOOK at the strips'); sys.exit(1)
A = [np.asarray(Image.open(f'{d}/{f}').convert('L').resize((90, 160), Image.BOX), dtype=np.float32) for f in fs]; mv = [float((abs((a-a.mean())-(b-b.mean())) > 12).mean()) for a, b in zip(A, A[1:])]; one = [float((abs(A[i]-A[min(i+15, len(A)-1)]) > 10).mean()) for i in range(len(A)-15)]
i = 0
while i < len(one):
    if one[i] < .006: bad.append(f'nothing moves from {i/15:.1f} to {i/15+1:.1f} s'); i += 15
    i += 1
for i, m in enumerate(mv):
    if m > (.86 if S.get('loop') else .62) and not any(abs((i+1)/15-c) < .2 for c in S.get('cuts', []) + T.get('cuts', [])): bad.append(f'the picture jumps at {(i+1)/15:.1f} s ({round(m*100)}% changes at once)')
if S.get('loop'):  # wild reels: something must happen in the first third of a second, and the longest calm is short
    f0 = float((abs(A[0]-A[5]) > 14).mean())
    if f0 < .08: bad.append(f'the first third of a second is too calm ({f0*100:.0f}% of the picture changes, it needs 8)')
lum = [float(a.mean()) for a in A]; turn = []; last = lum[0]; way = 0
for i, v in enumerate(lum): # every time the light goes the other way by more than a tenth
    if abs(v-last) > 13:
        w = 1 if v > last else -1
        if w != way: turn.append(i/15); way = w
        last = v
    elif (v-last)*way > 0: last = v
for a in turn:
    if sum(a <= q < a+1 for q in turn) > 4: bad.append(f'the picture flashes at {a:.1f} s'); break
for b in bad: print('FAULT', n+':', b)
if not bad: print('motion ok', n, 'quietest second', f'{min(one)*100:.1f}% of the picture, busiest step {max(mv)*100:.0f}%')
sys.exit(1 if bad else 0)
