# The polite raccoon who reads other people's databases. Orange waistcoat, bow tie, a small bowler hat that he lifts. He always says thank you.
from cast.toy import *
FUR, DARK, PALE, VEST, NAVY, SHIRT = '#7f8794', '#23232b', '#f6f1e8', '#e8560c', '#1f2a4a', '#f7f3ea'
class Raccoon(Biped):
    SEED = 5; SKULL = (0, -.02, .47); LEG = .3; ARM = 1.35; NECK = (0, -.04, .98); SHO = (.31, -.02, .82); HIP = .22; KEEP = .6
    ARMR, LEGR = (.145, .12, .105), (.165, .14)
    MOUTH = dict(Toy.MOUTH, z=-.285, w=.2, h=.2, curl=.08, line=.0125, dark='#3a1418', tongue='#ea7a78', lip='#2a2026', teeth='#fffaf0', tooth=.035)
    def __init__(s):
        s.base(VEST, SHIRT, NAVY); skin = s.paint(FUR); o = s.oval
        for d in (-1, 1): s.patch(PALE, np.minimum(o(.33 * d, .13, .34, .2, -.22 * d), o(.5 * d, -.12, .3, .2, -.5 * d)), 1, 2.5)  # pale brows and cheeks
        s.patch(DARK, np.minimum(np.maximum(o(0, .3, .085, .34), .1 - s.Z), o(0, .12, .07, .22)), 1, 2.5)  # the stripe on the forehead
        for d in (-1, 1): s.patch(DARK, np.minimum(o(.29 * d, .02, .235, .185, -.3 * d), o(.47 * d, -.09, .23, .13, -.55 * d)), 1, 2)  # the mask
        s.patch(PALE, np.minimum(o(0, -.24, .33, .2), o(0, -.1, .13, .16)), 1, 2.5)
        for d in (-1, 1): s.patch('#f0a58c', o(.3 * d, -.27, .07, .045), .4, 14)
        s.skin(hang(blob('skull', [('b', (0, 0, 0), (.72, .58, .53)), ('b', (0, -.36, -.19), (.33, .33, .23)), ('b', (0, 0, -.1), (.68, .54, .46))] + [('s', (.5 * d, .02, -.14), (.86 * d, .05, -.27), .24, .08) for d in (-1, 1)] + [('s', (.45 * d, .02, -.2), (.7 * d, .03, -.42), .2, .075) for d in (-1, 1)], skin, .026, 12), s.head))
        nose = blob('nose', [('b', (0, 0, 0), (.105, .075, .07)), ('b', (0, 0, .02), (.12, .065, .05))], mat('#17151a', .14), .016, 4); nose.location = (0, -.675, -.1); hang(nose, s.head)
        s.eyes = [Eye(s.head, (.275 * d, -.47, .065), .15, DARK, turn=.2 * d, iris='#7a4a1e', size=.55) for d in (-1, 1)]; s.brows = [Brow(s, (.29 * d, .27), .18, .03, '#4a4650', .1) for d in (-1, 1)]
        s.ears = [empty('ear', s.head, (.47 * d, .04, .36)) for d in (-1, 1)]
        for e, d in zip(s.ears, (-1, 1)):
            e.rotation_euler = (RAD(4), RAD(30) * d, 0); a = blob('ear', [('b', (0, .02, .08), (.2, .09, .2)), ('b', (0, .02, .2), (.15, .08, .13))], mat('#5b616c', .5), .022, 7); hang(a, e); b = blob('in', [('b', (0, -.055, .1), (.13, .045, .13)), ('b', (0, -.05, .17), (.1, .04, .09))], mat('#f0c9bd', .6), .018, 6); hang(b, e)
        # a bowler hat, too small for him
        s.hat = empty('hat', s.head, (0, -.03, .5)); s.hat.rotation_euler = (RAD(-6), RAD(5), 0); M = mat(NAVY, .6); d = ball(1, (0, 0, .03), M); d.scale = (.24, .23, .25); hang(d, s.hat); b = tube(.245, .07, (0, 0, .045), mat(VEST, .5), bevel=.015); hang(b, s.hat)
        bpy.ops.mesh.primitive_torus_add(major_radius=.27, minor_radius=.06, major_segments=64, minor_segments=18); r = bpy.context.object; r.data.materials.append(M); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; r.scale = (1.12, 1.05, .55); hang(r, s.hat); hang(tube(.27, .04, (0, 0, 0), M, bevel=.01), s.hat)
        # body: a waistcoat with a shirt and buttons painted on it
        v = Toy(); v.W = 1.3; v.PX = 800; vm = v.paint(VEST); X, Z = v.X, v.Z; k = .85; d = np.maximum((np.abs(X) - (Z - .5) * .62) * k, -(Z - .5)); v.patch('#a83a04', d - .018, 1, 2); v.patch(SHIRT, d, 1, 2); v.patch('#b34106', np.maximum(np.abs(X) - .006, Z - .5), 1, 2); v.patch('#a83a04', np.maximum(np.abs(np.abs(X) - .27) - .1, np.abs(Z - .36 - .1 * (np.abs(X) - .27)) - .009), 1, 2)
        t = blob('torso', [('b', (0, 0, .4), (.52, .45, .48)), ('b', (0, -.01, .76), (.4, .35, .34)), ('s', (-.25, 0, .84), (.25, 0, .84), .19, .19)], vm, .032, 12); v.skin(t); v.im.pixels.foreach_set(v.sk.ravel()); v.im.update(); hang(t, s.body)
        for z in (.42, .29, .16): y = -.45 * math.sqrt(max(.05, 1 - ((z - .4) / .48) ** 2)); hang(ball(.03, (0, y - .004, z), mat('#ffd76a', .25, .5)), s.body)
        col = blob('collar', [('s', (.2 * math.sin(a), -.03 - .2 * math.cos(a), 1.0), (.2 * math.sin(a + .4), -.03 - .2 * math.cos(a + .4), 1.0), .075, .075) for a in [i * .4 for i in range(16)]], mat(SHIRT, .55), .025, 5); hang(col, s.body)
        s.bow = empty('bow', s.body, (0, -.36, .93)); bw = blob('bow', [('s', (.02 * d, 0, 0), (.17 * d, .02, 0), .03, .085) for d in (-1, 1)] + [('b', (0, -.015, 0), (.05, .045, .05))], mat(NAVY, .4), .014, 4); hang(bw, s.bow)
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .1, 0), (.11, .14, .085)), ('b', (0, .17, -.005), (.12, .08, .075))] + [('s', (.075 * j, .2, 0), (.115 * j, .345, -.045), .042, .03) for j in (-1, -.33, .33, 1)] + [('s', (-.09 * d, .1, 0), (-.18 * d, .2, -.03), .042, .032)], mat('#2f2f38', .4), .014, 5), s.paws[i]); hang(tube(.13, .11, (0, -.02, 0), mat(SHIRT, .55), (math.pi / 2, 0, 0), .035), s.paws[i]); hang(ball(.028, (.1 * d, -.02, .08), mat('#ffd76a', .25, .5)), s.paws[i])
            hang(blob('foot', [('b', (0, -.09, .07), (.15, .23, .08)), ('b', (0, .02, .09), (.13, .14, .1))], mat('#2f2f38', .4), .025, 6), s.feet[i])
        s.N = 9; s.tail = [hose('tail', mat(('#8d95a2' if i % 2 else DARK), .75), 7) for i in range(s.N)]; s.tip = ball(1, (0, 0, 0), mat(DARK, .75))
    TIP = (0, .37, -.045)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)  # a hand whose fingers end exactly there
    def pose(s, t, wag=1., curl=0., sway=None, ears=0., **k):  # wag: how happy the tail is. curl 0: hangs in an S, 1: straight up. ears: under 0 folded back
        super().pose(t, **k); a = .3 * wag * math.sin(t * 3.1); a2 = .3 * wag * math.sin(t * 3.1 - 1.1)
        for e, d in zip(s.ears, (-1, 1)): tw = max(0, math.sin(t * 1.7 + d)) ** 24 * .3; e.rotation_euler = (RAD(4) - .5 * ears, (RAD(30) - .55 * ears + tw) * d, 0)
        P = [V(0, .34, .2), V(.1 * a, .62, .1 + .1 * curl), V(.45 * a, .95, .2 + .4 * curl), V(.9 * a, 1.08 - .25 * curl, .55 + .5 * curl), V(1.1 * a + .5 * a2, .95 - .2 * curl, .95 + .5 * curl), V(1.0 * a + 1.0 * a2, 1.05, 1.25 + .5 * curl)]
        q = lambda u: _cr([s.B @ p for p in P], u); R = track((0, .1), (.25, .17), (.6, .215), (.8, .19), (1, .135))
        for i, o in enumerate(s.tail): u0, u1 = i / s.N, (i + 1) / s.N + .012; n = [u0 + (u1 - u0) * j / 6 for j in range(7)]; lay(o, [q(min(1, x)) for x in n], [R(x) * (1.035 if i % 2 else 1) for x in n])
        e = q(1) - q(.97); s.tip.location = q(1); s.tip.scale = (.137,) * 3
    def all(s):  # everything that can be seen of him, to hide him at once
        if not hasattr(s, '_all'): s._all = [x for q in [s.body, s.head] + s.paws + s.feet for x in q.children_recursive if x.type != 'EMPTY'] + s.arms + s.legs + s.tail + [s.tip]
        return s._all
def _cr(P, u):  # a smooth line through points
    x = cl(u) * (len(P) - 1); i = min(int(x), len(P) - 2); w = x - i; a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]; return .5 * ((2 * b) + (c - a) * w + (2 * a - 5 * b + 4 * c - d) * w * w + (3 * b - a - 3 * c + d) * w ** 3)
def make(): return Raccoon()
FACES = {'polite': dict(lids=.8, smile=.8, brow=.5, look=(0, 0)), 'thank you': dict(lids=.55, low=.6, smile=.9, mouth=.55, brow=.6, look=(0, 0)), 'oh': dict(lids=1.15, mouth=.75, wide=.6, smile=-.2, brow=1.3, pupil=.75, look=(0, .05)), 'thinking': dict(lids=.6, smile=-.2, frown=.7, look=(.45, .25)), 'sorry': dict(lids=.75, smile=-.7, tilt=.35, frown=-.7, brow=.5, look=(-.3, -.15))}
