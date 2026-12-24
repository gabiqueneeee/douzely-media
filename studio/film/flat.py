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

W, D, H = 10, 7.4, 2.6     # x to the right, y to the back
BX, BY = 3.1, 4.5          # bathroom corner (x < BX, y > BY)
RX, RY = 4.1, 4.1          # bedroom corner (x < RX, y < RY)

# --- walls whose paint follows a sweep value -------------------------------------------------
def painted(name, axis, raw, new):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']
    g = n.new('ShaderNodeNewGeometry'); s = n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Position'], s.inputs[0])
    v = n.new('ShaderNodeValue'); c = n.new('ShaderNodeMath'); c.operation = 'LESS_THAN'
    l.new(s.outputs[axis], c.inputs[0]); l.new(v.outputs[0], c.inputs[1])
    x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = lin(raw); x.inputs[7].default_value = lin(new)
    l.new(c.outputs[0], x.inputs[0]); l.new(x.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .7
    v.outputs[0].default_value = -5
    return m, v.outputs[0]
RAW = '#a99b95'
mL, vL = painted('pL', 'Y', RAW, '#e3a79b'); mB, vB = painted('pB', 'X', RAW, '#f7ede6'); mP, vP = painted('pP', 'X', RAW, '#f7ede6')

base = grp(W / 2, D / 2, 0)
box(W + .5, D + .5, .5, 0, 0, -.62, 'plum', .08, base); box(W + .1, D + .1, .13, 0, 0, -.13, 'screed', .01, base)
walls = []
T = .16
def wall(sx, sy, h, x, y, m, cap=True):
    g = grp(x, y); box(sx, sy, h, 0, 0, 0, m, .012, g)
    if cap: box(sx + .012, sy + .012, .035, 0, 0, h, 'plum', .008, g)
    walls.append(g); return g
wall(T, D + 2 * T, H, -T / 2, D / 2, mL)
# back wall with a window over the kitchen
wx0, wx1, wz0, wz1 = 5.0, 7.4, 1.25, 2.2
gb = grp(W / 2, D + T / 2)
for a, b_, z0, z1 in ((0, wx0, 0, H), (wx1, W, 0, H), (wx0, wx1, 0, wz0), (wx0, wx1, wz1, H)):
    box(b_ - a, T, z1 - z0, (a + b_) / 2 - W / 2, 0, z0, mB, 0, gb)
box(W + .012, T + .012, .035, 0, 0, H, 'plum', .008, gb); walls.append(gb)
for x in (wx0, (wx0 + wx1) / 2, wx1): box(.06, .1, wz1 - wz0, x - W / 2, -.03, wz0, 'plum', .01, gb)
for z in (wz0, wz1 - .06): box(wx1 - wx0 + .06, .1, .06, (wx0 + wx1) / 2 - W / 2, -.03, z, 'plum', .01, gb)
PH = 1.05
wall(T, D - BY - T / 2, PH, BX, (D + BY + T / 2) / 2, mP); wall(1.5, T, PH, .75, BY, mP); wall(BX - 2.4 + T / 2, T, PH, (BX + 2.4 + T / 2) / 2, BY, mP)
wall(T, 2.7, PH, RX, 1.35, mP); wall(T, .5, PH, RX, RY - .25, mP)

# --- items: (segment, start frame in the segment, object, style) ------------------------------
IT = []
def add(seg, t, o, style='pop'): IT.append([seg, t, o, style, o.location.copy()]); return o

# 1 wood floor, not in the bathroom
pw, pl = .235, 1.55; r = 0; y = pw / 2
while y < D:
    x = -(r * .53 % 1) * pl
    while x < W:
        a, b_ = max(x, 0), min(x + pl, W)
        if y > BY and b_ > BX: a = max(a, BX)
        if b_ - a > .05 and not (y > BY and b_ <= BX + .01):
            o = box(b_ - a - .012, pw - .012, .045, (a + b_) / 2, y, 0, random.choice(['w1', 'w1', 'w2', 'w3', 'w3', 'w4']), .008)
            add('floor', ((W - (a + b_) / 2) * .55 + y) / (W * .55 + D) * 30, o, 'lay')
        x += pl
    y += pw; r += 1
# 3 bathroom: tiles, bath, basin, wc
q = .31
for i in range(10):
    for j in range(9):
        px, py = q * (i + .5), BY + T / 2 + q * (j + .5)
        if px < BX - T / 2 and py < D: add('bath', (i + j) * .55, box(q - .014, q - .014, .045, px, py, 0, 'tf', .006), 'lay')
for k in range(6):
    for j in range(9):
        o = box(.03, q - .014, q - .014, .015, BY + T / 2 + q * (j + .5), .05 + q * k, random.choice(['t1', 't1', 't2', 't3']), .006); add('bath', 6 + (8 - j + k) * .7, o, 'tile')
    for i in range(10):
        if q * (i + .5) < BX - T / 2:
            o = box(q - .014, .03, q - .014, q * (i + .5), D - .015, .05 + q * k, random.choice(['t1', 't1', 't2', 't3']), .006); add('bath', 6 + (i + k) * .7, o, 'tile')
g = grp(.5, 5.95); box(.85, 1.9, .55, 0, .35, .045, 'ceramic', .12, g); box(.6, 1.6, .03, 0, .35, .575, 'glass', .1, g); cyl(.025, .35, 0, 1.18, .58, 'brass', g); add('bath', 20, g)
g = grp(1.75, D - .3); box(.85, .48, .5, 0, 0, .3, 'oak', .02, g); box(.89, .5, .05, 0, 0, .8, 'stone', .01, g); cyl(.2, .1, 0, 0, .85, 'ceramic', g, .24); cyl(.018, .25, 0, .18, .85, 'brass', g)
o = cyl(.36, .03, 0, .24, 1.62, 'glass', g, rot=(math.pi / 2, 0, 0)); cyl(.385, .02, 0, .25, 1.62, 'brass', g, rot=(math.pi / 2, 0, 0)); add('bath', 24, g)
g = grp(2.65, D - .4); box(.36, .2, .75, 0, .22, .045, 'ceramic', .04, g); box(.36, .5, .38, 0, -.1, .045, 'ceramic', .1, g); add('bath', 28, g)
# 4 kitchen
for i in range(7):
    x = 3.62 + i * .62; g = grp(x, D - .33); m = 'steel' if i == 3 else 'plum'
    box(.6, .6, .82, 0, 0, .06, m, .015, g); box(.3, .025, .025, 0, -.32, .72, 'brass', .008, g)
    if i == 3: box(.44, .02, .34, 0, -.305, .28, 'dark', .02, g)
    add('kitchen', i * 2, g)
g = grp(3.62 + 3 * .62, D - .33); box(4.36, .66, .06, 0, -.01, .88, 'stone', .012, g); add('kitchen', 14, g)
g = grp(3.62 + 3 * .62, D - .36)
for dx in (-.13, .13):
    for dy in (-.12, .14): cyl(.09, .015, dx, dy, .94, 'dark', g)
add('kitchen', 18, g)
g = grp(3.95, D - .2)
for i in range(2): box(.6, .36, .75, i * .62 - .31, 0, 1.55, 'plum', .015, g)
add('kitchen', 16, g)
g = grp(8.25, D - .36); box(.75, .68, 1.95, 0, 0, .045, 'yellow', .06, g); box(.75, .02, .02, 0, -.345, 1.25, 'dark', 0, g); box(.03, .04, .4, -.28, -.36, 1.35, 'brass', .01, g); box(.03, .04, .5, -.28, -.36, .65, 'brass', .01, g); add('kitchen', 20, g)
g = grp(5.75, 5.25); box(2.1, .8, .84, 0, 0, .045, 'wine', .02, g); box(2.3, .96, .06, 0, 0, .885, 'stone', .015, g); add('kitchen', 24, g)
for i in range(3):
    g = grp(5.05 + i * .7, 4.55); cyl(.17, .05, 0, 0, .66, 'oak', g); [cyl(.014, .62, .11 * math.cos(a), .11 * math.sin(a), .045, 'dark', g) for a in (.8, 2.4, 3.9, 5.5)]; add('kitchen', 27 + i * 2, g)
# 5 wardrobes along the bedroom's left wall
for i in range(4):
    g = grp(.33, .5 + i * .8 - .06); box(.6, .78, 2.25, 0, 0, .045, 'oak', .012, g)
    for k in range(9): box(.03, .055, 2.12, .31, -.32 + k * .08, .1, 'oak', .012, g)
    box(.04, .025, .5, .345, .3 if i % 2 == 0 else -.3, 1.0, 'brass', .008, g); add('robe', i * 6, g)
# 6 lights
LI = []
def lamp(x, y, drop, t, power):
    g = grp(x, y); cyl(.008, H + .35 - drop - .2, 0, 0, drop + .2, 'dark', g, bev=0); cyl(.2, .2, 0, 0, drop, 'yellow', g, .06); ball(.075, 0, 0, drop + .0, 'bulb', g)
    d = bpy.data.lights.new('p', 'POINT'); d.color = (1, .72, .42); d.energy = 0; d.shadow_soft_size = .12
    o = bpy.data.objects.new('p', d); S.collection.objects.link(o); o.parent = g; o.location = (0, 0, drop - .12)
    LI.append((t, d, power)); add('light', t, g, 'hang')
for i in range(3): lamp(5.05 + i * .7, 5.25, 1.85, i * 4, 34)
lamp(7.9, 2.0, 1.75, 12, 60); lamp(2.6, 1.9, 1.95, 16, 45); lamp(1.6, 5.9, 2.0, 19, 32)
# 7 furniture
g = grp(7.0, 2.0); box(3.4, 2.5, .03, 0, 0, .045, 'blush', .01, g); box(3.1, .06, .004, 0, 1.0, .076, 'wine', 0, g); box(3.1, .06, .004, 0, -1.0, .076, 'wine', 0, g); add('move', 0, g)
g = grp(5.35, 2.0)
box(.95, 2.3, .3, 0, 0, .16, 'yellow', .08, g); box(.25, 2.3, .72, -.42, 0, .16, 'yellow', .1, g)
for s in (-1, 1): box(.95, .22, .52, 0, s * 1.06, .16, 'yellow', .09, g); box(.7, .92, .17, .1, s * .47, .45, 'yellow', .07, g)
o = box(.14, .42, .42, -.18, .6, .6, 'wine', .06, g); o.rotation_euler.y = -.25; o = box(.14, .42, .42, -.18, -.62, .6, 'blush', .06, g); o.rotation_euler.y = -.25
add('move', 5, g)
g = grp(7.0, 2.0); cyl(.5, .05, 0, 0, .36, 'oak', g); cyl(.06, .3, 0, 0, .07, 'dark', g); cyl(.26, .02, 0, 0, .06, 'dark', g); box(.3, .22, .04, .12, .1, .41, 'wine', .01, g); cyl(.05, .09, -.2, -.1, .41, 'ceramic', g); add('move', 10, g)
g = grp(8.75, 2.0);
box(.8, .85, .26, 0, 0, .2, 'rose', .1, g); box(.2, .85, .62, .36, 0, .2, 'rose', .1, g); [cyl(.025, .18, a * .3, b * .32, .045, 'oak', g) for a in (-1, 1) for b in (-1, 1)]; add('move', 13, g)
g = grp(2.55, 1.75); box(2.1, 1.75, .24, 0, 0, .1, 'oak', .04, g); box(2.0, 1.68, .22, 0, 0, .32, 'linen', .1, g); box(1.25, 1.74, .1, .4, 0, .47, 'rose', .05, g); [box(.4, .62, .15, -.76, s * .4, .52, 'linen', .07, g) for s in (-1, 1)]; box(.1, 1.8, .95, -1.08, 0, .045, 'wine', .05, g); add('move', 16, g)
def plant(x, y, t, s=1):
    g = grp(x, y); cyl(.17 * s, .34 * s, 0, 0, .045, 'wine', g, .22 * s)
    for k in range(13):
        a = k * 2.4; h = (.62 + .06 * k) * s; rr = (.1 + .018 * k) * s
        o = ball(.2 * s, rr * math.cos(a), rr * math.sin(a), h, 'green' if k % 2 else 'green2', g, (.42, .12, 1)); o.rotation_euler = (.55 * math.sin(a), .55 * math.cos(a), a)
    add('move', t, g)
plant(9.4, 3.9, 22, 1.25); plant(.45, 3.72, 25, .9); plant(9.35, 6.95, 27, 1)
g = grp(5.75, 5.25); cyl(.17, .07, .55, 0, .945, 'ceramic', g, .24); [ball(.075, .55 + .09 * math.cos(a), .09 * math.sin(a), 1.05, 'yellow', g) for a in (0, 2.1, 4.2)]; add('move', 28, g)
# framed picture on the back wall and bedroom art
g = grp(9.1, D - .02); box(.7, .04, .9, 0, 0, 1.25, 'dark', .01, g); box(.6, .05, .8, 0, -.005, 1.3, 'blush', 0, g); cyl(.17, .06, 0, .0, 1.75, 'wine', g, rot=(math.pi / 2, 0, 0)); add('move', 30, g, 'tile')

# paint roller
ro = grp(0, 0); cyl(.13, .55, 0, 0, -.27, 'yellow', ro); cyl(.015, .7, .16, 0, -.95, 'steel', ro); cyl(.035, .3, .16, 0, -1.2, 'plum', ro)

# --- light, camera, render ---------------------------------------------------------------------
def light(kind, loc, tgt, e, size, col):
    d = bpy.data.lights.new(kind, kind); d.energy = e; d.color = col
    if kind == 'AREA': d.size = size
    else: d.angle = size
    o = bpy.data.objects.new(kind, d); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return d
sun = light('SUN', (9, -7, 13), (3, 4, 0), 3.0, .12, (1, .93, .85)); fill = light('AREA', (15, -5, 7), (5, 3, 0), 420, 7, (1, .82, .78))
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; bg = S.world.node_tree.nodes['Background']; bg.inputs[0].default_value = lin('#f7dcd2'); bg.inputs[1].default_value = .75
bpy.ops.mesh.primitive_plane_add(size=120, location=(5, 3, -.625)); bpy.context.object.data.materials.append(mat('ground', '#f3d3c8', .95))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam; cam.data.lens = 85; cam.data.sensor_width = 36
def view(az, el, dist, tgt, sx, sy):
    a, e = math.radians(az), math.radians(el); t = Vector(tgt)
    cam.location = t + Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))) * dist
    cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.shift_x = sx; cam.data.shift_y = sy
c = S.cycles; S.render.engine = 'CYCLES'; c.device = 'CPU'
c.samples = int(sys.argv[5]) if len(sys.argv) > 5 else 20; c.use_adaptive_sampling = True; c.adaptive_threshold = .1; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 0; c.caustics_reflective = c.caustics_refractive = False
S.render.use_persistent_data = True; S.render.threads_mode = 'FIXED'; S.render.threads = os.cpu_count()
S.render.resolution_x, S.render.resolution_y = 1920, 1080; S.render.resolution_percentage = int(sys.argv[6]) if len(sys.argv) > 6 else 100
S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.color_mode = 'RGB'; S.render.image_settings.quality = 97
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = .35

# --- time --------------------------------------------------------------------------------------
SEG = [('shell', 42), ('floor', 44), ('paint', 50), ('bath', 44), ('kitchen', 48), ('robe', 32), ('light', 36), ('move', 46), ('orbit', 90)]
ST = {}; n = 0
for k, d in SEG: ST[k] = n; n += d
TOTAL = n
cl = lambda x: max(0, min(1, x)); smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(cl(x)); out = lambda x: 1 - (1 - cl(x)) ** 3
def back(x):
    x = cl(x); k = 1.9; return 1 + (k + 1) * (x - 1) ** 3 + k * (x - 1) ** 2
def hide(o, h):
    for q in [o] + list(o.children_recursive): q.hide_render = h

def setf(f):
    # shell
    base.scale = [out(f / 16)] * 3 if f < 16 else [1] * 3
    for i, g in enumerate(walls):
        t = (f - 12 - i * 2.4) / 16; g.scale = (1, 1, max(.001, back(t))); hide(g, t <= 0)
    for seg, t0, o, st, loc in IT:
        t = f - ST[seg] - t0; on = t > 0
        if o.hide_render == on: hide(o, not on)
        if not on: continue
        if st == 'lay': k = out(t / 10); o.location.z = loc.z + (1 - k) * 1.1; o.scale = [max(.01, out(t / 6))] * 3
        elif st == 'tile': o.scale = [max(.01, back(t / 11))] * 3
        elif st == 'hang': o.location.z = loc.z + (1 - back(t / 14)) * 1.6; o.scale = [1] * 3
        else: k = back(t / 13); o.scale = [max(.01, k)] * 3; o.location.z = loc.z + (1 - out(t / 9)) * .9
    # paint sweep with the roller at its edge
    p = (f - ST['paint'] - 2) / 42; s = smooth(p) * (D + W + .4) if p > 0 else -1
    vL.default_value = s if p > 0 else -5; vB.default_value = s - D if p > 0 else -5; vP.default_value = s - D + 1 if p > 0 else -5
    if p >= 1: vL.default_value = vB.default_value = vP.default_value = 99
    hide(ro, not 0 < p < 1)
    if 0 < p < 1:
        z = 1.55 + .75 * math.sin(f * .75)
        if s < D: ro.location = (.17, s, z); ro.rotation_euler.z = 0
        else: ro.location = (s - D, D - .17, z); ro.rotation_euler.z = -math.pi / 2
    # lamps
    lit = 0; e0 = smooth((f - ST['orbit']) / 70)
    for t0, d, pw_ in LI:
        k = smooth((f - ST['light'] - t0 - 10) / 8); d.energy = pw_ * k * (1.5 + 1.2 * e0); lit = max(lit, k)
    M['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 14 * lit
    e = smooth((f - ST['orbit']) / 70); dim = 1 - .15 * lit - .5 * e
    sun.energy = 3.0 * dim; fill.energy = 420 * dim; bg.inputs[1].default_value = .75 * (1 - .12 * lit - .42 * e); sun.color = (1, .93 - .13 * e, .85 - .25 * e)
    # camera: still while building, slow arc at the end
    o = smooth((f - ST['orbit']) / (SEG[-1][1] - 1))
    view(-52 + 13 * o, 37 - 6 * o, 52 - 7 * o, (W / 2, D / 2, .5), -.15 + .02 * o, -.01)

if __name__ == '__main__':
    d, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); step = int(sys.argv[4]) if len(sys.argv) > 4 else 1
    os.makedirs(d, exist_ok=True); print('TOTAL', TOTAL, ST)
    for f in range(a, min(b, TOTAL), step):
        p = f'{d}/{f:04d}.jpg'
        if os.path.exists(p): continue
        t = time.time(); setf(f); S.render.filepath = p[:-4] + '.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(p[:-4] + '.tmp.jpg', p)
        print('frame', f, round(time.time() - t, 1), flush=True)
