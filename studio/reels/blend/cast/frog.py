# The customer. A very well-mannered frog with endless patience. make('bride'), make('kid'), make('stone'): his whole family, and what becomes of him.
from cast.toy import *
SKINS = {'gent': ('#4fae35', '#e3efb4', '#e9a51f', '#c23a2e', '#3c8a2b'), 'bride': ('#7cc24a', '#f1f3c8', '#fff8f2', '#ff8fb4', '#62a53a'), 'kid': ('#74c93f', '#f0f5c0', '#3f8fe8', '#ffd23a', '#58a832'), 'stone': ('#8f8b82', '#98948a', '#858177', '#8f8b82', '#827e75')}
_B = {}
_blob = blob
def blob(name, parts, m, voxel=.04, soft=10):  # the whole family has the same bones: each piece is melted once, the others get a copy
    k = repr((parts, voxel, soft))
    try: me = _B[k]; me.name
    except (KeyError, ReferenceError): o = _blob(name, parts, m, voxel, soft); _B[k] = o.data.copy(); _B[k].use_fake_user = True; return o
    me = me.copy(); me.materials.clear(); me.materials.append(m); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return o
class Frog(Biped):
    SEED = 11; SKULL = (0, -.02, .36); LEG = .26; ARM = 1.25; NECK = (0, -.04, 1.0); SHO = (.33, -.02, .8); HIP = .22; KEEP = .6; W = .86; ARMR, LEGR = (.135, .11, .1), (.15, .13)
    MOUTH = dict(Toy.MOUTH, z=-.1, w=.44, h=.26, curl=.12, line=.013, deep=.14, dark='#5a1a22', tongue='#ff8f86', lip='#2f5f1e')
    def __init__(s, kind='gent', px=None, seed=11):
        s.kind, s.SEED = kind, seed; G, PALE, JUMP, SCARF, LID = SKINS[kind]; st = kind == 'stone'; s.PX = px or 640; rough = .92 if st else .4
        if st: s.MOUTH = dict(s.MOUTH, dark='#6d6a62', tongue='#8d897f', lip='#77736a')
        s.base(JUMP, JUMP, G if kind != 'gent' else '#3a4668'); skin = s.paint(G); skin.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = rough; o = s.oval; s.patch(PALE, o(0, -.36, .66, .3), 1, 4)
        if not st: [s.patch('#ff9a8a', o(.56 * d, -.08, .085, .055), .6, 14) for d in (-1, 1)]; [s.patch(LID, o(x, z, r, r * .8), .8, 3) for x, z, r in ((-.12, .3, .04), (.07, .34, .055), (.2, .27, .03))]
        s.skin(hang(blob('skull', [('b', (0, 0, 0), (.8, .62, .44)), ('b', (0, -.1, -.12), (.76, .58, .34))] + [('b', (.36 * d, -.1, .36), (.27, .27, .27)) for d in (-1, 1)], skin, .03, 9), s.head))
        [hang(ball(.018, (.055 * d, -.605, .1), mat(LID if st else '#2f5f1e', .5)), s.head) for d in (-1, 1)]
        kw = dict(white='#a39f94', pupil='#6f6b62', iris='#87837a') if st else dict(iris='#e8a21a'); s.eyes = [Eye(s.head, (.36 * d, -.22, .4), .235, LID, turn=.1 * d, size=.58, **kw) for d in (-1, 1)]
        if st: [setattr(e.g, 'hide_render', True) or setattr(e.g2, 'hide_render', True) for e in s.eyes]
        s.brows = []; M = mat(JUMP, .9 if st else .8); hang(blob('torso', [('b', (0, 0, .4), (.54, .47, .47)), ('b', (0, -.01, .74), (.42, .36, .33)), ('s', (-.26, 0, .8), (.26, 0, .8), .19, .19)], M, .035, 11), s.body)
        c = blob('scarf', [('s', (.27 * math.sin(a), -.03 - .25 * math.cos(a), .98), (.27 * math.sin(a + .4), -.03 - .25 * math.cos(a + .4), .98), .1, .1) for a in [i * .4 for i in range(16)]], mat(SCARF, .85), .03, 5); hang(c, s.body)
        if kind == 'gent':  # a bow tie on the scarf, buttons
            hang(blob('bow', [('s', (.02 * d, -.41, .85), (.2 * d, -.39, .85), .035, .1) for d in (-1, 1)] + [('b', (0, -.43, .85), (.055, .05, .055))], mat('#14304a', .4), .016, 4), s.body)
        P = mat(G, rough)
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .08, 0), (.115, .13, .075))] + [('s', (.06 * j, .15, 0), (.125 * j, .3 - .03 * abs(j), -.01), .04, .036) for j in (-1, 0, 1)] + [('b', (.125 * j, .31 - .03 * abs(j), -.01), (.055, .05, .045)) for j in (-1, 0, 1)], P, .016, 5), s.paws[i]); hang(tube(.13, .09, (0, -.03, 0), M, (math.pi / 2, 0, 0), .035), s.paws[i]); hang(blob('foot', [('b', (0, -.1, .05), (.17, .26, .06)), ('b', (0, .02, .08), (.12, .13, .09))], P, .025, 6), s.feet[i])
        if kind == 'bride':  # lipstick, lashes, a veil, flowers
            V_ = mat('#ffffff', .9).copy(); V_.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value = .62
            vs, fs = [], []; n, m = 20, 10
            for j in range(m + 1):
                for i in range(n + 1): a = math.pi * (-.05 + 1.1 * i / n); r = .62 + .3 * (j / m) ** 1.3; vs.append((r * math.cos(a) * 1.15, .02 + r * math.sin(a) * .95, .62 - 1.5 * (j / m) ** 1.15 + .02 * math.sin(i * 1.9)))
            fs = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]; me = bpy.data.meshes.new('veil'); me.from_pydata(vs, [], fs); v = bpy.data.objects.new('veil', me); bpy.context.collection.objects.link(v); me.materials.append(V_); me.polygons.foreach_set('use_smooth', [True] * len(fs)); hang(v, s.head)
            for i in range(9): a = math.pi * (i / 8); hang(ball(.09 + .02 * (i % 2), (.6 * math.cos(a), .05, .36 + .42 * math.sin(a)), mat(('#ff8fb4', '#fff6ea', '#ffcf5a')[i % 3], .7)), s.head)
            for d in (-1, 1):
                for j in range(3): q = hose('lash', mat('#2a2a20', .5), 4, s.head); x = d * (.36 + .07 + .08 * j); lay(q, [(x, -.36, .58 - .03 * j), (x + d * (.05 + .02 * j), -.43, .66 - .035 * j)], (.014, .004))
        s.old = []
        if kind in ('gent', 'stone'):  # what time does to him: a moustache and brows like brushes
            B = mat('#f6f2ea' if not st else '#a19d92', .95)
            for d in (-1, 1): s.old.append(hang(blob('moustache', [('s', (.03 * d, -.63, -.02), (.3 * d, -.6, -.08), .085, .07), ('s', (.3 * d, -.6, -.08), (.52 * d, -.5, .0), .07, .025)], B, .022, 3), s.head)); s.old.append(hang(blob('brush', [('s', (.2 * d, -.36, .68), (.5 * d, -.3, .66), .06, .05), ('s', (.5 * d, -.3, .66), (.68 * d, -.22, .55), .05, .015)], B, .018, 3), s.head))
    TIP = (0, .34, -.02)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for q in [s.body, s.head] + s.paws + s.feet for x in q.children_recursive if x.type != 'EMPTY' and x.name.split('.')[0] not in (('glint', 'glint2') if s.kind == 'stone' else ())] + s.arms + s.legs
        return s._all
    def show(s, on, old=False): [setattr(o, 'hide_render', not on) for o in s.all()]; [setattr(o, 'hide_render', not (on and old)) for o in s.old]
class Beard:  # it grows. set(path, L): path is a list of points from the chin to wherever it ends, L from 0 to 1 how much of it is there
    def __init__(s, h='#f6f2ea', n=11): s.n = n; s.o = [hose('beard', mat(h, .95), 40) for _ in range(n)]
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.o]
    def set(s, t, H, path, L, wide=.5):  # H: the frame of the head
        P = [V(p) for p in path]; X = (H.to_3x3() @ V(1, 0, 0)).normalized(); c = H @ V(0, -.42, -.27); Q = [c] + P; D = [0.]
        for a, b in zip(Q, Q[1:]): D.append(D[-1] + (b - a).length)
        for i, o in enumerate(s.o):
            x = (i / (s.n - 1) * 2 - 1); l = max(.02, L * D[-1] * (1 - .2 * abs(x) - .12 * rnd(i))); pts = []
            for j in range(40):
                d = l * j / 39; k = max(q for q in range(len(Q) - 1) if D[q] <= d + 1e-6); u = (d - D[k]) / max(1e-6, D[k + 1] - D[k]); w = min(1, d / .5); p = _cr2(Q, k, cl(u)); side = X.lerp(V(1, 0, 0), w).normalized(); spread = wide * (1 - .25 * w) * (1 - .55 * (j / 39) ** 2.5); pts.append(p + side * (x * spread + .03 * math.sin(d * 7 + i * 2 + t * 2)) + V(0, .1 * (abs(x) ** 2) * (1 - w), .16 * x * x * (1 - w) + .02 * math.sin(d * 9 + i)))
            lay(o, pts, (.1, .115, .12, .115, .1, .07, .015))
def _cr2(P, i, w): a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]; return .5 * ((2 * b) + (c - a) * w + (2 * a - 5 * b + 4 * c - d) * w * w + (3 * b - a - 3 * c + d) * w ** 3)
def make(kind='gent', **k): return Frog(kind, **k)
Z = 1.42
FACES = {'any second now': dict(lids=.62, smile=.25, look=(0, 0)), 'I do': dict(lids=.75, mouth=.35, smile=.5, look=(.5, 0)), 'awake': dict(lids=1.15, pupil=.5, mouth=.6, wide=.7, look=(0, 0)), 'a sock': dict(lids=.45, smile=-.75, low=.2, look=(0, 0), pupil=.8), 'hopeful': dict(lids=1.05, smile=1, pupil=1.3, look=(0, .1))}
