"""Miniature film studio on top of Blender (Cycles, CPU). Units: 1 = 10 cm. Camera looks along +Y by default, Z is up.
A scene file does:   exec(open('/home/claude/biz/tools/film/studio.py').read());  init(...);  build things;  def pose(f): ...;  run('hook', 120, pose)
Command line:  python3 scene_hook.py test 0 40 90      -> quick stills in test/ (768x432, takes the shared lock)
               python3 scene_hook.py good 40           -> one full-quality still in test/
               python3 scene_hook.py                   -> the whole shot (every second frame) into n/   (only the coordinator does this)"""
import sys, os, time, fcntl
_LOCK = open('/tmp/biz_render.lock', 'w'); _HELD = len(sys.argv) > 1 and sys.argv[1] in ('test', 'good')
if len(sys.argv) < 2 and os.environ.get('BIZ_QUEUE') != '1': raise SystemExit('Use:  python3 scene_x.py test 0 40 90   or   good 80.   The full render is done by the queue only.')
if _HELD: fcntl.flock(_LOCK, fcntl.LOCK_EX)   # quick pictures: one Blender at a time, so that the machine does not run out of memory
import bpy, math, random, json
from mathutils import Vector, Matrix, Euler
HERE = os.path.dirname(os.path.abspath(sys.argv[0])) or '.'; pi = math.pi
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; M = {}
def lin(h):
    if not isinstance(h, str): return list(h)[:3] + [1]
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]
def mat(name, col, rough=.55, metal=0, emit=0, coat=0, alpha=1, spec=.5):
    """make a material and remember it by name; col '#rrggbb'. coat .4-.6 = lacquer or glazed tile. emit > 0 = glows"""
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; i = b.inputs
    i['Base Color'].default_value = lin(col); i['Roughness'].default_value = rough; i['Metallic'].default_value = metal; i['Coat Weight'].default_value = coat; i['Specular IOR Level'].default_value = spec; i['Alpha'].default_value = alpha
    if emit: i['Emission Color'].default_value = lin(col); i['Emission Strength'].default_value = emit
    M[name] = m; return m
def _m(m): return M[m] if isinstance(m, str) else m
def link(o, parent=None, loc=None, rot=None):
    if o.name not in S.collection.objects: S.collection.objects.link(o)
    if loc is not None: o.location = loc
    if rot is not None: o.rotation_euler = rot
    if parent: o.parent = parent
    return o
def mesh(v, f, m, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), smooth=False, bev=0, seg=3):
    me = bpy.data.meshes.new('m'); me.from_pydata(v, [], f); me.materials.append(_m(m)); o = bpy.data.objects.new('m', me)
    if smooth or bev:
        for p in me.polygons: p.use_smooth = True
    if bev: d = o.modifiers.new('v', 'BEVEL'); d.width = bev; d.segments = seg; d.limit_method = 'ANGLE'; d.harden_normals = True
    return link(o, parent, loc, rot)
def box(sx, sy, sz, x=0, y=0, z=0, m='white', bev=.03, parent=None, rot=0):
    """box, x y = centre, z = bottom. rot = turn around Z, or a full (rx, ry, rz)"""
    a, b = sx / 2, sy / 2; v = [(-a, -b, 0), (a, -b, 0), (a, b, 0), (-a, b, 0), (-a, -b, sz), (a, -b, sz), (a, b, sz), (-a, b, sz)]
    return mesh(v, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, parent, (x, y, z), rot if isinstance(rot, (tuple, list)) else (0, 0, rot), bev=min(bev, min(sx, sy, sz) * .45) if bev else 0)
def cyl(r, h, x=0, y=0, z=0, m='white', parent=None, r2=None, seg=48, rot=(0, 0, 0), bev=.02):
    """cylinder standing on z; r2 = top radius (cone, cup, lampshade)"""
    r2 = r if r2 is None else r2; v = [(math.cos(2 * pi * i / seg) * q, math.sin(2 * pi * i / seg) * q, zz) for q, zz in ((r, 0), (max(r2, .001), h)) for i in range(seg)]
    f = [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)] + [tuple(range(seg))[::-1], tuple(range(seg, 2 * seg))]
    return mesh(v, f, m, parent, (x, y, z), rot, True, min(bev, h * .3, max(r, r2) * .3) if bev else .001, 2)
def lathe(pts, x=0, y=0, z=0, m='white', parent=None, seg=48, rot=(0, 0, 0)):
    """turned shape from a profile [(radius, height), ...]: bottles, glasses, vases, balls, bells"""
    n = len(pts); v = [(r * math.cos(2 * pi * i / seg), r * math.sin(2 * pi * i / seg), h) for r, h in pts for i in range(seg)]
    f = [(k * seg + i, k * seg + (i + 1) % seg, (k + 1) * seg + (i + 1) % seg, (k + 1) * seg + i) for k in range(n - 1) for i in range(seg)]
    if pts[0][0] > .001: f.append(tuple(range(seg))[::-1])
    if pts[-1][0] > .001: f.append(tuple(range((n - 1) * seg, n * seg)))
    return mesh(v, f, m, parent, (x, y, z), rot, True, .001)
def ball(r, x=0, y=0, z=0, m='white', parent=None, sc=(1, 1, 1), seg=32):
    k = seg // 2; o = lathe([(r * math.sin(pi * i / k), -r * math.cos(pi * i / k)) for i in range(k + 1)], x, y, z, m, parent, seg); o.scale = sc; return o
def torus(R, r, x=0, y=0, z=0, m='white', parent=None, rot=(0, 0, 0), seg=64, k=16, arc=1):
    n = seg if arc == 1 else seg + 1; v = [((R + r * math.cos(2 * pi * j / k)) * math.cos(2 * pi * arc * i / seg), (R + r * math.cos(2 * pi * j / k)) * math.sin(2 * pi * arc * i / seg), r * math.sin(2 * pi * j / k)) for i in range(n) for j in range(k)]
    f = [(i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k, i * k + (j + 1) % k) for i in range(n if arc == 1 else n - 1) for j in range(k)]; return mesh(v, f, m, parent, (x, y, z), rot, True)
def tube(pts, r, m, parent=None, closed=False, smooth=True):
    """rope, cable, handle, ribbon edge: a round tube through 3D points"""
    d = bpy.data.curves.new('t', 'CURVE'); d.dimensions = '3D'; d.bevel_depth = r; d.bevel_resolution = 3; d.resolution_u = 10; d.use_fill_caps = True
    s = d.splines.new('NURBS' if smooth else 'POLY'); s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_cyclic_u = closed
    if smooth: s.order_u = min(4, len(pts)); s.use_endpoint_u = not closed
    d.materials.append(_m(m)); return link(bpy.data.objects.new('t', d), parent)
def strip(pts, w, m, parent=None, axis='y', thick=.02):
    """flat band (ribbon, road, paper roll) through 2D points; axis 'y': points are (x, z) and the band is w wide along Y; axis 'x': points are (y, z)"""
    v = []
    for a, z in pts:
        for s in (-w / 2, w / 2): v.append((a, s, z) if axis == 'y' else (s, a, z))
    f = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(pts) - 1)]; o = mesh(v, f, m, parent, smooth=True); d = o.modifiers.new('s', 'SOLIDIFY'); d.thickness = thick; return o
def rrect(w, h, r, d, m, x=0, y=0, z=0, parent=None, rot=(0, 0, 0), bev=.02, n=8):
    """rounded plate lying flat (thickness d along Z): cards, buttons, tags, phone bodies"""
    p = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1): a = math.radians(a0 + 90 * i / n); p.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    k = len(p); v = [(a, b, 0) for a, b in p] + [(a, b, d) for a, b in p]; f = [tuple(range(k))[::-1], tuple(range(k, 2 * k))] + [(i, (i + 1) % k, k + (i + 1) % k, k + i) for i in range(k)]
    return mesh(v, f, m, parent, (x, y, z), rot, bev=min(bev, d * .4) if bev else 0, seg=2)
def poly(pts, d, m, x=0, y=0, z=0, parent=None, rot=(0, 0, 0), bev=.02):
    """any flat outline [(x, y), ...] (counter-clockwise) given thickness d along Z: arrows, stars, silhouettes, jigsaw pieces"""
    k = len(pts); v = [(a, b, 0) for a, b in pts] + [(a, b, d) for a, b in pts]; f = [tuple(range(k))[::-1], tuple(range(k, 2 * k))] + [(i, (i + 1) % k, k + (i + 1) % k, k + i) for i in range(k)]
    return mesh(v, f, m, parent, (x, y, z), rot, bev=min(bev, d * .4) if bev else 0, seg=2)
def grp(x=0, y=0, z=0, parent=None, rot=(0, 0, 0)):
    """empty to move several things together: pass it as parent"""
    e = bpy.data.objects.new('g', None); return link(e, parent, (x, y, z), rot)
_F = {}
def font(path):
    if path not in _F: _F[path] = bpy.data.fonts.load(path)
    return _F[path]
FONT = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'; CJK = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def text(t, size, x=0, y=0, z=0, m='white', parent=None, rot=(pi / 2, 0, 0), ext=.02, align='CENTER', bev=0, ay='CENTER', ft=None):
    """3D letters. Default stands upright facing the camera; rot=(0,0,0) lies flat. ft = path of a .ttf (CJK for Chinese)"""
    d = bpy.data.curves.new('t', 'FONT'); d.body = t; d.font = font(ft or FONT); d.size = size; d.extrude = ext; d.bevel_depth = bev; d.bevel_resolution = 2; d.align_x = align; d.align_y = ay; d.materials.append(_m(m)); return link(bpy.data.objects.new('t', d), parent, (x, y, z), rot)
def picmat(path, emit=0, rough=.6, spec=.2):
    """material from an image file. emit .8 = looks like a lit screen or a clean print in dim light"""
    m = bpy.data.materials.new('pic'); m.use_nodes = True; n = m.node_tree.nodes; b = n['Principled BSDF']; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(HERE, path) if not path.startswith('/') else path); m.node_tree.links.new(t.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = spec
    if emit: m.node_tree.links.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit
    return m
def pic(w, h, m, x=0, y=0, z=0, parent=None, rot=(0, 0, 0)):
    """flat picture w x h, lying flat facing up; rot=(pi/2,0,0) = standing, facing the camera"""
    me = bpy.data.meshes.new('p'); me.from_pydata([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
    for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[i].uv = q
    me.materials.append(_m(m)); return link(bpy.data.objects.new('p', me), parent, (x, y, z), rot)
# ---- devices. screen(...) marks the plane whose four corners are followed, so that the real app is laid over it later, sharp
SCREENS = {}
def screen(name, w, h, x, y, z, parent, rot, glow=.0):
    if 'scr' not in M: mat('scr', '#0b0d10', .35, emit=0, spec=.15)
    o = pic(w, h, 'scr', x, y, z, parent, rot); o.hide_render = True; o['track'] = 1; SCREENS[name] = (o, w, h); return o   # only followed, never drawn
def phone(x=0, y=0, z=0, rot=(0, 0, 0), body='dark', name='phone', stand=True, h=8.4, parent=None):
    """phone, h tall. stand=True upright facing the camera, z = bottom edge; stand=False lying on its back. Screen ratio 390:844"""
    if 'dark' not in M: mat('dark', '#14171b', .3, .2, coat=.3)
    g = grp(x, y, z, parent, rot); q = grp(0, 0, h / 2 if stand else 0, g, (pi / 2, 0, 0) if stand else (0, 0, 0)); w = h * .487; t = h * .052
    rrect(w, h, w * .16, t, body, 0, 0, -t / 2, q, bev=t * .3); sw, sh = w * .925, w * .925 * 844 / 390; screen(name, sw, sh, 0, 0, t / 2 + .012, q, (0, 0, 0)); rrect(sw + .05, sh + .05, sw * .13, .014, 'scr', 0, 0, t / 2, q, bev=0); g['sw'] = sw; return g
def laptop(x=0, y=0, z=0, rot=0, body='steel', name='laptop', w=11, open_=-.3, parent=None):
    """open laptop on a table. Screen ratio 1440:900"""
    if 'steel' not in M: mat('steel', '#c9ccd0', .28, .9)
    if 'dark' not in M: mat('dark', '#14171b', .3, .2, coat=.3)
    if 'keys' not in M: mat('keys', '#2a2e33', .6)
    k = w / 11; g = grp(x, y, z, parent, (0, 0, rot)); d = 7.4 * k; rrect(w, d, .45 * k, .3 * k, body, 0, 0, 0, g, bev=.08 * k)
    for r in range(5):
        for c in range(13): box(.6 * k, .52 * k, .05 * k, (-4.2 + c * .7) * k, (2.55 - r * .64) * k, .3 * k, 'keys', .03 * k, g)
    rrect(3.6 * k, 2.1 * k, .2 * k, .015, body, 0, -2.2 * k, .3 * k, g, bev=0); s = grp(0, d / 2 - .15 * k, .3 * k, g, (open_, 0, 0)); q = grp(0, 0, 0, s, (pi / 2, 0, 0)); H = 7.15 * k; rrect(w, H, .45 * k, .22 * k, body, 0, H / 2, -.11 * k, q, bev=.06 * k)
    rrect(w - .24 * k, H - .24 * k, .36 * k, .02, 'dark', 0, H / 2, .11 * k, q, bev=0); sw = w - .6 * k; screen(name, sw, sw * 900 / 1440, 0, H / 2, .11 * k + .034, q, (0, 0, 0)); rrect(sw + .04, sw * .625 + .04, .16 * k, .012, 'scr', 0, H / 2, .11 * k + .02, q, bev=0); return g
# ---- light, camera, room
def light(kind, loc, tgt=(0, 0, 0), e=1000, size=6, col='#ffffff'):
    """kind 'AREA' (soft box, e in watts), 'SUN' (e about 1-4, size = softness .05-.3), 'SPOT' (size = cone in radians)"""
    d = bpy.data.lights.new(kind, kind); d.energy = e; d.color = lin(col)[:3]
    if kind == 'AREA': d.size = size
    elif kind == 'SUN': d.angle = size
    else: d.spot_size = size; d.spot_blend = .7; d.shadow_soft_size = .8
    o = bpy.data.objects.new(kind, d); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return link(o)
def room(col, r=9, back=14, m=None):
    """endless paper background: floor that curves up into the wall"""
    if not m: m = mat('room', col, .95, spec=.1)
    p = [(-60, 0)] + [(back - r, 0)] + [(back - r + r * math.sin(a), r - r * math.cos(a)) for a in [pi / 2 * i / 16 for i in range(1, 17)]] + [(back, 70)]; return strip(p, 200, m, axis='x', thick=.01)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam; cam.data.lens = 50; cam.data.sensor_width = 36
def view(az=-90, el=12, dist=30, tgt=(0, 0, 4), sx=0, sy=0, lens=None, roll=0):
    """camera on a sphere around tgt. az -90 = straight in front, -70 = from the right, -110 = from the left; el = height angle; sx, sy = slide the picture (sx -.15 puts the subject on the right)"""
    a, e = math.radians(az), math.radians(el); t = Vector(tgt); cam.location = t + Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))) * dist
    q = (t - cam.location).to_track_quat('-Z', 'Y'); cam.rotation_euler = (q @ Euler((0, 0, roll)).to_quaternion()).to_euler(); cam.data.shift_x = sx; cam.data.shift_y = sy
    if lens: cam.data.lens = lens
def focus(dist, fstop=2.8):
    """blur what is not at this distance (units); use gently"""
    cam.data.dof.use_dof = True; cam.data.dof.focus_distance = dist; cam.data.dof.aperture_fstop = fstop / 10
# ---- timing helpers
cl = lambda x: max(0., min(1., x))
def smooth(x): x = cl(x); return x * x * (3 - 2 * x)
def out(x, p=3): return 1 - (1 - cl(x)) ** p
def back(x, k=1.9): x = cl(x); return 1 + (k + 1) * (x - 1) ** 3 + k * (x - 1) ** 2
def bounce(x):
    x = cl(x)
    for a, b, c, d in ((1 / 2.75, 0, 0, 0), (2 / 2.75, 1.5 / 2.75, .75, 0), (2.5 / 2.75, 2.25 / 2.75, .9375, 0), (9, 2.625 / 2.75, .984375, 0)):
        if x < a: return 7.5625 * (x - b) ** 2 + c
def hide(o, h):
    for q in [o] + list(o.children_recursive): q.hide_render = bool(h) or 'track' in q
def pop(o, f, t0, dur=12):
    """thing appears at frame t0 with a small overshoot"""
    t = (f - t0) / dur; hide(o, t <= 0); o.scale = [max(.001, back(t))] * 3
def drop(o, f, t0, z1, z0=14, dur=14):
    """thing falls from z0 to z1 and bounces, starting at frame t0"""
    t = (f - t0) / dur; hide(o, t <= 0); o.location.z = z1 + (z0 - z1) * (1 - bounce(t))
def init(world='#f7dcd2', strength=.6, exposure=.35, seed=3, look='AgX - Medium High Contrast', spp=6):
    """world = colour of the light from everywhere, strength .3 (moody evening) to .75 (bright day). Same look as the FlatQuote film"""
    random.seed(seed); S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; b = S.world.node_tree.nodes['Background']; b.inputs[0].default_value = lin(world); b.inputs[1].default_value = strength
    c = S.cycles; S.render.engine = 'CYCLES'; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .1; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'FAST'
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 2; c.transparent_max_bounces = 4; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 4
    S.render.use_persistent_data = True; S.render.threads_mode = 'FIXED'; S.render.threads = 2; S.render.resolution_x, S.render.resolution_y = 1920, 1080; S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.color_mode = 'RGB'; S.render.image_settings.quality = 96
    S.view_settings.view_transform = 'AgX'; S.view_settings.look = look; S.view_settings.exposure = exposure; mat('white', '#f7f7f5', .6)
def corners():
    """screen corners in picture coordinates 0..1 (top-left, top-right, bottom-right, bottom-left)"""
    from bpy_extras.object_utils import world_to_camera_view as W; bpy.context.view_layer.update(); r = {}
    for n, (o, w, h) in SCREENS.items():
        q = [W(S, cam, o.matrix_world @ Vector((a * w / 2, b * h / 2, 0))) for a, b in ((-1, 1), (1, 1), (1, -1), (-1, -1))]; r[n] = [[round(p.x, 6), round(1 - p.y, 6)] for p in q]
    return r
PCT = 100   # full HD, like the FlatQuote film
def run(name, frames, pose, step=2):
    """frames at 30 per second; every second one is drawn, the ones between are computed later"""
    a = sys.argv[1:]; os.chdir(HERE); lock = _LOCK; mode = a[0] if a else 'full'
    fs = [int(x) for x in a[1:]] if mode in ('test', 'good') else list(range(0, frames, step)) + ([frames - 1] if (frames - 1) % step else []); d = 'test' if mode in ('test', 'good') else 'n'; os.makedirs(d, exist_ok=True)
    if mode == 'full': json.dump({'frames': frames, 'step': step, 'screens': {str(f): (pose(f), corners())[1] for f in range(frames)} if SCREENS else {}}, open(f'n/{name}.json', 'w'))
    S.render.resolution_percentage = 40 if mode == 'test' else PCT
    for f in fs:
        p = f'{d}/{name}_{f:03d}.jpg'
        if d == 'n' and os.path.exists(p): continue
        pose(f); t = time.time(); _HELD or fcntl.flock(lock, fcntl.LOCK_EX); w = time.time() - t; t = time.time(); S.render.filepath = os.path.join(HERE, p[:-4] + '.tmp.jpg'); bpy.ops.render.render(write_still=True); _HELD or fcntl.flock(lock, fcntl.LOCK_UN); os.replace(p[:-4] + '.tmp.jpg', p)
        if d == 'test' and SCREENS: json.dump(corners(), open(f'test/{name}.corners.json', 'w'))
        print('done', p, round(time.time() - t, 1), f'waited {w:.0f}' if w > 5 else '', flush=True); time.sleep(.06)
