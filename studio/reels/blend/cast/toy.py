# The body every character shares: a round vinyl toy with real eyelids, a mouth that opens inwards, hose arms and legs.
# A character is a subclass that builds the parts; pose(t, ...) puts everything in place for one moment, with no memory of the picture before.
import bpy, bmesh, math, numpy as np
from mathutils import Vector, Matrix, Euler, Quaternion
from kit import *
from move import *
RAD = math.radians
def V(*a): return Vector(a[0] if len(a) == 1 else a)
def srgb(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) / 255 for i in (0, 2, 4)], dtype=np.float32)
def empty(name, parent=None, at=(0, 0, 0)): o = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(o); o.location = at; o.parent = parent; o.rotation_mode = 'XYZ'; return o
def hang(o, parent): o.parent = parent; return o  # where it was built is where it sits in the parent
def place(o, M): o.matrix_world = M; return o
_BALL = {}
def _ball(u, v):  # one ball as numbers. Asking Blender for each ball anew took 37 s for a collar of 16 pieces, this way it takes 0.3 s
    if (u, v) not in _BALL: q = bmesh.new(); bmesh.ops.create_uvsphere(q, u_segments=u, v_segments=v, radius=1); q.verts.index_update(); _BALL[u, v] = (np.array([tuple(w.co) for w in q.verts], np.float64), [[w.index for w in f.verts] for f in q.faces]); q.free()
    return _BALL[u, v]
def blob(name, parts, m, voxel=.04, soft=10):  # balls ('b', middle, (rx,ry,rz)[, turn]) and sausages ('s', from, to, r1, r2) melted into one skin
    vs, fs, k = [], [], 0
    def add(q, M):
        nonlocal k
        A = np.array(M); vs.append(q[0] @ A[:3, :3].T + A[:3, 3]); fs.extend([[i + k for i in f] for f in q[1]]); k += len(q[0])
    for p in parts:
        if p[0] == 'b': add(_ball(40, 24), Matrix.Translation(p[1]) @ (Euler(p[3]).to_matrix().to_4x4() if len(p) > 3 else Matrix()) @ Matrix.Diagonal((*p[2], 1)))
        else:
            a, b = V(p[1]), V(p[2]); n = 9
            for i in range(n): u = i / (n - 1); r_ = p[3] + (p[4] - p[3]) * u; add(_ball(24, 14), Matrix.Translation(a.lerp(b, u)) @ Matrix.Diagonal((r_, r_, r_, 1)))
    me = bpy.data.meshes.new(name); me.from_pydata(np.concatenate(vs).tolist(), [], fs); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o
    r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; q = o.modifiers.new('s', 'SMOOTH'); q.factor = .5; q.iterations = soft
    for k in ('r', 's'): bpy.ops.object.modifier_apply(modifier=k)
    return _fin(o, m)
def _fin(o, m):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o
def cap(name, r, half, m, thick=0, rings=14, seg=48):  # a piece of a ball around -Y, half = half its opening in radians
    vs, fs = [(0, -r, 0)], []
    for i in range(1, rings + 1):
        a = half * i / rings
        for j in range(seg): b = 2 * math.pi * j / seg; vs.append((r * math.sin(a) * math.cos(b), -r * math.cos(a), r * math.sin(a) * math.sin(b)))
    for j in range(seg): fs.append((0, 1 + (j + 1) % seg, 1 + j))
    for i in range(rings - 1):
        for j in range(seg): a, b = 1 + i * seg, 1 + (i + 1) * seg; k = (j + 1) % seg; fs.append((a + j, a + k, b + k, b + j))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if thick: q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = thick; q.offset = 0; w = o.modifiers.new('b', 'BEVEL'); w.width = thick * .45; w.segments = 3; w.limit_method = 'ANGLE'
    return _fin(o, m)
def hose(name, m, n=18, parent=None):  # a soft tube through points that can move every picture
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 1; c.bevel_resolution = 7; c.use_fill_caps = True; s = c.splines.new('POLY'); s.points.add(n - 1); s.use_smooth = True; c.materials.append(m); o = bpy.data.objects.new(name, c); bpy.context.collection.objects.link(o); o.parent = parent; return o
def lay(o, pts, radii):  # pts: any number of points, spread over the points of the hose
    s = o.data.splines[0]; n = len(s.points)
    for i in range(n):
        u = i / (n - 1) * (len(pts) - 1); k = min(int(u), len(pts) - 2); p = V(pts[k]).lerp(V(pts[k + 1]), u - k); w = i / (n - 1) * (len(radii) - 1); j = min(int(w), len(radii) - 2) if len(radii) > 1 else 0
        s.points[i].co = (*p, 1); s.points[i].radius = radii[j] + (radii[j + 1] - radii[j]) * (w - j) if len(radii) > 1 else radii[0]
    o.data.update_tag()
def limb(a, b, long, bend, n=16, sag=1.):  # from a to b with an elbow; bend is the way the elbow points
    a, b = V(a), V(b); d = b - a; L = d.length; mid = (a + b) / 2; ax = d.normalized() if L > 1e-5 else V(0, 0, 1); e = V(bend); e = e - ax * e.dot(ax); e = e.normalized() if e.length > 1e-4 else V(0, 0, -1)
    h = math.sqrt(max(0, (long / 2) ** 2 - (L / 2) ** 2)) * sag; c1 = a + d * .22 + e * h * 1.15; c2 = a + d * .78 + e * h * 1.15; o = []
    for i in range(n): u = i / (n - 1); o.append(a * (1 - u) ** 3 + c1 * 3 * u * (1 - u) ** 2 + c2 * 3 * u * u * (1 - u) + b * u ** 3)
    return o
def aim(at, way, up=(0, 0, 1)):  # a frame whose +Y points the given way
    y = V(way).normalized(); z = V(up); z = (z - y * z.dot(y)); z = z.normalized() if z.length > 1e-4 else V(0, 0, 1).cross(y).normalized(); x = y.cross(z); return Matrix(((x.x, y.x, z.x, at[0]), (x.y, y.y, z.y, at[1]), (x.z, y.z, z.z, at[2]), (0, 0, 0, 1)))

class Eye:  # a ball in the head, a pupil that turns, an upper and a lower lid
    def __init__(s, head, at, r, lid, white='#fffaf2', pupil='#1b1512', size=.62, iris=None, turn=0):
        s.r = r; s.side = 1 if at[0] > 0 else -1; s.o = empty('eye', head, at); s.o.rotation_euler = (0, 0, turn); s.ball = hang(ball(r, (0, 0, 0), mat(white, .12)), s.o); s.p = empty('gaze', s.o)
        if iris: hang(cap('iris', r * 1.012, size * 1.35, mat(iris, .1)), s.p)
        s.half = size; s.pup = hang(cap('pupil', r * 1.024, size, mat(pupil, .06)), s.p); g = cap('glint', r * 1.04, .17, mat('#ffffff', .2, 0, 1.6)); s.g = hang(g, s.o); g2 = cap('glint2', r * 1.04, .08, mat('#ffffff', .2, 0, 1.2)); s.g2 = hang(g2, s.o)
        s.up = hang(cap('lid', r * 1.075, math.pi / 2, mat(lid, .42), .022 * r / .16), s.o); s.lo = hang(cap('lid2', r * 1.06, math.pi / 2, mat(lid, .42), .02 * r / .16), s.o)
    def wide(s, k, rings=14, seg=48):  # the pupil opens and closes on the ball of the eye, from .3 (a dot) to 1.6
        if abs(getattr(s, 'last', 1.) - k) < .002: return
        s.last = k; m = s.pup.data; r = s.r * 1.024; a = s.half * k * np.arange(1, rings + 1) / rings; b = 2 * math.pi * np.arange(seg) / seg; A, B = np.meshgrid(a, b, indexing='ij'); P = np.stack([r * np.sin(A) * np.cos(B), -r * np.cos(A), r * np.sin(A) * np.sin(B)], -1).reshape(-1, 3); m.vertices.foreach_set('co', np.concatenate([[[0, -r, 0]], P]).astype(np.float32).ravel()); m.update()
    def set(s, yaw, pitch, open_, tilt=0, low=0, size=1.):  # open_: 0 shut, 1 wide. tilt over 0: sad, under 0: cross. low: lower lid pushed up by a smile
        yaw, pitch = cl(yaw, -.6, .6), cl(pitch, -.5, .5); s.p.rotation_euler = (-pitch, 0, yaw); q = Euler((-pitch, 0, yaw)).to_matrix(); s.wide(size)
        for g, dx, dz in ((s.g, -.23, .27), (s.g2, .2, -.2)): v = q @ V(0, -1, 0); g.rotation_euler = (-pitch * .75 - dz, 0, yaw * .75 + dx)
        top, bot = RAD(-24 + 88 * cl(open_, 0, 1.15)), RAD(-26 - 34 * cl(open_ * 1.4) + 26 * low)
        s.up.rotation_euler = (-(top + math.pi / 2), tilt * s.side, 0); s.lo.rotation_euler = (-(bot - math.pi / 2), 0, 0)

class Toy:
    W = .8  # half the width of the painted face, in Blender units
    PX = 640
    def paint(s, base):  # the head's skin: a colour, and a painting in front that holds the mask, the cheeks and the mouth
        s.im = bpy.data.images.new('face', s.PX, s.PX, alpha=True); s.im.colorspace_settings.name = 'sRGB'; m = bpy.data.materials.new('face'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Roughness'].default_value = .42
        a = N.new('ShaderNodeAttribute'); a.attribute_name = 'rest'; x = N.new('ShaderNodeSeparateXYZ'); L.new(a.outputs['Vector'], x.inputs[0]); c = N.new('ShaderNodeCombineXYZ')
        for i, k in ((0, 'X'), (1, 'Z')): q = N.new('ShaderNodeMath'); q.operation = 'MULTIPLY_ADD'; q.inputs[1].default_value = .5 / s.W; q.inputs[2].default_value = .5; L.new(x.outputs[k], q.inputs[0]); L.new(q.outputs[0], c.inputs[i])
        t = N.new('ShaderNodeTexImage'); s.tex = t; t.image = s.im; t.extension = 'CLIP'; t.interpolation = 'Cubic'; L.new(c.outputs[0], t.inputs['Vector']); f = N.new('ShaderNodeMath'); f.operation = 'LESS_THAN'; f.inputs[1].default_value = 0; L.new(x.outputs['Y'], f.inputs[0]); g = N.new('ShaderNodeMath'); g.operation = 'MULTIPLY'; L.new(f.outputs[0], g.inputs[0]); L.new(t.outputs['Alpha'], g.inputs[1])
        k = N.new('ShaderNodeMix'); k.data_type = 'RGBA'; k.inputs[6].default_value = (*hexc(base), 1); L.new(g.outputs[0], k.inputs[0]); L.new(t.outputs['Color'], k.inputs[7]); L.new(k.outputs[2], b.inputs['Base Color']); u = (np.arange(s.PX, dtype=np.float32) + .5) / s.PX * 2 * s.W - s.W; s.X, s.Z = np.meshgrid(u, u); s.px = 2 * s.W / s.PX; s.sk = np.zeros((s.PX, s.PX, 4), np.float32); s.sk[..., :3] = srgb(base); return m
    def patch(s, h, d, a=1., soft=1.3):  # paint a shape: d is the distance to its edge, under 0 inside
        k = np.clip(.5 - d / (soft * s.px), 0, 1)[..., None] * a; s.sk[..., :3] = s.sk[..., :3] * (1 - k) + srgb(h) * k; s.sk[..., 3:] = np.maximum(s.sk[..., 3:], k)
    def oval(s, x, z, rx, rz, turn=0): c, q = math.cos(turn), math.sin(turn); X, Z = s.X - x, s.Z - z; a, b = (X * c + Z * q) / rx, (Z * c - X * q) / rz; r = np.sqrt(a * a + b * b); return (r - 1) * min(rx, rz)
    def skin(s, o):  # remember where every point of the head was, for the painting and the mouth
        n = len(o.data.vertices); s.rest = np.empty(n * 3, np.float32); o.data.vertices.foreach_get('co', s.rest); s.rest = s.rest.reshape(-1, 3); a = o.data.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', s.rest.ravel()); s.headmesh = o; return o
    MOUTH = dict(x=0, z=-.2, w=.26, h=.24, curl=.09, line=.012, deep=.13, dark='#4a1a1c', tongue='#ea7a78', lip='#4a2c22', teeth=None)
    def _lips(s, X, Z, open_, smile, wide):
        m = s.MOUTH; w = m['w'] * (wide * (1 - .18 * open_)); u = np.clip((X - m['x']) / w, -1.2, 1.2); e = np.sqrt(np.clip(1 - u * u, 0, 1)); c = m['z'] + smile * m['curl'] * (u * u - .45); return c + open_ * m['h'] * .32 * e, c - open_ * m['h'] * .68 * e, u, e
    def mouth(s, open_, smile, wide):
        m = s.MOUTH; top, bot, u, e = s._lips(s.X, s.Z, open_, smile, wide); im = s.sk.copy(); ln = m['line'] * (.35 + .65 * e)
        def put(h, d, a=1.): k = (np.clip(.5 - d / (1.3 * s.px), 0, 1) * a)[..., None]; im[..., :3] = im[..., :3] * (1 - k) + srgb(h) * k; im[..., 3:] = np.maximum(im[..., 3:], k)
        side = (np.abs(u) - 1) * m['w'] * wide; d = np.maximum(np.maximum(s.Z - top, bot - s.Z), side); put(m['lip'], d - ln); 
        if open_ > .04:
            put(m['dark'], d + .002); th = top - bot; tz = bot + th * .1; r = np.sqrt((u / .62) ** 2 + ((s.Z - tz) / np.maximum(th * .5, 1e-4)) ** 2); put(m['tongue'], np.maximum((r - 1) * .06, d + .012))
            if m['teeth']: put(m['teeth'], np.maximum(np.maximum(top - m.get('tooth', .045) - s.Z, d + .008), (np.abs(u) - .72) * m['w']))
        old = s.im; s.im = bpy.data.images.new('face', s.PX, s.PX, alpha=True); s.im.colorspace_settings.name = 'sRGB'; s.im.pixels.foreach_set(im.ravel()); s.im.update(); s.tex.image = s.im; bpy.data.images.remove(old)  # a fresh picture each time: Cycles keeps the old one otherwise
        R = s.rest; t, b, _, _ = s._lips(R[:, 0], R[:, 2], open_, smile, wide); g = 1 / (1 + np.exp(-np.clip(np.minimum(t - R[:, 2], R[:, 2] - b) / .011 - 1.2, -30, 30))) * (R[:, 1] < 0) * min(1, open_ * 3); P = R.copy(); P[:, 1] += m['deep'] * g * (.35 + .65 * open_)
        j = np.exp(-(((R[:, 0] - m['x']) / (m['w'] * 1.3)) ** 2)) * np.clip((m['z'] - R[:, 2]) / .12, 0, 1) * np.exp(-np.clip(m['z'] - .22 - R[:, 2], 0, None) / .12) * (R[:, 1] < 0); P[:, 2] -= j * open_ * m['h'] * .22
        s.headmesh.data.vertices.foreach_set('co', P.ravel()); s.headmesh.data.update()
    def talk(s, film, t, size=1.):  # how far the mouth is open while the voice speaks
        return cl(film.loud(t) * size) if film else 0.

class Biped(Toy):  # two legs, two arms, a round body and a big head. Sizes are changed in each character
    LEG, NECK, SHO, HIP, ARM, KNEE = .34, (0, -.04, 1.02), (.4, -.02, .82), .24, 1.15, .42
    ARMR, LEGR, KEEP = (.15, .125, .11), (.17, .15), .6
    def base(s, body, sleeve, leg):
        s.body, s.head = empty('body'), empty('head'); s.arms = [hose('arm', mat(sleeve, .55)) for _ in 'lr']; s.legs = [hose('leg', mat(leg, .5)) for _ in 'lr']; s.paws = [empty('paw') for _ in 'lr']; s.feet = [empty('foot') for _ in 'lr']; s.brows = []; s.line = [None, None]
        return s
    def face(s, look, yaw, pitch, M):  # look: a point in the scene, or (yaw, pitch) of the eyes
        if look is None: return 0, 0
        if len(look) == 2: return look
        d = (M.inverted() @ V(look)) - V(0, s.eyes[0].o.location.y, s.eyes[0].o.location.z); return math.atan2(d.x, max(.05, -d.y)), math.atan2(d.z, math.hypot(d.x, d.y))
    def step(s, phase, long=.26, high=.16):  # feet of a walk (y forward is -): two (forward, up, tilt), body height, and how far it went
        o = []
        for k in (0, .5):
            p = (phase + k) % 1
            if p < .5: o.append((long * (1 - 4 * p), 0, 0))
            else: u = (p - .5) * 2; o.append((long * (-1 + 2 * _s(u)), high * math.sin(math.pi * u), .5 * math.sin(2 * math.pi * u)))
        return o, .035 * math.cos(phase * 4 * math.pi), 4 * long * phase
    def pose(s, t, at=(0, 0, 0), turn=0, lean=0, roll=0, twist=0, drop=0, stretch=1., head=(0, 0, 0), look=None, lids=.75, tilt=0, low=0, brow=0, frown=0, mouth=0, smile=.4, wide=1., hands=(None, None), feet=None, breath=1., pupil=1., legs=True, awake=False):
        br = breath * math.sin(t * 1.9) * .012; st = stretch * (1 + br); M0 = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z'); R = Matrix.Translation((0, 0, s.LEG - drop)) @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y') @ Matrix.Rotation(twist, 4, 'Z'); B = M0 @ R
        k = 1 / math.sqrt(st); Bs = B @ Matrix.Diagonal((k * (1 + br * .6), k * (1 + br), st, 1)); place(s.body, Bs); yaw, pitch, rl = head; n = V(s.NECK)
        H = B @ Matrix.Translation((n.x, n.y, n.z * st)) @ Matrix.Rotation(-lean * s.KEEP, 4, 'X') @ Matrix.Rotation(-roll * s.KEEP, 4, 'Y') @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(-pitch, 4, 'X') @ Matrix.Rotation(rl, 4, 'Y') @ Matrix.Translation(s.SKULL); place(s.head, H); s.H, s.B, s.M0 = H, Bs, M0
        ey, ep = s.face(look, yaw, pitch, H); b = 0 if awake else blink(t, seed=s.SEED); o = cl(lids * (1 - b), 0, 1.15)
        for e in s.eyes: e.set(ey, ep, o, tilt, low, pupil)
        for q in s.brows: q.set(brow - .02 * b, frown)
        s.mouth(cl(mouth), smile, wide)
        for i, sd in enumerate((-1, 1)):
            h = hands[i]; sh = Bs @ V(s.SHO[0] * sd, *s.SHO[1:])
            if h is None: h = dict(at=M0 @ V((s.SHO[0] + .16) * sd, -.12 + .02 * math.sin(t * 1.9 + i), s.LEG + .12 - drop * .8 + br), way=M0.to_3x3() @ V(.1 * sd, -.25, -1))
            elif callable(h): h = h(s)  # a hand that belongs to the head or the body, worked out once those are in place
            p = V(h['at']); way = V(h.get('way', p - sh)); bend = V(h.get('bend', M0.to_3x3() @ V(sd * .45, .8, -.2))); up = h.get('up', M0.to_3x3() @ V(0, -.6, 1)); s.wrist = p; place(s.paws[i], aim(p, way, up) @ Matrix.Rotation(h.get('spin', 0), 4, 'Y')); q = limb(sh, p, h.get('long', s.ARM), bend); s.line[i] = q; lay(s.arms[i], q, s.ARMR)
            if h.get('curl') is not None and hasattr(s, 'fist'): s.fist(i, h['curl'])
        if legs:
            for i, sd in enumerate((-1, 1)):
                f = feet[i] if feet else (0, 0, 0); p = M0 @ V(s.HIP * sd * 1.08, -f[0], f[1]); hip = B @ V(s.HIP * sd, 0, .1); place(s.feet[i], Matrix.Translation(p) @ M0.to_3x3().to_4x4() @ Matrix.Rotation(f[2], 4, 'X')); lay(s.legs[i], limb(hip, p + V(0, 0, .1), s.KNEE, M0.to_3x3() @ V(0, -1, 0)), s.LEGR)
def _s(u): return u * u * (3 - 2 * u)

class Brow:  # a soft bar above the eye, always lying on the skin of the head
    def __init__(s, toy, at, long, thick, h, turn=0):
        from mathutils.bvhtree import BVHTree
        head = toy.head; s.skin = BVHTree.FromPolygons([tuple(v) for v in toy.rest], [tuple(q.vertices) for q in toy.headmesh.data.polygons]); s.thick = thick; s.at = at; s.side = 1 if at[0] > 0 else -1; o = blob('brow', [('s', (-long / 2, 0, 0), (0, 0, thick * .35), thick * .8, thick), ('s', (0, 0, thick * .35), (long / 2, 0, 0), thick, thick * .8)], mat(h, .5), thick * .28, 4); s.o = hang(o, head); s.turn = turn
    def set(s, up, frown):
        x, z = s.at[0] - s.side * frown * .03, s.at[1] + up * .075 - frown * .03; hit, n, _, _ = s.skin.ray_cast(V(x, -3, z), V(0, 1, 0)); hit, n = (hit, n) if hit else (V(x, -.5, z), V(0, -1, 0))
        s.o.location = hit + n * s.thick * .55; s.o.rotation_mode = 'QUATERNION'; s.o.rotation_quaternion = (V(0, -1, 0).rotation_difference(n)) @ Euler((0, s.side * (s.turn - frown * .45), 0)).to_quaternion()
