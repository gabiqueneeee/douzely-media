# The little shop. Cream walls, a red and white awning for a fringe, windows for eyes, a sign that says OPEN whatever happens. It says yes to everybody. It never stops smiling.
# Everything lives in its own space (1 = its height), so `size` can be .5 (on a counter) or 30 (a town). Boxes stand on its flat roof: roof(k) gives the place, also when it is squashed.
from cast.toy import *
WALL, RED, WHITE, NAVY, LID, SKY = '#ffb648', '#e8301e', '#fff6ea', '#14304a', '#e8862a', '#1f8fe0'
W2, D2, Z0, Z1 = .52, .36, .1, 1.0  # half its width, half its depth, where the walls start and end
def rounded_box(name, a, b, c, k, m, n=64, taper=0.):  # a box as soft as a pillow, with many points so that the mouth can open
    vs, fs, ix = [], [], {}
    def pt(p):
        q = tuple(round(x, 5) for x in p)
        if q not in ix: ix[q] = len(vs); r = (abs(p[0]) ** k + abs(p[1]) ** k + abs(p[2]) ** k) ** (1 / k); x, y, z = (v / r for v in p); g = 1 - taper * z; vs.append((x * a * g, y * b * g, z * c))
        return ix[q]
    for ax in range(3):
        for sd in (-1, 1):
            for i in range(n):
                for j in range(n):
                    def P(u, v): u, v = math.tan((2 * u / n - 1) * math.pi / 4), math.tan((2 * v / n - 1) * math.pi / 4); return [(sd, u, v), (v, sd, u), (u, v, sd)][ax]
                    f = [pt(P(i, j)), pt(P(i + 1, j)), pt(P(i + 1, j + 1)), pt(P(i, j + 1))]; fs.append(f if sd > 0 else f[::-1])
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return _fin_(o, m)
def _fin_(o, m): o.data.materials.append(m); o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); return o
class Shop(Toy):
    W = .56; PX = 720; SEED = 3
    MOUTH = dict(Toy.MOUTH, z=-.215, w=.2, h=.17, curl=.075, line=.0095, deep=.1, dark='#5a1418', tongue='#ff8f86', lip='#7a2c18', teeth='#fffdf6', tooth=.034)
    def __init__(s, limbs=True, sign='SHOP', seed=3, wall=WALL, red=RED, lid=LID, tag=True, plain=False):
        s.SEED = seed; s.limbs = limbs; s.last = None; s.body = empty('shop'); s.head = empty('house', s.body); skin = s.paint(wall); skin.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .5; hc = (Z0 + Z1) / 2; hh = (Z1 - Z0) / 2; s.hc = hc
        for d in (-1, 1): s.patch('#ff7d63', s.oval(.37 * d, -.17, .062, .042), .6, 12)
        s.skin(hang(rounded_box('walls', W2, D2, hh, 9, skin, 64, .03), s.head)); H = lambda o: hang(o, s.head); z = lambda q: q - hc
        N, R, C = mat(NAVY, .4), mat(red, .38), mat(WHITE, .45)
        H(rounded_box('foot', W2 + .04, D2 + .04, .055, 7, N, 14)).location = (0, 0, z(Z0 + .035)); H(rounded_box('rim', W2 + .045, D2 + .045, .05, 7, R, 14)).location = (0, 0, z(Z1 + .0)); H(rounded_box('roof', W2 - .03, D2 - .03, .03, 7, N, 14)).location = (0, 0, z(Z1 + .035)); s.top = Z1 + .06
        # the sign, over the awning
        if sign: H(rounded_box('sign', .3, .035, .062, 6, N, 14)).location = (0, -D2 - .02, z(.885)); w = words(sign, .1, (0, -D2 - .058, z(.883)), mat('#ffffff', .4, 0, .5), depth=.004); H(w)
        # the awning: a fringe that moves with its mood
        s.awn = empty('awning', s.head, (0, -D2 + .015, z(.835))); n = 9; w = 2 * (W2 + .015) / n; mt = [mat(red, .5), mat(WHITE, .55)]
        for i in range(n):
            vs, fs = [], []; x0 = -W2 - .015 + i * w; U, K = 8, 10
            for a in range(U + 1):
                u = a / U; sc = .055 * math.sqrt(max(0, 1 - (2 * u - 1) ** 2))
                for b in range(K + 1): v = b / K; an = v * 1.15; L = .185; y = -L * math.sin(an) * 1.0; zz = -L * (1 - math.cos(an)) * .55 - .012 * v; e = max(0, v - .75) / .25; vs.append((x0 + u * w, y - .012 * e, zz - e * (.03 + sc)))
            for a in range(U):
                for b in range(K): q = a * (K + 1) + b; fs.append((q, q + K + 1, q + K + 2, q + 1))
            me = bpy.data.meshes.new('stripe'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('stripe', me); bpy.context.collection.objects.link(o); _fin_(o, mt[i % 2]); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .014; q.offset = 0; hang(o, s.awn)
        # windows that look back
        s.eyes = []
        for d in (-1, 1):
            e = Eye(s.head, (.2 * d, -D2 + .055, z(.575)), .128, lid, iris=SKY, size=.6, turn=.06 * d); s.eyes.append(e); bpy.ops.mesh.primitive_torus_add(major_radius=.142, minor_radius=.019, major_segments=56, minor_segments=14, location=(.2 * d, -D2 - .004, z(.575)), rotation=(math.pi / 2, 0, 0)); r = bpy.context.object; _fin_(r, C); H(r)
        # OPEN, on a string from the awning
        s.tag = empty('open', s.head, (W2 - .035, -D2 - .1, z(.755))); s.tagparts = []
        if tag:
            st = hose('string', N, 5, s.tag); lay(st, [(-.06, 0, -.13), (0, 0, .0), (.06, 0, -.13)], (.006,)); b = hang(rounded_box('open', .088, .014, .05, 6, C, 10), s.tag); b.location = (0, 0, -.17); t = words('OPEN', .062, (0, -.018, -.171), mat('#0a8a4a', .5), depth=.002); hang(t, s.tag); s.tagparts = [st, b, t]
        # a small door in its side (+x), for whoever lives in there
        s.hatch = empty('hatch', s.head, (W2 - .02, .12, z(.3))); 
        if not plain: hang(rounded_box('door', .02, .1, .155, 6, N, 12), s.hatch).location = (.02, -.1, 0); hang(ball(.014, (.045, -.17, 0), mat('#ffd76a', .25, .6)), s.hatch); k = H(rounded_box('hall', .012, .1, .155, 6, mat('#2a1520', .9), 12)); k.location = (W2 - .008, .02, z(.3))
        s.arms, s.legs, s.paws, s.feet = [], [], [], []
        if limbs:
            A = mat(lid, .5); s.arms = [hose('arm', A, 20, s.body) for _ in 'lr']; s.legs = [hose('leg', A, 10, s.body) for _ in 'lr']; s.paws = [empty('paw', s.body) for _ in 'lr']; s.feet = [empty('foot', s.body) for _ in 'lr']
            for i, d in enumerate((-1, 1)): hang(blob('mitt', [('b', (0, .05, 0), (.056, .07, .044)), ('s', (-.03 * d, .03, 0), (-.08 * d, .068, 0), .024, .02)], C, .0095, 5), s.paws[i]); hang(blob('shoe', [('b', (0, -.05, .035), (.078, .115, .045)), ('b', (0, 0, .055), (.058, .058, .06))], R, .012, 5), s.feet[i])
    def mouth(s, o, smile, wide):
        k = (round(o, 2), round(smile, 2), round(wide, 2))
        if k == s.last: return
        s.last = k; super().mouth(*k); m = s.MOUTH; me = s.headmesh.data; P = np.empty(len(s.rest) * 3, np.float32); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); g = np.clip((1.12 - np.abs(s.rest[:, 0]) / (m['w'] * k[2])) / .14, 0, 1)[:, None]; me.vertices.foreach_set('co', (s.rest + (P - s.rest) * g).astype(np.float32).ravel()); me.update()  # it is a house: only the mouth moves
    def pose(s, t, at=(0, 0, 0), turn=0, lean=0, roll=0, size=1.6, squash=1., wideness=None, drop=0, look=None, lids=.95, tilt=0, low=0, awn=0, mouth=0, smile=.8, wide=1., pupil=1.1, hands=(None, None), feet=None, swing=0., awake=False, nod=0, root=None, hatch=0, legs=1.):  # hands and feet in its own space. squash .3: a pancake. awn: over 0 the fringe goes up (surprise), under 0 down (worry). hatch 0 to 1: the side door. legs 0: it lies on its belly
        br = 1 + .006 * math.sin(t * 2.2 + s.SEED); sq = squash * br; k = wideness or 1 / sq ** .42; M = root if root is not None else Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y'); M = M @ Matrix.Diagonal((size, size, size, 1)); place(s.body, M); base = .06 * legs if s.limbs else -.06
        z = base + s.hc * sq - drop; s.head.location = (0, 0, z); s.head.scale = (k, k, sq); s.head.rotation_euler = (-nod, 0, 0); H = M @ Matrix.Translation((0, 0, z)) @ Euler((-nod, 0, 0)).to_matrix().to_4x4() @ Matrix.Diagonal((k, k, sq, 1)); s.H, s.M = H, M; ey = ep = 0
        if look is not None:
            if len(look) == 2: ey, ep = look
            else: d = (H.inverted() @ V(look)) - V(0, -D2, .575 - s.hc); ey, ep = math.atan2(d.x, max(.05, -d.y)), math.atan2(d.z, math.hypot(d.x, d.y))
        o = cl(lids * (1 - (0 if awake else blink(t, 2.9, s.SEED))), 0, 1.15); [e.set(ey, ep, o, tilt, low, pupil) for e in s.eyes]; s.mouth(cl(mouth), smile, wide)
        s.awn.rotation_euler = (-.55 * awn + .015 * math.sin(t * 2.7), 0, 0); s.tag.rotation_euler = (0, .3 * math.sin(t * 3.4 + s.SEED) * (.3 + swing) - roll * .8, .1 * math.sin(t * 2.3)); s.hatch.rotation_euler = (0, 0, -2.0 * hatch)
        for i, d in enumerate((-1, 1)):
            if not s.limbs: break
            sh = V((W2 - .02) * d * k, -.05, z - .1 * sq); h = hands[i]; h = dict(at=((W2 * k + .13) * d, -.1 + .01 * math.sin(t * 2 + i), max(.12, z - .3 * sq)), way=(.12 * d, -.2, -1)) if h is None else dict(at=h) if not isinstance(h, dict) else h; p = V(h['at']); s.paws[i].matrix_local = aim(p, V(h.get('way', p - sh)), h.get('up', (0, -.4, 1))); lay(s.arms[i], limb(sh, p, h.get('long', .52), h.get('bend', (.7 * d, .2, -.8))), (.042, .038, .038))
            f = feet[i] if feet else (0, 0, 0); q = V(.21 * d * k ** .5, -f[0] - .02, f[1]); s.feet[i].matrix_local = Matrix.Translation(q) @ Matrix.Rotation(f[2], 4, 'X') @ Matrix.Rotation(.12 * d, 4, 'Z'); lay(s.legs[i], limb(V(.2 * d * k ** .5, 0, z - .4 * sq), q + V(0, 0, .05), .16, (0, -1, 0), 8), (.046, .042))
    def roof(s): return s.H @ V(0, 0, s.top - s.hc)  # where the next box stands, in the scene
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for x in s.body.children_recursive if x.type != 'EMPTY']
        return s._all
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.all()]
def make(): return Shop()
Z = 1.05
FACES = {'welcome': dict(smile=1, mouth=.55, low=.35, look=(0, 0)), 'one more': dict(lids=1.1, pupil=.6, smile=.9, look=(0, .3), awn=.5), 'heavy': dict(squash=.62, lids=1., smile=.8, tilt=.35, look=(0, .2), awn=-.4, pupil=.8), 'scream': dict(mouth=1., smile=0, wide=1.15, lids=1.15, pupil=.45, awn=1.1, look=(0, 0)), 'pancake': dict(squash=.3, smile=1., lids=1., look=(.2, .1), legs=.4)}
