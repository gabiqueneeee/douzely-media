"""Miniature flat that builds itself. Usage: python flat.py OUTDIR START END [STEP] [SPP] [SCALE%]"""
import bpy, math, random, sys, os, time
from mathutils import Vector
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def lin(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

def mat(name, col, rough=.55, metal=0, emit=0, coat=0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
    if emit:
        b.inputs['Emission Color'].default_value = lin(col); b.inputs['Emission Strength'].default_value = emit
    return m

M = dict(plum=mat('plum', '#4b1a30', .45), wine=mat('wine', '#7d2c49', .4), rose=mat('rose', '#d58a83', .6), blush=mat('blush', '#efcabd', .7),
         screed=mat('screed', '#b9aca6', .9), white=mat('white', '#f6efe9', .6), stone=mat('stone', '#efe6df', .22, coat=.4), brass=mat('brass', '#c99a3a', .28, 1),
         yellow=mat('yellow', '#f0bd1c', .55), dark=mat('dark', '#2a1019', .35), steel=mat('steel', '#c9c6c6', .25, 1), green=mat('green', '#4f7a45', .6),
         green2=mat('green2', '#6f9a55', .6), linen=mat('linen', '#fbf6f1', .85), ceramic=mat('ceramic', '#ffffff', .12, coat=.6), glass=mat('glass', '#cfe0e2', .08, .2),
         t1=mat('t1', '#d58a83', .18, coat=.5), t2=mat('t2', '#e5aea2', .18, coat=.5), t3=mat('t3', '#c8736f', .18, coat=.5), tf=mat('tf', '#f3e7e0', .2, coat=.4),
         w1=mat('w1', '#bd9068', .42), w2=mat('w2', '#ad8058', .42), w3=mat('w3', '#c79f78', .42), w4=mat('w4', '#a07450', .42), oak=mat('oak', '#c9985f', .5),
         bulb=mat('bulb', '#ffd9a0', .4, emit=0))

def box(sx, sy, sz, x, y, z, m, bev=.02, parent=None, rot=0):
    """box with its bottom centre at x,y,z"""
    me = bpy.data.meshes.new('b'); hx, hy = sx / 2, sy / 2
    me.from_pydata([(-hx, -hy, 0), (hx, -hy, 0), (hx, hy, 0), (-hx, hy, 0), (-hx, -hy, sz), (hx, -hy, sz), (hx, hy, sz), (-hx, hy, sz)], [],
                   [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    me.materials.append(M[m] if isinstance(m, str) else m)
    o = bpy.data.objects.new('b', me); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler.z = rot
    if bev:
        d = o.modifiers.new('v', 'BEVEL'); d.width = min(bev, min(sx, sy, sz) * .45); d.segments = 3
        for p in me.polygons: p.use_smooth = True
        d.harden_normals = True
    if parent: o.parent = parent
    return o

def cyl(r, h, x, y, z, m, parent=None, r2=None, seg=40, rot=(0, 0, 0), bev=.012):
    r2 = r if r2 is None else r2
    v = [(math.cos(a) * q, math.sin(a) * q, zz) for q, zz in ((r, 0), (r2, h)) for a in (2 * math.pi * i / seg for i in range(seg))]
    f = [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)] + [tuple(range(seg))[::-1], tuple(range(seg, 2 * seg))]
    me = bpy.data.meshes.new('c'); me.from_pydata(v, [], f); me.materials.append(M[m])
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new('c', me); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = rot
    if bev:
        d = o.modifiers.new('v', 'BEVEL'); d.width = min(bev, h * .3, max(r, r2) * .3); d.segments = 2; d.limit_method = 'ANGLE'; d.harden_normals = True
    if parent: o.parent = parent
    return o

def ball(r, x, y, z, m, parent=None, sc=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=r, location=(x, y, z)); o = bpy.context.object
    o.data.materials.append(M[m]); o.scale = sc
    for p in o.data.polygons: p.use_smooth = True
    if parent: o.parent = parent
    return o

def grp(x, y, z=0):
    e = bpy.data.objects.new('g', None); S.collection.objects.link(e); e.location = (x, y, z); return e

def light(kind, loc, tgt, e, size, col):
    d = bpy.data.lights.new(kind, kind); d.energy = e; d.color = col
    if kind == 'AREA': d.size = size
    else: d.angle = size
    o = bpy.data.objects.new(kind, d); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return d
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; bg = S.world.node_tree.nodes['Background']
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam; cam.data.lens = 85; cam.data.sensor_width = 36
def view(az, el, dist, tgt, sx, sy):
    a, e = math.radians(az), math.radians(el); t = Vector(tgt)
    cam.location = t + Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))) * dist
    cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.shift_x = sx; cam.data.shift_y = sy
c = S.cycles; S.render.engine = 'CYCLES'; c.device = 'CPU'
c.samples = 6; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'FAST'; c.use_adaptive_sampling = True; c.adaptive_threshold = .1; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 0; c.caustics_reflective = c.caustics_refractive = False
S.render.use_persistent_data = True; S.render.threads_mode = 'FIXED'; S.render.threads = os.cpu_count()
S.render.resolution_x, S.render.resolution_y = 1920, 1080; S.render.resolution_percentage = 100
S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.color_mode = 'RGB'; S.render.image_settings.quality = 97
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = .35

cl = lambda x: max(0, min(1, x)); smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(cl(x)); out = lambda x: 1 - (1 - cl(x)) ** 3
def back(x):
    x = cl(x); k = 1.9; return 1 + (k + 1) * (x - 1) ** 3 + k * (x - 1) ** 2

def hide(o, h):
    for q in [o] + list(o.children_recursive): q.hide_render = h
c.samples = 6; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'FAST'; S.render.resolution_percentage = 100
FONT = bpy.data.fonts.load('/home/claude/film/fg700.ttf')
def text(t, size, x, y, z, m, parent=None, rot=(math.pi / 2, 0, 0), ext=.02, align='CENTER', bev=0, ay='CENTER'):
    d = bpy.data.curves.new('t', 'FONT'); d.body = t; d.font = FONT; d.size = size; d.extrude = ext; d.bevel_depth = bev; d.bevel_resolution = 2; d.align_x = align; d.align_y = ay
    d.materials.append(M[m] if isinstance(m, str) else m); o = bpy.data.objects.new('t', d); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = rot
    if parent: o.parent = parent
    return o
def picmat(path, emit=0, rough=.5, screen=False):
    m = bpy.data.materials.new('pic'); m.use_nodes = True; n = m.node_tree.nodes; b = n['Principled BSDF']; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path)
    m.node_tree.links.new(t.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    if screen:
        for q in list(b.inputs['Base Color'].links): m.node_tree.links.remove(q)
        b.inputs['Base Color'].default_value = (.01, .01, .01, 1); b.inputs['Roughness'].default_value = .9; b.inputs['Specular IOR Level'].default_value = 0
    if emit: m.node_tree.links.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit
    return m
def pic(w, h, m, x, y, z, parent=None, rot=(0, 0, 0)):
    me = bpy.data.meshes.new('p'); me.from_pydata([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
    for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[i].uv = q
    me.materials.append(m); o = bpy.data.objects.new('p', me); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = rot
    if parent: o.parent = parent
    return o
def run(name, frames, fn, dirn='n'):
    """argv: script [pct] [frame ...]  -> stills; no args -> full shot on twos"""
    a = sys.argv[1:]; pct = int(a[0]) if a else 80; S.render.resolution_percentage = pct
    fs = [int(x) for x in a[1:]] if len(a) > 1 else range(0, frames, 2); d = 'test' if len(a) > 1 else dirn; os.makedirs(d, exist_ok=True)
    for f in fs:
        p = f'{d}/{name}_{f:03d}.jpg'
        if d == dirn and os.path.exists(p): continue
        t = time.time(); fn(f); S.render.filepath = p[:-4] + '.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(p[:-4] + '.tmp.jpg', p); print('done', p, round(time.time() - t, 1), flush=True)
