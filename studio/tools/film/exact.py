"""exact.py SLUG SRC LIST.json [spp] : draws scene SRC at the exact moments in the list (frame numbers with decimals) -> t/SRC_0012500.jpg. LIST empty: only tries the poses."""
import sys, os, json, time
SLUG, SRC, LIST = sys.argv[1:4]; SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 12; T0 = time.time(); XS = json.load(open(LIST)) if LIST.endswith('.json') else [float(x) for x in LIST.split(',')]; TRY = os.environ.get('TRY')
F = f'/home/claude/biz/films/{SLUG}/'; OUT = F + 't/'; os.makedirs(OUT, exist_ok=True); XS = [x for x in XS if TRY or not os.path.exists(f'{OUT}{SRC}_{round(x * 1000):07d}.jpg')]
if not XS: sys.exit()
G = {'__name__': 'scene', '__file__': '', 'NORUN': lambda *a, **k: None}
if SLUG == 'flatquote':
    os.chdir('/home/claude/film'); f = {'desk': 'desk.py', 'chat': 'phone.py', 'accept': 'phone.py', 'board': 'board.py', 'sky': 'sky.py'}[SRC]; s = open(f).read(); sys.argv = [f] + ([SRC] if f == 'phone.py' else []); os.environ['BIZ_QUEUE'] = '1'
    s = s.split('\nfull = len(A)')[0] if SRC == 'board' else s[:s.rindex('\nrun(')]; exec(compile(s, f, 'exec'), G); pose = G['fr'] if SRC == 'board' else G['setf']; import bpy; S = bpy.context.scene
else:
    os.chdir(F); sys.argv = [f'{F}scene_{SRC}.py']; os.environ['BIZ_QUEUE'] = '1'; G['__file__'] = sys.argv[0]; exec(compile(open(sys.argv[0]).read().replace("run('", "NORUN('"), sys.argv[0], 'exec'), G); pose = G['pose']; S = G['S']
import bpy
S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = 1920, 1080, 100; S.render.threads_mode = 'FIXED'; S.render.threads = os.cpu_count(); S.cycles.samples = SPP; S.cycles.adaptive_threshold = .05; S.cycles.denoising_quality = 'HIGH' if SPP > 6 else 'FAST'; S.cycles.denoising_prefilter = 'ACCURATE' if SPP > 6 else 'FAST'; S.cycles.use_animated_seed = False
S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.quality = 95; S.render.use_border = False; print(SLUG, SRC, 'ready', round(time.time() - T0, 1), flush=True)
for x in XS:
    if TRY: pose(x); continue
    t = time.time(); pose(x); p = f'{OUT}{SRC}_{round(x * 1000):07d}.jpg'; S.render.filepath = p[:-4] + '.part.jpg'; bpy.ops.render.render(write_still=True); os.replace(p[:-4] + '.part.jpg', p); print('done', os.path.basename(p), round(time.time() - t, 1), flush=True)
print('OK', flush=True); sys.stdout.flush(); os._exit(0)
