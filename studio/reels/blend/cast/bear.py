# The neighbour: an enormous bear in a dressing gown, his sleeping mask pushed up, no sleep since Tuesday. Built 1.8 high like the others; `root` makes him as big as you like.
from cast.toy import *
FUR, MUZ, IN, LID, GOWN, TRIM, NOSE = '#7d4a2a', '#e0b27c', '#c9875c', '#653a20', '#2f55b8', '#f4e3c1', '#2a1a16'
class Bear(Biped):
    SEED = 21; SKULL = (0, -.04, .43); LEG = .26; ARM = 1.35; NECK = (0, -.05, 1.02); SHO = (.5, -.02, .86); HIP = .27; KNEE = .36; KEEP = .6; ARMR, LEGR = (.2, .18, .155), (.2, .18)
    MOUTH = dict(Toy.MOUTH, z=-.245, w=.27, h=.3, curl=.08, line=.013, deep=.17, dark='#4a1218', tongue='#e8706e', lip='#3a2016', teeth='#fffaf0', tooth=.035)
    def __init__(s):
        s.base(GOWN, GOWN, FUR); skin = s.paint(FUR); o = s.oval; s.patch(MUZ, np.minimum(o(0, -.2, .36, .27), o(0, -.36, .28, .18)), 1, 3)
        for d in (-1, 1): s.patch('#935a34', o(.27 * d, .13, .2, .2, -.1 * d), .6, 9); s.patch('#d9774f', o(.46 * d, -.13, .09, .06), .45, 14)
        s.skin(hang(blob('skull', [('b', (0, 0, .02), (.68, .58, .54)), ('b', (0, -.02, -.18), (.7, .56, .42)), ('b', (0, -.36, -.2), (.33, .33, .24)), ('b', (0, -.3, -.34), (.27, .25, .16))], skin, .028, 11), s.head))
        n = blob('nose', [('b', (0, 0, .01), (.135, .08, .08)), ('b', (0, 0, -.03), (.07, .07, .06))], mat(NOSE, .16), .016, 4); n.location = (0, -.655, -.085); s.nose = hang(n, s.head)
        s.eyes = [Eye(s.head, (.245 * d, -.44, .1), .14, LID, turn=.18 * d, size=.6) for d in (-1, 1)]; s.brows = [Brow(s, (.25 * d, .32), .24, .046, '#4a2815', .04) for d in (-1, 1)]
        for d in (-1, 1): e = empty('ear', s.head, (.5 * d, .02, .4)); hang(blob('ear', [('b', (0, 0, 0), (.2, .12, .2))], mat(FUR, .55), .024, 5), e); hang(blob('in', [('b', (.01 * d, -.075, .0), (.125, .07, .125))], mat(IN, .6), .018, 5), e)
        # a sleeping mask, pushed up on his forehead
        s.mask = empty('mask', s.head, (0, -.02, .02)); m = blob('mask', [('b', (.17 * d, -.435, .455), (.18, .07, .1), (-.75, 0, 0)) for d in (-1, 1)] + [('b', (0, -.45, .46), (.09, .06, .07), (-.75, 0, 0))], mat('#e2529a', .55), .018, 6); hang(m, s.mask); b = hose('band', mat('#a92e6c', .6), 26, s.mask); lay(b, [(.545 * math.cos(a), .5 * math.sin(a) - .03, .375 + .03 * math.sin(a)) for a in [math.pi * (-.1 + 1.2 * i / 25) for i in range(26)]], (.03,))
        for d in (-1, 1): k = hose('zz', mat('#ffe3f0', .5), 9, s.mask); lay(k, [(.17 * d + .075 * math.sin(a), -.507 - .012 * math.cos(a * 1.3), .468 - .035 * math.cos(a)) for a in [-1 + .25 * i for i in range(9)]], (.0095,))
        # dressing gown: a V of cream, a belt
        v = Toy(); v.W = 1.4; v.PX = 800; vm = v.paint(GOWN); X, Z = v.X, v.Z; d = np.abs(X) - (Z - .42) * .52; v.patch('#3f68cf', np.abs(((X * 6) % 1) - .5) - .07, 1, 2); v.patch(TRIM, np.maximum(d - .11, -(Z - .2)), 1, 2); v.patch(TRIM, np.maximum(np.abs(X + .05) - .055, Z - .46), 1, 2); v.patch(FUR, np.maximum(d, -(Z - .42)), 1, 2); v.patch(MUZ, np.maximum(v.oval(0, .95, .17, .3), d), .8, 5)
        t = blob('torso', [('b', (0, 0, .42), (.72, .62, .56)), ('b', (0, -.01, .8), (.56, .47, .38)), ('s', (-.4, 0, .88), (.4, 0, .88), .23, .23)], vm, .036, 12); v.skin(t); v.im.pixels.foreach_set(v.sk.ravel()); v.im.update(); hang(t, s.body)
        bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=.06, major_segments=80, minor_segments=14, location=(0, 0, .43)); r = bpy.context.object; r.data.materials.append(mat('#e8a51f', .6)); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; r.scale = (.735, .635, 1); hang(r, s.body); hang(blob('knot', [('b', (-.12, -.66, .42), (.08, .06, .07)), ('s', (-.12, -.67, .4), (-.2, -.72, .14), .045, .05), ('s', (-.11, -.67, .4), (-.03, -.73, .1), .045, .05)], mat('#e8a51f', .6), .017, 4), s.body)
        s.bow = empty('bow', s.body, (0, -.56, .9)); RD = mat('#e8231c', .35); a = [hang(blob('bow', [('s', (.03 * d, 0, 0), (.27 * d, .03, 0), .045, .13) for d in (-1, 1)], RD, .02, 5), s.bow), hang(blob('bk', [('b', (0, -.03, 0), (.08, .07, .08))], mat('#b8150f', .35), .014, 4), s.bow)]
        for i, (x, z) in enumerate(((-.2, .06), (-.27, -.05), (-.13, -.04), (.2, .05), (.28, -.05), (.13, -.05))): q = ball(1, (x, -.088 - .05 * (abs(x) - .1), z), mat('#fff3e0', .4)); q.scale = (.022, .014, .022); a.append(hang(q, s.bow))
        s.bowparts = a
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .12, 0), (.19, .21, .13)), ('b', (0, .23, 0), (.19, .13, .11))] + [('b', (.11 * j, .33, -.01), (.065, .075, .06)) for j in (-1.1, -.37, .37, 1.1)] + [('s', (-.12 * d, .1, 0), (-.24 * d, .2, -.02), .075, .06)], mat(FUR, .5), .022, 6), s.paws[i]); hang(tube(.205, .13, (0, -.04, 0), mat(TRIM, .75), (math.pi / 2, 0, 0), .05), s.paws[i])
            hang(blob('foot', [('b', (0, -.13, .09), (.2, .3, .11)), ('b', (0, .04, .11), (.18, .17, .12))], mat('#e2529a', .8), .03, 6), s.feet[i]); q = blob('pom', [('b', (0, -.27, .2), (.09, .08, .08))], mat('#fff3e0', .9), .02, 4); hang(q, s.feet[i])
    TIP = (0, .38, -.02)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)
    def roots(s): return [s.body, s.head, *s.paws, *s.feet, *s.arms, *s.legs]
    def pose(s, t, root=None, bow=0., **k):  # everything is worked out at his own size, then root (a matrix: place, turn, size) carries all of it. s.point(p): a place on him in the world
        super().pose(t, **k); s.R = root or Matrix(); s.bow.scale = (max(.001, bow),) * 3
        for o in s.arms + s.legs: o.matrix_world = Matrix()
        if root is not None:
            for o in s.roots(): o.matrix_world = root @ o.matrix_world
        s.H = s.R @ s.H; s.nose.scale = (1 + .05 * math.sin(t * 9) * (math.sin(t * 1.7) > .5),) * 3
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for q in [s.body, s.head] + s.paws + s.feet for x in q.children_recursive if x.type != 'EMPTY'] + s.arms + s.legs
        return s._all
    def show(s, on, bow=False): [setattr(o, 'hide_render', not on) for o in s.all()]; [setattr(o, 'hide_render', not (on and bow)) for o in s.bowparts]
def make(): return Bear()
Z = 1.62
FACES = {'quiet!': dict(lids=.95, frown=1.5, mouth=1, wide=1.1, smile=-.2, pupil=.55, look=(0, 0)), 'quiet?': dict(lids=.85, frown=-.5, brow=.7, mouth=.3, wide=.55, smile=.1, look=(.35, .2)), 'opera': dict(lids=0, brow=1.3, frown=-.5, mouth=1, wide=.8, smile=.4, bow=1), 'delighted': dict(lids=1.1, brow=1.2, low=.5, smile=1.2, look=(0, .3), pupil=1.2), 'proud': dict(lids=.35, low=.3, smile=.9, brow=.6, head=(.3, .2, 0), bow=1)}
