# The tester: a cat in a white coat who checks if labels tell the truth. Round glasses, a bun with a pencil in it, no sense of humour. In the end she is still a cat.
from cast.toy import *
FUR, DEEP, PALE, COAT, SHADE, KNIT, FRAME = '#6552c4', '#4a3a9c', '#f3ecff', '#f7f8fb', '#cdd3e2', '#ffb703', '#17132b'
class Cat(Biped):
    SEED = 8; SKULL = (0, -.02, .47); LEG = .3; ARM = 1.32; NECK = (0, -.03, .98); SHO = (.3, -.02, .82); HIP = .19; KEEP = .6; ARMR, LEGR = (.15, .125, .115), (.135, .115)
    MOUTH = dict(Toy.MOUTH, z=-.275, w=.155, h=.2, curl=.05, line=.0125, dark='#4a1430', tongue='#f08aa0', lip='#2c2060')
    def __init__(s):
        s.base(COAT, COAT, FUR); skin = s.paint(FUR); o = s.oval
        s.patch(PALE, np.minimum(np.minimum(o(-.12, -.2, .2, .15), o(.12, -.2, .2, .15)), o(0, -.33, .2, .13)), 1, 3)
        for d in (-1, 1): s.patch('#ff8fae', o(.43 * d, -.17, .085, .055), .55, 14); [s.patch(DEEP, np.maximum(o(.62 * d, .02 - .13 * i, .16, .028, .25 * d), -9), 1, 2) for i in range(2)]
        for x, h in ((-.12, .13), (0, .17), (.12, .13)): s.patch(DEEP, o(x, .44, .03, h), 1, 2)
        s.skin(hang(blob('skull', [('b', (0, 0, .01), (.68, .56, .53)), ('b', (0, -.02, -.15), (.66, .54, .4)), ('b', (-.12, -.43, -.19), (.165, .15, .13)), ('b', (.12, -.43, -.19), (.165, .15, .13)), ('b', (0, -.36, -.3), (.18, .17, .12))], skin, .026, 11), s.head))
        n = blob('nose', [('s', (-.035, 0, .012), (.035, 0, .012), .032, .032), ('b', (0, .005, -.018), (.026, .036, .028))], mat('#ff6f91', .25), .011, 4); n.location = (0, -.585, -.105); s.nose = hang(n, s.head)
        s.eyes = [Eye(s.head, (.25 * d, -.425, .075), .158, DEEP, turn=.2 * d, iris='#9be22d', size=.52) for d in (-1, 1)]; s.brows = [Brow(s, (.26 * d, .335), .17, .028, '#2c2060', .08) for d in (-1, 1)]
        # glasses: two rings, a bridge, two arms that go back to the ears
        s.glasses = empty('glasses', s.head); G = mat(FRAME, .22)
        for d in (-1, 1):
            bpy.ops.mesh.primitive_torus_add(major_radius=.222, minor_radius=.024, major_segments=64, minor_segments=14, location=(.262 * d, -.555, .07), rotation=(math.pi / 2, 0, .2 * d)); r = bpy.context.object; r.data.materials.append(G); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; hang(r, s.glasses); a = hose('arm_', G, 8, s.glasses); lay(a, [(.475 * d, -.50, .09), (.6 * d, -.33, .11), (.64 * d, -.12, .1)], (.018,))
        b = hose('bridge', G, 8, s.glasses); lay(b, [(-.05, -.6, .1), (0, -.625, .125), (.05, -.6, .1)], (.021,))
        # ears, whiskers, a bun with a pencil
        s.ears = [empty('ear', s.head, (.42 * d, .02, .36)) for d in (-1, 1)]
        for e, d in zip(s.ears, (-1, 1)):
            hang(blob('ear', [('s', (0, .02, 0), (.05 * d, .02, .33), .2, .035), ('s', (-.09 * d, .02, 0), (.04 * d, .02, .25), .13, .04), ('s', (.09 * d, .02, -.02), (.05 * d, .02, .25), .13, .04)], mat(FUR, .45), .02, 5), e); q = blob('in', [('s', (0, -.1, .06), (.045 * d, -.02, .25), .1, .022)], mat('#ff9db4', .6), .014, 5); q.scale = (1, .9, 1); hang(q, e)
        s.wh = [[hose('whisker', mat('#ffffff', .5, 0, .2), 7, s.head) for _ in range(3)] for _ in 'lr']
        s.bun = empty('bun', s.head, (0, .1, .55)); hang(blob('bunball', [('b', (0, 0, .1), (.19, .18, .17)), ('b', (0, 0, 0), (.13, .13, .08))], mat(DEEP, .55), .02, 5), s.bun); pc = empty('pencil', s.bun, (0, -.02, .12)); pc.rotation_euler = (0, RAD(68), .25); s.pencil = pc
        for a, h, r, m in ((0, .62, .028, mat('#ffb703', .4)), (.345, .07, .03, mat('#d9dde6', .25, .5)), (.41, .06, .029, mat('#ff6f91', .5))): hang(tube(r, h, (0, 0, a), m, bevel=.004), pc)
        bpy.ops.mesh.primitive_cone_add(radius1=.028, radius2=.002, depth=.09, location=(0, 0, -.355), rotation=(math.pi, 0, 0)); k = bpy.context.object; k.data.materials.append(mat('#f6d9ae', .6)); hang(k, pc)
        # the coat, painted: a yellow jumper in the V, lapels, a row of buttons, a pocket with pens
        v = Toy(); v.W = 1.3; v.PX = 800; vm = v.paint(COAT); X, Z = v.X, v.Z; d = np.maximum((np.abs(X) - (Z - .52) * .5) * .88, -(Z - .52)); v.patch(SHADE, d - .085, 1, 2); v.patch('#ffffff', d - .072, 1, 2); v.patch(SHADE, d - .014, 1, 2); v.patch(KNIT, d, 1, 2); v.patch(SHADE, np.maximum(np.abs(X) - .007, Z - .52), 1, 2); v.patch(SHADE, np.maximum(np.abs(np.abs(X - .0) - .25) - .105, np.abs(Z - .3) - .01), 1, 2)
        t = blob('torso', [('b', (0, 0, .34), (.47, .41, .42)), ('b', (0, 0, .12), (.47, .4, .2)), ('b', (0, -.01, .74), (.38, .33, .34)), ('s', (-.24, 0, .82), (.24, 0, .82), .185, .185)], vm, .032, 12); v.skin(t); v.im.pixels.foreach_set(v.sk.ravel()); v.im.update(); hang(t, s.body)
        for z in (.4, .26, .12): y = -.41 * math.sqrt(max(.05, 1 - ((z - .3) / .5) ** 2)); hang(ball(.028, (.055, y - .012, z), mat(DEEP, .35)), s.body)
        col = blob('collar', [('s', (.19 * math.sin(a), -.02 - .18 * math.cos(a), .99), (.19 * math.sin(a + .4), -.02 - .18 * math.cos(a + .4), .99), .078, .078) for a in [i * .4 for i in range(16)]], mat(KNIT, .65), .025, 5); hang(col, s.body)
        bd = empty('badge', s.body, (.21, -.375, .62)); bd.rotation_euler = (-.12, 0, .35); hang(box((.19, .02, .125), (0, 0, 0), mat('#2b2170', .4), .012), bd); words('TEST', .062, (0, -.013, 0), mat('#ffffff', .5, 0, .3), parent=bd, depth=.002)
        for i, (x, c) in enumerate(((-.27, '#e2402f'), (-.215, '#1f6fd6'))): hang(tube(.02, .15, (x, -.355, .66), mat(c, .35), (-.15, 0, 0), .008), s.body)
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .1, 0), (.12, .15, .1)), ('b', (0, .19, 0), (.135, .115, .1))] + [('b', (.075 * j, .27, .0), (.05, .055, .055)) for j in (-1, 0, 1)], mat(FUR, .45), .017, 5), s.paws[i]); pad_ = blob('pads', [('b', (0, .17, -.075), (.055, .05, .035))] + [('b', (.066 * j, .262, -.045), (.024, .026, .022)) for j in (-1, 0, 1)], mat('#ff9db4', .5), .009, 3); hang(pad_, s.paws[i]); hang(tube(.142, .1, (0, -.03, 0), mat(COAT, .55), (math.pi / 2, 0, 0), .04), s.paws[i])
            hang(blob('foot', [('b', (0, -.08, .07), (.14, .21, .085)), ('b', (0, .02, .09), (.12, .13, .1))] + [('b', (.065 * j, -.25, .06), (.05, .06, .05)) for j in (-1, 0, 1)], mat(FUR, .45), .022, 5), s.feet[i])
        s.tail = hose('tail', mat(FUR, .5), 26); s.tailtip = hose('tip', mat(PALE, .5), 18)
    TIP = (0, .315, 0)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)  # a paw whose end is exactly there
    def pose(s, t, wag=1., curl=.6, ears=0., droop=0., bun=0., glasses=0., tail=None, **k):  # ears: 1 folded back, -1 pricked. droop: wet whiskers and ears. curl: how high the tail stands. glasses: slides down the nose. bun: tilts it
        super().pose(t, **k)
        for i, (e, d) in enumerate(zip(s.ears, (-1, 1))): tw = max(0, math.sin(t * 1.5 + 2.4 * i)) ** 40 * .35; e.rotation_euler = (.12 - .5 * ears, (.16 + .5 * ears + .75 * droop + tw) * d, .25 * d * ears)
        s.glasses.location = (0, -.03 * glasses, -.13 * glasses); s.bun.rotation_euler = (-.12 + .3 * bun * .3, .1 + bun, 0)
        for i, d in enumerate((-1, 1)):
            for j, o in enumerate(s.wh[i]): a = (.2 - .2 * j) - .8 * droop + .05 * math.sin(t * 2.1 + j); p = V(.2 * d, -.53, -.16 - .035 * j); L = .52 - .04 * abs(j - 1); lay(o, [p, p + V(d * L * .55 * math.cos(a), .04, L * .55 * math.sin(a) + .02), p + V(d * L * math.cos(a), .16, L * math.sin(a) - .06 - .1 * droop)], (.0085, .007, .003))
        w = .3 * wag; f = lambda u: V(w * math.sin(t * 2.4 - u * 2.6) * u * 1.4, .36 + .62 * math.sin(min(1, u * 1.5) * 1.5) - .1 * u, .12 + .1 * u + curl * 1.5 * u ** 2.2); P = [s.B @ f(i / 13) for i in range(14)] if tail is None else [V(q) for q in tail]
        Q = _along(P, 0, .8, 26); lay(s.tail, Q, (.095, .1, .1, .092)); Q = _along(P, .77, 1, 18); lay(s.tailtip, Q, [.1 * math.sqrt(max(.002, 1 - max(0, (i / 17 - .55) / .45) ** 2)) for i in range(18)])
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for q in [s.body, s.head] + s.paws + s.feet for x in q.children_recursive if x.type != 'EMPTY'] + s.arms + s.legs + [s.tail, s.tailtip]
        return s._all
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.all()]
def _along(P, a, b, n): o = []; [o.append(P[min(int(x), len(P) - 2)].lerp(P[min(int(x), len(P) - 2) + 1], x - min(int(x), len(P) - 2))) for x in [(a + (b - a) * i / (n - 1)) * (len(P) - 1) for i in range(n)]]; return o
def make(): return Cat()
Z = 1.62
FACES = {'testing': dict(lids=.62, smile=-.1, look=(0, 0)), 'reading': dict(lids=.55, frown=.35, smile=-.2, glasses=.8, look=(-.1, -.35)), 'talking': dict(lids=.65, mouth=.7, look=(0, 0)), 'soaked': dict(lids=.5, smile=-.55, droop=1, bun=.5, look=(0, 0)), 'cat': dict(lids=1.1, pupil=1.55, smile=.15, brow=.5, ears=-.3, look=(-.35, -.2))}
