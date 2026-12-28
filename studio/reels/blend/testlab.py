# The laboratory of the cat: toy water, a phone that does not drip, a thousand pieces, a fish who takes notes, an Earth you can wring out like a cloth.
from shopprops import *
def ico(k=2): b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=k, radius=1); v = np.array([tuple(q.co) for q in b.verts], np.float32); f = [[q.index for q in p.verts] for p in b.faces]; b.free(); return v, f
def put(o, P): o.data.vertices.foreach_set('co', np.asarray(P, np.float32).ravel()); o.data.update()
class Drops:  # hundreds of balls in one mesh. set(places n x 3, sizes n or n x 3)
    def __init__(s, n, m, k=3): s.n = n; s.v, f = ico(k); q = len(s.v); s.o = one('drops', [(0, 0, 0)] * (n * q), [tuple(i * q + j for j in p) for i in range(n) for p in f], m, True)
    def set(s, P, S):
        P, S = np.asarray(P, np.float32), np.asarray(S, np.float32); S = np.repeat(S[:, None], 3, 1) if S.ndim == 1 else S; k = len(P); A = np.zeros((s.n, len(s.v), 3), np.float32); A[:] = (0, 0, -900); A[:k] = P[:, None] + s.v[None] * S[:, None]; put(s.o, A)
class Fly:  # numbers for things that are thrown: from one place, each with its own way
    def __init__(s, n, at, speed, up, wide=1., seed=1, way=(0, 0, 0), size=.04):
        r = np.random.default_rng(seed); a = r.uniform(0, 6.283, n); k = r.uniform(.25, 1, n); s.v = np.stack([np.cos(a) * k * speed * wide, np.sin(a) * k * speed * .8, up * r.uniform(.3, 1.1, n)], -1) + np.array(way); s.p = np.array(at) + r.normal(0, .04, (n, 3)); s.s = size * r.uniform(.35, 1.2, n); s.r = r
    def at(s, u, g=9.8, floor=None):
        P = s.p + s.v * u; P[:, 2] -= .5 * g * u * u
        if floor is not None: P[:, 2] = np.maximum(P[:, 2], floor)
        return P
def water(h='#1f9dff', rough=.04, glow=.12): return mat(h, rough, 0, glow)
class Stream:  # a thick rope of water along any path, with waves that run through it
    def __init__(s, m, nu=70, nv=26): s.nu, s.nv = nu, nv; s.o = one('stream', [(0, 0, 0)] * (nu * nv), [(i * nv + j, i * nv + (j + 1) % nv, (i + 1) * nv + (j + 1) % nv, (i + 1) * nv + j) for i in range(nu - 1) for j in range(nv)], m, True)
    def set(s, path, r, t, speed=5., rough=.16, up=(0, 1, 0)):  # path: points, r: radii along it
        u = np.linspace(0, 1, s.nu); P = np.array([tuple(p) for p in path], np.float32); q = np.linspace(0, 1, len(P)); C = np.stack([np.interp(u, q, P[:, i]) for i in range(3)], -1); R = np.interp(u, np.linspace(0, 1, len(r)), r); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9; A = np.cross(T, np.array(up, np.float32)); A /= np.linalg.norm(A, axis=1)[:, None] + 1e-9; B = np.cross(T, A)
        b = np.linspace(0, 2 * np.pi, s.nv, endpoint=False); L = np.linalg.norm(np.diff(P, axis=0), axis=1).sum(); x = u * L; X, G = np.meshgrid(x, b, indexing='ij'); W = 1 + rough * (np.sin(X * 6 - t * speed * 6 + 2 * np.sin(G * 2)) * .5 + np.sin(X * 13 - t * speed * 13 + G * 3) * .35 + np.sin(G * 5 + X * 3 - t * 9) * .3); RR = R[:, None] * W; put(s.o, C[:, None] + A[:, None] * (np.cos(b)[None, :, None] * RR[..., None]) + B[:, None] * (np.sin(b)[None, :, None] * RR[..., None]))
class Shards:  # a thousand pieces in one mesh, thin and sharp, that turn as they fly
    def __init__(s, n, ms, at, box_, seed=2, power=3.4, up=3.6):
        r = np.random.default_rng(seed); s.n = n; a = np.sort(r.uniform(0, 6.283, (n, 3)), 1); k = r.uniform(.016, .062, (n, 3)) * np.where(np.arange(n)[:, None] % 6 == 0, 1.9, 1); s.f = np.stack([np.cos(a) * k, np.zeros((n, 3)), np.sin(a) * k], -1); s.f = np.concatenate([s.f + (0, -.006, 0), s.f + (0, .006, 0)], 1).astype(np.float32); F = [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]
        s.o = one('shards', [(0, 0, 0)] * (6 * n), [tuple(6 * i + j for j in f) for i in range(n) for f in F], ms[0]); [s.o.data.materials.append(m) for m in ms[1:]]; q = r.integers(0, len(ms), n); s.o.data.polygons.foreach_set('material_index', np.repeat(q, 5)); s.p = np.array(at) + r.uniform(-.5, .5, (n, 3)) * np.array(box_); d = s.p - (np.array(at) + (0, .12, -.35)); l = np.linalg.norm(d, axis=1)[:, None]; s.v = d / l * power * r.uniform(.25, 1.25, (n, 1)) + np.stack([r.normal(0, .7, n), r.normal(-1.1, .9, n), up * r.uniform(.2, 1.15, n)], -1); s.w = r.uniform(-11, 11, (n, 3)); s.a = r.uniform(0, 6, (n, 3))
    def set(s, u, g=9.8, floor=0.):
        if u < 0: put(s.o, np.full((s.n * 6, 3), -900.)); return
        P = s.p + s.v * u; P[:, 2] -= .5 * g * u * u; low = P[:, 2] < floor; tl = (s.v[:, 2] + np.sqrt(np.maximum(0, s.v[:, 2] ** 2 + 2 * g * (s.p[:, 2] - floor)))) / g; uu = np.where(low, tl, u); P = s.p + s.v * uu[:, None]; P[:, 2] = np.where(low, floor + .008, P[:, 2]); A = s.a + s.w * uu[:, None]; A[:, 0] = np.where(low, math.pi / 2, A[:, 0]); A[:, 1] = np.where(low, 0, A[:, 1]); c, q = np.cos(A), np.sin(A); x, y, z = s.f[..., 0], s.f[..., 1], s.f[..., 2]
        y, z = y * c[:, :1] - z * q[:, :1], y * q[:, :1] + z * c[:, :1]; x, z = x * c[:, 1:2] + z * q[:, 1:2], z * c[:, 1:2] - x * q[:, 1:2]; x, y = x * c[:, 2:] - y * q[:, 2:], x * q[:, 2:] + y * c[:, 2:]; put(s.o, np.stack([x, y, z], -1) + P[:, None])
def label_(k=1.):  # the sticker. Its middle is its origin, it looks to -Y
    e = empty('label'); I = mat('#2b2170', .5); hang(box((.55, .012, .33), (0, 0, 0), mat('#fffdf6', .55), .004), e); hang(words('COQUE', .125, (0, -.009, .068), I, depth=.002), e); hang(words('ANTI-GOUTTE', .0735, (0, -.009, -.045), I, depth=.002), e)
    x = -.2
    for i in range(22): w = .006 + .009 * rnd(i + 3); hang(box((w, .004, .05), (x, -.0075, -.125), I, 0), e); x += w + .0085
    e.scale = (k, k, k); return e
class Phone:  # a big phone in its case, the back looks to -Y. Origin: the middle of its lower edge. High 1.1, wide .62
    def __init__(s, col='#ff4a1c'):
        s.e = empty('phone'); C = mat(col, .38); hang(rounded_box('case', .315, .075, .555, 7, C, 26), s.e).location = (0, 0, .555); hang(rounded_box('glass', .28, .02, .515, 8, mat('#0e0f1a', .08), 18), s.e).location = (0, .068, .555); hang(rounded_box('bump', .125, .03, .125, 7, mat('#c93510', .35), 12), s.e).location = (-.145, -.07, .935)
        for x, z in ((-.19, .985), (-.19, .885), (-.095, .935)): r = tube(.042, .03, (x, -.105, z), mat('#14141f', .15), (math.pi / 2, 0, 0), .008); hang(r, s.e); hang(ball(.02, (x, -.112, z), mat('#3a4a9c', .05)), s.e)
        s.lab = label_(); hang(s.lab, s.e); s.lab.location = (0, -.083, .42); s.o = kids(s.e); s.lo = kids(s.lab)
    def show(s, on, lab=True): hide(s.o, not on); hide(s.lo, not (on and lab))
def glass_():  # you see through it, only its edge shines
    g = bpy.data.materials.new('glass'); g.use_nodes = True; N, L = g.node_tree.nodes, g.node_tree.links; a, b, x = N.new('ShaderNodeBsdfTransparent'), N.new('ShaderNodeBsdfGlossy'), N.new('ShaderNodeMixShader'); w = N.new('ShaderNodeLayerWeight'); w.inputs[0].default_value = .22; b.inputs['Roughness'].default_value = .03; L.new(w.outputs['Facing'], x.inputs[0]); L.new(a.outputs[0], x.inputs[1]); L.new(b.outputs[0], x.inputs[2]); L.new(x.outputs[0], N['Material Output'].inputs[0]); return g
class Fish:  # the assistant. Looks to -Y, writes everything down. mini: only a fish
    def __init__(s, col='#ff3d6e', fin='#ffb703', mini=False):
        s.mini = mini; s.e = empty('fish'); B = mat(col, .35); Fm = mat(fin, .4); P = mat('#ffe3d6', .5); hang(blob('fbody', [('b', (0, 0, 0), (.27, .33, .29)), ('b', (0, .3, .02), (.13, .2, .15))], B, .03 if mini else .022, 7), s.e); q = blob('fbelly', [('b', (0, -.12, -.1), (.2, .21, .17))], P, .03 if mini else .022, 5); hang(q, s.e); s.tail = empty('ftail', s.e, (0, .46, .03)); hang(blob('ft', [('s', (0, 0, 0), (0, .22, .2), .05, .075), ('s', (0, 0, 0), (0, .22, -.16), .05, .07)], Fm, .022, 4), s.tail); hang(blob('fd', [('s', (0, .16, .27), (0, -.06, .33), .05, .055), ('s', (0, .16, .27), (0, .1, .4), .05, .03)], Fm, .02, 4), s.e)
        s.eyes = [Eye(s.e, (.125 * d, -.245, .085), .088, col, turn=.25 * d, size=.62) for d in (-1, 1)]; s.fin = [empty('ffin', s.e, (.25 * d, -.04, -.04)) for d in (-1, 1)]; [hang(blob('ff', [('s', (0, 0, 0), (.17 * d, -.04, -.06), .045, .055)], Fm, .018, 4), f) for f, d in zip(s.fin, (-1, 1))]; s.lip = hose('flip', mat('#8c1238', .4), 12, s.e); s.gob = hang(ball(1, (0, -.315, -.095), mat('#6a0f2c', .5)), s.e)
        if not mini:
            G = mat('#17132b', .22); [hang(torus(.112, .013, (.128 * d, -.335, .085), G, (math.pi / 2, 0, .15 * d)), s.e) for d in (-1, 1)]; b = hose('fbr', G, 5, s.e); lay(b, [(-.022, -.352, .1), (0, -.36, .108), (.022, -.352, .1)], (.011,))
            s.book = empty('book', s.e); hang(box((.27, .02, .33), (0, .012, 0), mat('#2b2170', .5), .01), s.book); hang(box((.25, .02, .31), (0, -.004, 0), mat('#fffdf6', .7), .006), s.book); s.ln = [hang(box((.16 + .04 * rnd(i), .004, .012), (-.01, -.016, .1 - .042 * i), mat('#6a77b8', .8), 0), s.book) for i in range(6)]; s.no = hang(words('NO!', .125, (0, -.018, 0), mat('#e2261c', .5), depth=.003), s.book); s.pen = empty('pen', s.e); hang(tube(.014, .2, (0, 0, .1), mat('#ffb703', .4), bevel=.002), s.pen)
        s.o = kids(s.e)
    def pose(s, t, at, turn=0, look=(0, 0), lids=.75, mouth=0., write=1., k=1., no=False, swim=1., tilt=0., pupil=1., brow=0.):
        s.e.location = at; s.e.rotation_euler = (tilt, .06 * math.sin(t * 5) * swim, turn + .07 * math.sin(t * 7) * swim); s.e.scale = (k, k, k); s.tail.rotation_euler = (0, 0, .55 * math.sin(t * 11) * swim); [f.__setattr__('rotation_euler', (0, .45 * d * math.sin(t * 9 + d), 0)) for f, d in zip(s.fin, (-1, 1))]; [e.set(*look, lids * (1 - blink(t, 2.4, 7)), brow, 0, pupil) for e in s.eyes]
        s.lip.hide_render = mouth > .05 or s.gob.hide_render and mouth > .05; lay(s.lip, [(.07 * math.sin(a), -.335 + .02 * abs(math.sin(a)), -.095 - .0 * math.cos(a)) for a in [-1.3 + .26 * i for i in range(11)]], (.011,)); s.gob.scale = (.05 * mouth + .001, .02, .07 * mouth + .001); s.gob.location = (0, -.318 if mouth > .05 else -.1, -.1)
        if not s.mini:
            s.book.location = (.13, -.42, -.27); s.book.rotation_euler = (-.35, 0, -.15) if not no else (0, 0, 0); w = V(.05 * math.sin(t * 31), 0, .03 * math.sin(t * 13)) * write; s.pen.location = V(.1, -.46, -.25) + w; s.pen.rotation_euler = (.5, -.7, 0); n = 6 if write < .1 else int(1 + (t * 4) % 6)
            s.book.scale = (1.75,) * 3 if no else (1, 1, 1)
            if no: s.book.location = (0, -.46, -.33)
            for i, q in enumerate(s.ln): q.hide_render = s.vis_ is False or no or i >= n
            s.no.hide_render = s.vis_ is False or not no; [setattr(q, 'hide_render', s.vis_ is False or no) for q in kids(s.pen)]
    vis_ = True
    def show(s, on): s.vis_ = on; hide(s.o, not on)
class Globe:  # the Earth as a wet cloth. set(at, r, twist, dry, look, lids, mouth)
    def __init__(s, nu=128, nv=72):
        th = np.linspace(0, np.pi, nv); ph = np.linspace(0, 2 * np.pi, nu, endpoint=False); T, P = np.meshgrid(th, ph, indexing='ij'); s.u = np.stack([np.cos(T), np.sin(T) * np.cos(P), np.sin(T) * np.sin(P)], -1).reshape(-1, 3).astype(np.float32); F = [(i * nu + j, i * nu + (j + 1) % nu, (i + 1) * nu + (j + 1) % nu, (i + 1) * nu + j) for i in range(nv - 1) for j in range(nu)]
        m = bpy.data.materials.new('globe'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Roughness'].default_value = .4; a = N.new('ShaderNodeAttribute'); a.attribute_name = 'rest'; n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.5; n.inputs['Detail'].default_value = 5; L.new(a.outputs['Vector'], n.inputs['Vector']); c = N.new('ShaderNodeValToRGB'); c.color_ramp.interpolation = 'CONSTANT'; e = c.color_ramp.elements; e[0].color = (*hexc('#0f74d8'), 1); e[1].position = .5; e[1].color = (*hexc('#ecd48a'), 1); q = e.new(.515); q.color = (*hexc('#3fae45'), 1); q = e.new(.61); q.color = (*hexc('#2a8438'), 1); L.new(n.outputs[0], c.inputs[0]); L.new(c.outputs[0], b.inputs['Base Color']); s.sea = e[0]
        s.o = one('globe', [tuple(v) for v in s.u], F, m, True); A = s.o.data.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); A.data.foreach_set('vector', (s.u + (.3, 0, .2)).astype(np.float32).ravel()); s.f = empty('gface'); s.eyes = [Eye(s.f, (.27 * d, -.86, .12), .235, '#0f74d8', turn=.15 * d, size=.58) for d in (-1, 1)]; s.gob = hang(ball(1, (0, 0, 0), mat('#0a2c58', .6)), s.f); s.tg = hang(ball(1, (0, 0, 0), mat('#ff8fae', .4)), s.f); s.all = [s.o, *kids(s.f)]
    def show(s, on): hide(s.all, not on)
    def set(s, at, r, twist=0., dry=0., look=(0, 0), lids=1., mouth=0., pupil=1.):
        x, y, z = s.u.T; g = np.exp(-(x / .5) ** 2); p = min(.5, abs(twist) * .2); a = twist * x * 1.5; k = 1 - p * g + .1 * p * np.sin(x * 16 + np.arctan2(z, y) * 2 + twist * 5) * (abs(twist) > .05); Y, Z = (y * np.cos(a) - z * np.sin(a)) * k, (y * np.sin(a) + z * np.cos(a)) * k; put(s.o, np.array(at) + r * np.stack([x * (1 + .35 * p), Y, Z], -1)); s.sea.color = (*mix(hexc('#0f74d8'), hexc('#d9a766'), dry), 1)
        s.f.location = at; s.f.scale = (r, r, r); [setattr(e.o, 'location', (.27 * d * (1 + .35 * p), -.86 * (1 - .7 * p), .12)) for e, d in zip(s.eyes, (-1, 1))]; [e.set(*look, lids, 0, 0, pupil) for e in s.eyes]; q = -.93 * (1 - .75 * p); s.gob.location = (0, q + .1, -.38); s.gob.scale = (.15 * mouth + .001, .1, .2 * mouth + .001); s.tg.location = (.01, q - .0, -.5); s.tg.scale = (.08 * mouth + .001, .06, .1 * mouth + .001)
def flask(at, col, k=1., kind=0):
    G, W = mat('#dff4f6', .05), mat(col, .12, 0, .15); e = empty('flask', None, at); e.scale = (k, k, k)
    if kind == 0: hang(ball(.2, (0, 0, .2), W), e); hang(tube(.07, .26, (0, 0, .47), G, bevel=.01), e); hang(tube(.09, .03, (0, 0, .6), G, bevel=.01), e)
    elif kind == 1: hang(blob('fl', [('s', (0, 0, .08), (0, 0, .36), .2, .06)], W, .025, 5), e); hang(tube(.065, .22, (0, 0, .48), G, bevel=.01), e); hang(tube(.085, .03, (0, 0, .59), G, bevel=.01), e)
    else: hang(tube(.12, .42, (0, 0, .21), W, bevel=.04), e); hang(tube(.125, .08, (0, 0, .46), mat('#8a5a3c', .7), bevel=.02), e)
    return e
class Lab:  # a wall of tiles, shelves, pipes, a table with a stand that is three centimetres high
    TOP = 1.05; ST = .2; PX = -.55; PY = -.95
    def __init__(s):
        with Set() as s.room:
            W = mat('#17897f', .55); box((16, .3, 12), (0, 2.45, 4), W, 0); box((16, 12, .1), (0, -2, -.05), mat('#e9e4d6', .5), 0); ln = mat('#2fa597', .6)
            for i in range(-9, 10): box((.03, .02, 9), (i * .8, 2.295, 4), ln, 0)
            for i in range(12): box((16, .02, .03), (0, 2.295, .4 + i * .8), ln, 0)
            box((16, .1, .35), (0, 2.27, .17), mat('#f3efe2', .5), .02); S = mat('#f3efe2', .45)
            for z in (2.35, 3.75): box((6.4, .5, .09), (0, 2.05, z), S, .03)
            cols = ['#e2402f', '#ffb703', '#8a5cf0', '#58b947', '#ff5fa2', '#2f86f0', '#f7762a']
            for i in range(9): flask((-2.75 + .68 * i, 2.02, 2.4), cols[(i * 3) % 7], .95 + .25 * rnd(i), i % 3)
            for i in range(9): flask((-2.9 + .7 * i, 2.02, 3.8), cols[(i * 5 + 2) % 7], .95 + .3 * rnd(i + 5), (i + 1) % 3)
        with Set() as s.table:
            box((4.2, 1.25, .1), (-.55, s.PY, s.TOP - .05), mat('#f7f4ea', .25), .03); Y, K = mat('#ffc400', .4), mat('#1b1a24', .4); box((4.2, .05, .24), (-.55, s.PY - .62, s.TOP - .16), Y, .01)
            for i in range(14): b = box((.13, .056, .24), (-2.5 + .29 * i, s.PY - .622, s.TOP - .16), K, 0); v = np.empty(len(b.data.vertices) * 3, np.float32); b.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); v[:, 0] += v[:, 2] * .55; b.data.vertices.foreach_set('co', v.ravel())
            [box((.16, .16, 1.0), (x, y, .47), mat('#cfd5df', .3, .3), .03) for x in (-2.45, 1.35) for y in (s.PY - .4, s.PY + .4)]; box((.7, .5, s.ST), (s.PX, s.PY, s.TOP + s.ST / 2), mat('#c3ccd9', .25, .2), .015); q = words('3 cm', .115, (s.PX + .13, s.PY - .254, s.TOP + s.ST / 2 - .005), mat('#e2261c', .5), depth=.003); K2 = mat('#e2261c', .5); box((.014, .006, .17), (s.PX - .14, s.PY - .253, s.TOP + s.ST / 2), K2, 0); [box((.06, .006, .012), (s.PX - .14, s.PY - .253, s.TOP + s.ST / 2 + d * .085), K2, 0) for d in (-1, 1)]
        with Set() as s.tap:
            G = mat('#ffb21a', .16, .55); p = hose('tapp', G, 40); s.SP = V(s.PX, s.PY, 3.12); lay(p, [(-2.6, 1.6, 3.95), (-1.6, .6, 3.95), (-1.05, -.35, 3.95), (-.72, -.78, 3.93), (-.56, -.94, 3.75), (s.PX, s.PY, 3.5), (s.PX, s.PY, 3.15)], (.2, .2, .2, .2, .19)); tube(.25, .13, tuple(s.SP + V(0, 0, .05)), G, bevel=.04); tube(.24, .16, (-1.3, .1, 3.95), G, (0, math.pi / 2, .9), .04); tube(.06, .4, (-1.12, -.22, 4.25), G, bevel=.01); torus(.24, .055, (-1.12, -.22, 4.46), mat('#e2261c', .3)); [box((.42, .06, .05), (-1.12, -.22, 4.46), mat('#e2261c', .3), .01, (0, 0, a)) for a in (0, math.pi / 2)]
def clipboard():
    e = empty('clip'); hang(box((.46, .025, .6), (0, 0, 0), mat('#a8622e', .5), .02), e); hang(box((.4, .012, .5), (0, -.018, -.02), mat('#fffdf6', .7), .004), e); hang(box((.18, .05, .07), (0, -.02, .28), mat('#cfd5df', .2, .5), .012), e); [hang(box((.2, .005, .016), (.05, -.026, .16 - .075 * i), mat('#8b93b8', .8), 0), e) for i in range(5)]; [hang(box((.045, .005, .045), (-.12, -.026, .16 - .075 * i), mat('#2ca85a', .6), 0), e) for i in range(5)]; e['o'] = 1; return e
def drip(t, A, floor, seed=0, size=.034):  # water that hangs, lets go, falls. A: places. Returns places and sizes for Drops
    P, S = [], []
    for i, a in enumerate(A):
        p = .55 + .5 * rnd(i + seed); u = (t / p + rnd(i * 3 + seed)) % 1; z = size * (.7 + .6 * rnd(i + 9))
        if u < .5: g = u / .5; P.append(a + V(0, 0, -z * g)); S.append((z * g * .9, z * g * .9, z * g * 1.25))
        else: w = (u - .5) * p; q = a + V(0, 0, -z - 4.9 * w * w); hit = q.z < floor; P.append(V(q.x, q.y, max(floor, q.z))); S.append((0, 0, 0) if hit else (z * .75, z * .75, z * 1.35))
    return [tuple(p) for p in P], S
