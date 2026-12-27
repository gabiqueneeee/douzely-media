# python3 cast.py NAME [OUT.jpg] : the model sheet of a character: front, side, walking, five faces. LOOK at it before you use the character
import sys, os, subprocess, importlib; here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here + '/blend')
from kit import *; import math
name = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f'/tmp/{name}.cast.jpg'; s = reset(bg=hexc('#dceef9')); floor('#cfe5f3'); studio(); C = importlib.import_module('cast.' + name); c = C.make(); s.cycles.samples = 10; s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 560, 700, 100
cam, look = camera((0, -9, 1.9), (0, 0, 1.15), 95); files = []; Z = C.Z if hasattr(C, 'Z') else 1.75
def shot(n, close=0, **k):
    c.pose(1.0, **k); cam.data.lens = (200 if close else 95) * (1 if Z > 1 else 3.4); look.location = (0, 0, Z if close else Z * .66); cam.location = (0, -9, Z + (.2 if close else .15)); f = f'/tmp/_cast{len(files)}.jpg'; s.render.filepath = f; bpy.ops.render.render(write_still=True); files.append(f)
shot('front'); shot('side', turn=math.pi / 2); shot('three quarters', turn=-.7); W = getattr(c, 'walk', None)
f, up, far = c.step(.2) if hasattr(c, 'step') else (None, 0, 0); shot('walk', turn=-math.pi / 2 + .5, feet=f, lean=.1) if f else shot('back', turn=2.6)
for n, k in C.FACES.items(): shot(n, 1, **k)
I = sum((['-i', f] for f in files), []); n = len(files); subprocess.run(['ffmpeg', '-v', 'error', '-y', *I, '-filter_complex', f'xstack=inputs={n}:layout=' + '|'.join('+'.join(['w0'] * (i % 5)) .replace('w0+w0+w0+w0', 'w0+w0+w0+w0') + ('0' if i % 5 == 0 else '') + ('_h0' if i >= 5 else '_0') for i in range(n)) + ':fill=white,scale=1800:-1', out], check=True); print(out)
