# python3 blend.py SCENE FRAMES FROM TO OUTDIR [json] : draws pictures FROM..TO-1 of blend/SCENE.py
# {"_film":"NAME"} gives the scene the times of a whole reel. {"_only":[..]} draws single pictures. {"_px":240,"_smp":4} draws small and fast.
import sys, os, json, time; here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here+'/blend')
import importlib, bpy
name, frames, a, b, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), os.path.abspath(sys.argv[5]); arg = json.loads(sys.argv[6]) if len(sys.argv) > 6 else {}
if arg.get('_film'): from film import Film; arg['film'] = Film(arg['_film'])
os.makedirs(out, exist_ok=True); s = importlib.import_module(name).build(frames, arg); pose = None
if isinstance(s, tuple): s, pose = s  # a film: pose(t) puts everything in place for one moment, so nothing before it has to be worked out
if arg.get('_px'): s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = arg['_px'], arg['_px']*16//9, 100
if arg.get('_smp'): s.cycles.samples = arg['_smp']; s.cycles.adaptive_threshold = .2
if arg.get('_threads'): s.render.threads_mode = 'FIXED'; s.render.threads = arg['_threads']
s.frame_start, s.frame_end = 1, frames; want = sorted(set(arg['_only']) if arg.get('_only') else set(range(a, b, arg.get('_step', 1)))); last = max(want); t = time.time()
if pose:
    for i in (frames - 1, 0): pose(i / 30)  # every machine starts the film somewhere else: the last picture must be possible without the ones before it
def draw(i): s.render.filepath = f'{out}/{i:04d}.jpg'; bpy.ops.render.render(write_still=True)
if pose:
    for i in want: pose(i/30); bpy.context.view_layer.update(); draw(i)
else:
    for i in range(last+1): # everything that falls is worked out from the first picture, every time the same
        s.frame_set(i+1)
        if i in want: draw(i)
print('drawn', len(want), 'in', round(time.time()-t), 's')
