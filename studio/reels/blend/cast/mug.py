# The mug that was left in the basket. Glossy red, a price tag on its handle, enormous wet eyes, the voice of a film star. It only wants to be picked up.
# Everything lives in its own space, so `size` can be .3 (a cup on a shelf), 1.6 (as tall as the others) or 60 (it stands in for the moon).
from cast.toy import *
def lathe(name, P, m, seg=112, smooth=True):  # a round thing from its outline: (radius, height) from the bottom to the inside
    vs = [(r * math.sin(2 * math.pi * j / seg), -r * math.cos(2 * math.pi * j / seg), z) for r, z in P for j in range(seg)]; fs = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(len(P) - 1) for j in range(seg)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.data.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o
def thick(P, n):  # the outline with many more points, evenly spread
    L = [0]; [L.append(L[-1] + math.dist(a, b)) for a, b in zip(P, P[1:])]; o = []
    for i in range(n + 1):
        d = L[-1] * i / n; k = max(j for j in range(len(P) - 1) if L[j] <= d + 1e-9); u = (d - L[k]) / max(1e-9, L[k + 1] - L[k]); o.append((P[k][0] + (P[k + 1][0] - P[k][0]) * u, P[k][1] + (P[k + 1][1] - P[k][1]) * u))
    return o
def rounded(P, r=2):  # corners cut twice: soft pottery
    for _ in range(r): P = [P[0]] + [q for a, b in zip(P, P[1:]) for q in ((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))] + [P[-1]]
    return P
SHAPES = {'mug': (1., 1.), 'cup': (1.12, .74), 'tall': (.86, 1.28), 'shot': (.72, .66)}
def heart(name, r, m, deep=.35):  # a heart that looks to -Y
    P = []; n = 40
    for i in range(n): a = 2 * math.pi * i / n; P.append((r * math.sin(a) ** 3, r * (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) / 16))
    d = r * deep; vs = [(x * k, y, z * k) for k, y in ((.86, -d / 2), (1, 0), (.86, d / 2)) for x, z in P] + [(0, -d * .62, 0), (0, d * .62, 0)]; fs = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in (0, 1) for i in range(n)] + [(3 * n, (i + 1) % n, i) for i in range(n)] + [(3 * n + 1, 2 * n + i, 2 * n + (i + 1) % n) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.data.materials.append(m); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); return o
class Mug(Toy):
    W = .5; PX = 512; MOUTH = dict(Toy.MOUTH, z=-.155, w=.115, h=.13, curl=.045, line=.0085, deep=.09, dark='#4a0f16', tongue='#ff9a8e', lip='#5a0f14')
    def __init__(s, col='#cc1a0c', lid='#a51008', clay='#f3dfc2', limbs=True, shape='mug', seed=4, tag=True, fill='#fff6e6', px=None, brow='#7a0f0c'):
        s.SEED = seed; s.limbs = limbs; s.PX = px or s.PX; kx, kz = SHAPES[shape]; s.kx, s.kz = kx, kz; s.body = empty('mug'); s.head = empty('mughead', s.body); s.last = None
        skin = s.paint(col); s.skinmat = skin; b = skin.node_tree.nodes['Principled BSDF'].inputs; b['Roughness'].default_value = .16; b['Coat Weight'].default_value = .5; b['Coat Roughness'].default_value = .06
        for d in (-1, 1): s.patch('#ff9f8d', s.oval(.255 * d * kx, -.1, .062, .042), .62, 14)
        P = rounded([(0, -.48 * kz), (.33 * kx, -.48 * kz), (.4 * kx, -.42 * kz), (.42 * kx, -.1 * kz), (.43 * kx, .4 * kz), (.435 * kx, .47 * kz), (.395 * kx, .475 * kz), (.37 * kx, .4 * kz), (.36 * kx, .1 * kz)]); o = lathe('cup', thick(P, 120), skin); s.skin(hang(o, s.head)); s.rim = .47 * kz
        n = len(o.data.vertices); R = s.rest; an = np.arctan2(R[:, 0], R[:, 1]); e = R[:, 2] - (-.36 + .02 * np.sin(an * 5) + .012 * np.sin(an * 11 + 1)) * kz; at = o.data.attributes.new('glaze', 'FLOAT', 'POINT'); at.data.foreach_set('value', e.astype(np.float32))  # the glaze stops in a soft wave, under it bare clay
        N, L = skin.node_tree.nodes, skin.node_tree.links; q = N.new('ShaderNodeAttribute'); q.attribute_name = 'glaze'; r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = -.003; r.inputs['From Max'].default_value = .003; L.new(q.outputs['Fac'], r.inputs[0]); x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = (*hexc(clay), 1); bs = N['Principled BSDF']; L.new(r.outputs[0], x.inputs[0]); L.new(bs.inputs['Base Color'].links[0].from_socket, x.inputs[7]); L.new(x.outputs[2], bs.inputs['Base Color']); y = N.new('ShaderNodeMapRange'); y.inputs['To Min'].default_value = .75; y.inputs['To Max'].default_value = .16; y.inputs['From Min'].default_value = -.003; y.inputs['From Max'].default_value = .003; L.new(q.outputs['Fac'], y.inputs[0]); L.new(y.outputs[0], bs.inputs['Roughness'])
        s.fill = hang(tube(.372 * kx, .01, (0, 0, .34 * kz), mat(fill, .12), bevel=0), s.head)
        g = mat(col, .16); s.handle = hose('handle', g, 26, s.head); H = [(.4 * kx, .02, .27 * kz), (.56 * kx, .02, .33 * kz), (.71 * kx, .02, .2 * kz), (.72 * kx, .02, -.02 * kz), (.6 * kx, .02, -.2 * kz), (.4 * kx, .02, -.24 * kz)]; from_ = lambda u: _cr([V(p) for p in H], u); lay(s.handle, [from_(i / 25) for i in range(26)], (.062, .05, .048, .05, .062))
        s.eyes = [Eye(s.head, (.145 * d * kx, -.352 * kx, .1), .118, lid, turn=.28 * d, iris='#7a2c1a', size=.62) for d in (-1, 1)]; s.brows = [Brow(s, (.15 * d * kx, .285), .1, .017, brow, .1) for d in (-1, 1)]
        s.tears = [hang(blob('tear', [('b', (0, 0, 0), (.026, .018, .026)), ('s', (0, 0, .008), (0, 0, .045), .019, .004)], mat('#a9e2ff', .03, 0, .15), .007, 3), s.head) for _ in 'lr']
        s.tag = empty('tag', s.head, (.72 * kx, .0, -.02)); s.tag.rotation_euler = (0, 0, 0); s.tagparts = []
        if tag:
            st = hose('string', mat('#fff7ea', .7), 6, s.tag); lay(st, [(0, 0, .05), (.03, -.04, -.04), (0, -.05, -.13)], (.007,)); c = hang(box((.17, .014, .23), (0, -.055, -.25), mat('#fff7ea', .6), .02), s.tag); h = hang(heart('love', .05, mat('#de3321', .4), .2), s.tag); h.location = (0, -.066, -.265); r = hang(tube(.017, .017, (0, -.056, -.16), mat('#16184d', .4), (math.pi / 2, 0, 0), .004), s.tag); s.tagparts = [st, c, h, r]
        s.arms, s.legs, s.paws, s.feet = [], [], [], []
        if limbs:
            A = mat('#fff3e2', .45); B = mat('#16184d', .4)
            s.arms = [hose('arm', A, 18, s.body) for _ in 'lr']; s.legs = [hose('leg', A, 12, s.body) for _ in 'lr']; s.paws = [empty('paw', s.body) for _ in 'lr']; s.feet = [empty('foot', s.body) for _ in 'lr']
            for i, d in enumerate((-1, 1)):
                hang(blob('mitt', [('b', (0, .05, 0), (.052, .065, .04)), ('s', (-.03 * d, .03, 0), (-.075 * d, .065, .0), .022, .018)], A, .009, 5), s.paws[i]); hang(blob('boot', [('b', (0, -.045, .035), (.07, .1, .042)), ('b', (0, .0, .055), (.052, .052, .055))], B, .012, 5), s.feet[i])
        s.steam = []; s.cap = s.dome = None
    def nightcap(s, h='#7f6be0'):  # for the nights when it is allowed to stay
        s.cap = empty('cap', s.head, (-.02, 0, s.rim - .02)); M = mat(h, .8); W = mat('#fff7ea', .85); k = s.kx; c = lathe('cone', rounded([(.445 * k, .0), (.43 * k, .12), (.33 * k, .25), (.16 * k, .33), (.02, .34)], 2), M, 48); hang(c, s.cap); bpy.ops.mesh.primitive_torus_add(major_radius=.43 * k, minor_radius=.055, major_segments=60, minor_segments=14); r = bpy.context.object; r.data.materials.append(W); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; hang(r, s.cap); s.point = hose('point', M, 16, s.cap); s.pom = hang(ball(.075, (0, 0, 0), W), s.cap); return s
    def helmet(s):  # a glass bowl for the Moon
        from wow import shine
        g = bpy.data.materials.new('glass'); g.use_nodes = True; N, L = g.node_tree.nodes, g.node_tree.links; a, b, x = N.new('ShaderNodeBsdfTransparent'), N.new('ShaderNodeBsdfGlossy'), N.new('ShaderNodeMixShader'); w = N.new('ShaderNodeLayerWeight'); w.inputs[0].default_value = .22; b.inputs['Roughness'].default_value = .03; L.new(w.outputs['Facing'], x.inputs[0]); L.new(a.outputs[0], x.inputs[1]); L.new(b.outputs[0], x.inputs[2]); L.new(x.outputs[0], N['Material Output'].inputs[0]); s.glass = g
        s.dome = empty('dome', s.head); q = ball(.8, (.13, 0, .06), g); q.scale = (1, .86, .9); hang(q, s.dome); q.visible_shadow = False; t = hang(blob('tank', [('s', (-.1, .52, -.2), (-.1, .52, .2), .12, .12), ('s', (.16, .52, -.2), (.16, .52, .2), .12, .12)], mat('#ffffff', .3), .02, 4), s.dome); an = hose('ant', mat('#c9cfda', .3, .6), 6, s.dome); lay(an, [(-.1, .5, .3), (-.14, .56, .95)], (.014,)); hang(ball(.045, (-.14, .56, .98), mat('#ffcf3a', .3, 0, 1.5)), s.dome); return s
    def mouth(s, o, smile, wide):
        k = (round(o, 2), round(smile, 2), round(wide, 2))
        if k == s.last: return
        s.last = k; super().mouth(*k); m = s.MOUTH; me = s.headmesh.data; P = np.empty(len(s.rest) * 3, np.float32); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); g = np.clip((1.12 - np.abs(s.rest[:, 0]) / (m['w'] * k[2])) / .14, 0, 1)[:, None]; me.vertices.foreach_set('co', (s.rest + (P - s.rest) * g).astype(np.float32).ravel()); me.update()  # hard pottery: only the mouth moves
    def point_at(s, tip): return dict(at=tip)
    def pose(s, t, at=(0, 0, 0), turn=0, lean=0, roll=0, size=1.6, squash=1., drop=0, look=None, lids=.95, tilt=0, low=0, brow=0, frown=0, mouth=0, smile=.5, wide=1., pupil=1.2, hands=(None, None), feet=None, tear=0, flat=1., swing=0., awake=False, nod=0, root=None):  # hands and feet: in its own space (1 = the height of the mug). tear 0 to 1. flat: pressed on a window. root: a matrix instead of at/turn/lean/roll
        br = 1 + .008 * math.sin(t * 2.1 + s.SEED); sq = squash * br; k = 1 / math.sqrt(sq); M = root if root is not None else Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y'); M = M @ Matrix.Diagonal((size, size, size, 1)); place(s.body, M); base = .14 if s.limbs else 0
        z = (base + .48 * s.kz) * sq - drop; s.head.location = (0, 0, z); s.head.scale = (k, k * flat, sq); s.head.rotation_euler = (-nod, .0, 0); bpy.context.view_layer.update() if False else None
        H = M @ Matrix.Translation((0, 0, z)) @ Euler((-nod, 0, 0)).to_matrix().to_4x4() @ Matrix.Diagonal((k, k * flat, sq, 1)); s.H, s.M = H, M; ey = ep = 0
        if look is not None:
            if len(look) == 2: ey, ep = look
            else: d = (H.inverted() @ V(look)) - V(0, -.35, .1); ey, ep = math.atan2(d.x, max(.05, -d.y)), math.atan2(d.z, math.hypot(d.x, d.y))
        o = cl(lids * (1 - (0 if awake else blink(t, 3.1, s.SEED))), 0, 1.15); [e.set(ey, ep, o, tilt, low, pupil) for e in s.eyes]; [q.set(brow, frown) for q in s.brows]; s.mouth(cl(mouth), smile, wide)
        for i, (q, d) in enumerate(zip(s.tears, (-1, 1))):
            u = (tear * 1.0 + .37 * i) % 1 if tear else 0; q.hide_render = not tear; zz = .0 - .34 * u ** 1.4; r = .43 * s.kx; a = (.2 + .035 * math.sin(u * 5)) * d * s.kx; q.location = (a, -math.sqrt(max(0, r * r - a * a)) - .006, zz); w = min(1, u * 6, (1 - u) * 7) * 1.25; q.scale = (w, w, w)
        s.tag.rotation_euler = (.0, .32 * math.sin(t * 3.3 + s.SEED) * (.25 + swing) - roll * .8, .15 * math.sin(t * 2.1))
        if s.cap: c = math.sin(t * 1.4) * .03; P = [V(0, 0, .2), V(-.04, 0, .4), V(-.2, -.02, .52 + c), V(-.42, -.05, .42 + c), V(-.52, -.08, .2 + c)]; lay(s.point, [_cr(P, i / 15) for i in range(16)], (.3, .19, .125, .075, .03)); s.pom.location = P[-1]
        for i, d in enumerate((-1, 1)):
            if not s.limbs: break
            h = hands[i]; h = (dict(at=(.56 * d, -.12 + .01 * math.sin(t * 2 + i), .3 * sq), way=(.1 * d, -.2, -1)) if h is None else dict(at=h) if not isinstance(h, dict) else h); sh = V(.35 * d * s.kx, -.1, z - .13 * sq); p = V(h['at']); way = V(h.get('way', p - sh)); s.paws[i].matrix_local = aim(p, way, h.get('up', (0, -.4, 1))); lay(s.arms[i], limb(sh, p, h.get('long', .5), h.get('bend', (.6 * d, .2, -.8))), (.036, .033, .034))
            f = feet[i] if feet else (0, 0, 0); q = V(.16 * d, -f[0] - .02, f[1]); s.feet[i].matrix_local = Matrix.Translation(q) @ Matrix.Rotation(f[2], 4, 'X') @ Matrix.Rotation(.12 * d, 4, 'Z'); lay(s.legs[i], limb(V(.15 * d, 0, z - .42 * s.kz * sq), q + V(0, 0, .05), .16, (0, -1, 0), 8), (.042, .038))
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for x in s.body.children_recursive if x.type != 'EMPTY']
        return s._all
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.all()]
def _cr(P, u):
    x = cl(u) * (len(P) - 1); i = min(int(x), len(P) - 2); w = x - i; a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]; return .5 * ((2 * b) + (c - a) * w + (2 * a - 5 * b + 4 * c - d) * w * w + (3 * b - a - 3 * c + d) * w ** 3)
def make(): return Mug()
Z = 1.02
FACES = {'in love': dict(low=.35, brow=.5, tilt=.25, pupil=1.5, smile=.8, look=(0, .1)), 'left behind': dict(lids=.85, smile=-.8, tilt=.35, frown=-.6, brow=.4, tear=.35, pupil=1.4, look=(0, .15)), 'You forgot me': dict(mouth=.6, smile=-.1, tilt=.2, brow=.6, look=(.2, 0), lids=1.), 'found you': dict(lids=1.15, pupil=.6, smile=1., brow=.9, look=(0, 0)), 'happy': dict(lids=.3, low=.8, smile=1, mouth=.5, brow=.5)}
