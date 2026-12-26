# python3 blend.py SCENE FRAMES FROM TO OUTDIR [json] : draws pictures FROM..TO-1 of blend/SCENE.py
import sys, os, json, time; here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here+'/blend')
import importlib, bpy
name, frames, a, b, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), os.path.abspath(sys.argv[5]); arg = json.loads(sys.argv[6]) if len(sys.argv) > 6 else {}
os.makedirs(out, exist_ok=True); s = importlib.import_module(name).build(frames, arg); s.frame_start, s.frame_end = 1, frames; want = set(range(a, b)) if not arg.get('_only') else set(arg['_only']); last = max(want); t = time.time()
for i in range(last+1): # everything that falls is worked out from the first picture, every time the same
    s.frame_set(i+1)
    if i in want: s.render.filepath = f'{out}/{i:04d}.jpg'; bpy.ops.render.render(write_still=True)
print('drawn', len(want), 'in', round(time.time()-t), 's')
