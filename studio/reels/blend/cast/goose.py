# The goose who talks for three hours. Yellow headphones, a neck that grows when he is moved by himself. He never gets to finish.
# pose(t, at, turn, lean, roll, neck=how much longer (0 = 1 unit), bow=(sideways, forward) of the head, head=(yaw,pitch,roll), look, lids, brow, frown, tilt, low, mouth 0..1, pupil,
#      wings=(left,right): None or dict(at, way, up, bend, long, point=0..1, fan=0..1) or a function of the goose; feet: None (standing), 'sit', a walk from step(), or two dict(at, up=normal of the sole, way=toes))
from cast.toy import *
WHITE, SHADE, BEAK, DEEP, FOOT, BLACK, YELLOW = '#f6f0e4', '#e9e0cf', '#ee6c08', '#c9540a', '#f07a14', '#1d1d22', '#f7b500'
class Goose(Toy):
    SEED = 6; LEG = .3; W = .62; PX = 420; ARM = 1.2; SHO = (.4, -.06, .68); NECK0 = (0, -.17, .86); UP = 1.02
    step = Biped.step
    def __init__(s):
        s.body, s.head = empty('goose'), empty('ghead'); M = mat(WHITE, .5); s.white = M
        hang(blob('torso', [('b', (0, .1, .46), (.53, .62, .44)), ('b', (0, -.14, .56), (.44, .44, .42)), ('s', (0, .5, .56), (0, .86, .84), .22, .075), ('s', (0, .5, .5), (0, .8, .7), .2, .08), ('b', (0, -.16, .8), (.26, .26, .2))], M, .03, 12), s.body)
        for r, mi, z in ((.235, .085, .9), (.2, .08, 1.0)):  # a black roll collar: he is a thinker
            bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=mi, major_segments=56, minor_segments=20, location=(0, -.17 - (z - .9) * .12, z), rotation=(.12, 0, 0)); c = bpy.context.object; c.data.materials.append(mat('#26262e', .75)); [setattr(q, 'use_smooth', True) for q in c.data.polygons]; hang(c, s.body)
        s.neck = hose('neck', M, 26); s.arms = [hose('wing', mat(SHADE, .55)) for _ in 'lr']; s.paws = [empty('wingtip') for _ in 'lr']; s.legs = [hose('leg', mat(FOOT, .4)) for _ in 'lr']; s.feet = [empty('webfoot') for _ in 'lr']; s.fing = []
        # the head: skin with two pink cheeks
        skin = s.paint(WHITE); [s.patch('#f39a7c', s.oval(.26 * d, -.12, .075, .052), .85, 16) for d in (-1, 1)]; s.im.pixels.foreach_set(s.sk.ravel()); s.im.update()
        s.skin(hang(blob('skull', [('b', (0, .02, .03), (.41, .4, .37)), ('b', (0, -.1, -.08), (.36, .32, .26)), ('s', (0, .06, -.1), (0, .07, -.32), .25, .17)], skin, .022, 12), s.head))
        s.eyes = [Eye(s.head, (.185 * d, -.3, .1), .135, '#e2d5bf', turn=.22 * d, size=.6) for d in (-1, 1)]; s.brows = [Brow(s, (.19 * d, .275), .13, .024, '#6b4a2c', .12) for d in (-1, 1)]
        # the beak: two halves that open, dark inside, a tongue
        B, D = mat(BEAK, .3), mat('#5a1518', .6); s.upper = empty('upper', s.head, (0, -.3, -.09)); s.lower = empty('lower', s.head, (0, -.27, -.135))
        hang(blob('beak1', [('b', (0, -.05, .035), (.18, .17, .12)), ('b', (0, -.2, .0), (.165, .2, .075)), ('b', (0, -.37, -.012), (.15, .11, .052))], B, .013, 8), s.upper); [hang(ball(.018, (.055 * d, -.2, .063), mat(DEEP, .5)), s.upper) for d in (-1, 1)]; 
        i = ball(1, (0, -.17, -.03), D); i.scale = (.115, .19, .025); hang(i, s.upper)
        hang(blob('beak2', [('b', (0, -.04, -.02), (.135, .12, .05)), ('b', (0, -.17, -.022), (.135, .18, .038)), ('b', (0, -.31, -.02), (.118, .095, .034))], B, .013, 8), s.lower); i = ball(1, (0, -.15, .012), D); i.scale = (.1, .17, .014); hang(i, s.lower); g = blob('tongue', [('b', (0, -.13, .028), (.06, .13, .018)), ('b', (0, -.2, .034), (.052, .06, .018))], mat('#ec6f78', .4), .01, 5); hang(g, s.lower)
        th = ball(1, (0, -.29, -.12), mat('#3d0d12', .7)); th.scale = (.115, .07, .1); hang(th, s.head); s.throat = th
        # the headphones
        band = hose('band', mat(YELLOW, .35), 30, s.head); lay(band, [(.445 * math.sin(a), .04, .03 + .43 * math.cos(a)) for a in [-1.62 + i * .108 for i in range(31)]], (.036, .044, .036)); pad_ = hose('bandpad', mat(BLACK, .7), 16, s.head); lay(pad_, [(.418 * math.sin(a), .04, .03 + .405 * math.cos(a)) for a in [-.75 + i * .1 for i in range(16)]], (.03, .045, .03))
        for d in (-1, 1): hang(tube(.165, .1, (.4 * d, .04, .0), mat(BLACK, .7), (0, math.pi / 2, 0), .045), s.head); hang(tube(.15, .09, (.468 * d, .04, .0), mat(YELLOW, .3), (0, math.pi / 2, 0), .035), s.head); hang(tube(.07, .03, (.52 * d, .04, .0), mat(BLACK, .4), (0, math.pi / 2, 0), .01), s.head)
        s.tuft = empty('tuft', s.head, (0, -.1, .37)); [hang(blob('t', [('s', (0, 0, -.03), (.09 * k, -.02 - .02 * abs(k), .15 - .045 * abs(k)), .034, .014)], M, .009, 4), s.tuft) for k in (-1, 0, 1)]
        # wing tips: four feathers that can point, and orange feet with skin between the toes
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .06, 0), (.12, .15, .075))], mat(SHADE, .55), .016, 6), s.paws[i]); F = []
            for j in range(4): e = empty('feather', s.paws[i], ((j - 1.5) * .056, .13, 0)); L = (.25, .32, .3, .22)[j]; f = blob('f', [('s', (0, 0, 0), (0, L * .55, 0), .044, .05), ('s', (0, L * .55, 0), (0, L, .0), .05, .026)], mat(SHADE if j % 2 else WHITE, .55), .012, 5); f.scale = (1, 1, .62); hang(f, e); F.append(e)
            s.fing.append(F); T = [(-.17, -.3, .03), (0, -.37, .03), (.17, -.3, .03)]; toe = [('s', (0, .03, .05), t, .055, .036) for t in T]
            hang(blob('foot', toe + [('b', (0, -.17, .022), (.16, .13, .018)), ('b', (0, .04, .05), (.065, .08, .05))], mat(FOOT, .4), .012, 5), s.feet[i])
    def allof(s): return [x for q in [s.body, s.head, *s.paws, *s.feet] for x in [q, *q.children_recursive] if x.type != 'EMPTY'] + s.arms + s.legs + [s.neck]
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.allof()]
    def pose(s, t, at=(0, 0, 0), turn=0, lean=0, roll=0, drop=0, stretch=1., neck=0., bow=(0, 0), head=(0, 0, 0), look=None, lids=.8, tilt=0, low=0, brow=0, frown=0, mouth=0, pupil=1., wings=(None, None), feet=None, breath=1., awake=False, thin=1., **_):
        br = breath * math.sin(t * 1.9) * .014; st = stretch * (1 + br); sit = feet == 'sit'; M0 = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z'); B = M0 @ Matrix.Translation((0, 0, (0 if sit else s.LEG) - drop)) @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y'); k = 1 / math.sqrt(st); Bs = B @ Matrix.Diagonal((k, k, st, 1)); place(s.body, Bs); s.B, s.M0 = Bs, M0
        # the neck is a soft S; the longer it gets the thinner it is
        a = B @ V(s.NECK0[0], s.NECK0[1], s.NECK0[2] * st); R0 = M0.to_3x3(); L = s.UP * (1 + neck); tip = a + R0 @ V(bow[0], -.03 - bow[1], L - .28 * (bow[0] ** 2 + bow[1] ** 2) / max(.6, L)); sw = .02 * math.sin(t * 1.3) * breath; ax = B.to_3x3() @ V(0, -.12, 1); yaw, pitch, rl = head
        H = Matrix.Translation(tip) @ M0.to_3x3().to_4x4() @ Matrix.Rotation(bow[0] * .25, 4, 'Y') @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(-pitch, 4, 'X') @ Matrix.Rotation(rl, 4, 'Y'); place(s.head, H); s.H = H; q = H @ V(0, .07, -.2); h = L * .42; c1 = a + ax * h + R0 @ V(sw, .1, 0); c2 = q + H.to_3x3() @ V(0, .05, -h); N = []
        for i in range(27): u = i / 26; N.append(a * (1 - u) ** 3 + c1 * 3 * u * (1 - u) ** 2 + c2 * 3 * u * u * (1 - u) + q * u ** 3)
        w = thin / (1 + max(0, neck) * .22); lay(s.neck, N, (.2, .2 * w, .19 * w, .182 * w, .18 * w, .185)); s.line = N
        if look is None: ey = ep = 0
        elif len(look) == 2: ey, ep = look
        else: d = H.inverted() @ V(look) - V(0, -.3, .1); ey, ep = math.atan2(d.x, max(.05, -d.y)), math.atan2(d.z, math.hypot(d.x, d.y))
        o = cl(lids * (1 - (0 if awake else blink(t, seed=s.SEED))), 0, 1.15); [e.set(ey, ep, o, tilt, low, pupil) for e in s.eyes]; [b.set(cl(brow, -1.5, 1.4) * .62, frown) for b in s.brows]; m = cl(mouth); s.upper.rotation_euler = (-.24 * m, 0, 0); s.lower.rotation_euler = (.04 + .62 * m, 0, 0); s.throat.scale = (.115, .07, .06 + .07 * m); s.throat.location = (0, -.27 + .0 * m, -.12 - .03 * m); s.tuft.rotation_euler = (.12 * math.sin(t * 3.1), .16 * math.sin(t * 2.3 + 1), 0)
        for i, d in enumerate((-1, 1)):
            sh = Bs @ V(s.SHO[0] * d, *s.SHO[1:]); h = wings[i]
            if h is None: h = dict(at=Bs @ V(.55 * d, .2 + .02 * math.sin(t * 1.9 + i), .36), way=Bs.to_3x3() @ V(-.12 * d, .75, -.35), up=Bs.to_3x3() @ V(d, .1, .3), bend=Bs.to_3x3() @ V(d, -.4, .2), long=.5)
            elif callable(h): h = h(s)
            p = V(h['at']); place(s.paws[i], aim(p, h.get('way', p - sh), h.get('up', R0 @ V(0, -.6, 1)))); q = limb(sh, p, h.get('long', s.ARM), V(h.get('bend', R0 @ V(d * .6, .5, -.5)))); lay(s.arms[i], q, (.15, .15, .12, .09)); f, pt = h.get('fan', .5), h.get('point', 0)
            for j, e in enumerate(s.fing[i]): e.rotation_euler = (-(2.5 if j != 1 else 0) * pt, 0, -(j - 1.5) * (.08 + .3 * f) * (1 - pt * (j == 1)))
        for i, d in enumerate((-1, 1)):
            hip = B @ V(.21 * d, .02, .2); g = feet[i] if isinstance(feet, (tuple, list)) else None
            if isinstance(g, dict): M = aim(V(g['at']), -V(g.get('way', R0 @ V(0, -1, 0))), g.get('up', (0, 0, 1))); bn = V(g.get('bend', R0 @ V(d, -1, 0)))
            elif sit: kick = .12 * math.sin(t * 5 + i * 2.6); M = Bs @ Matrix.Translation((.24 * d, -.68, .12)) @ Matrix.Rotation(.12 * d, 4, 'Z') @ Matrix.Rotation(-1.05 + kick, 4, 'X'); bn = R0 @ V(0, 0, 1)
            else: g = g or (0, 0, 0); M = M0 @ Matrix.Translation((.21 * d, -g[0], g[1])) @ Matrix.Rotation(g[2], 4, 'X') @ Matrix.Rotation(.12 * d, 4, 'Z'); bn = R0 @ V(0, -1, 0)
            place(s.feet[i], M); an = M @ V(0, .04, .07); D = (an - hip).length; lay(s.legs[i], limb(hip, an, g.get('long', .4) if isinstance(g, dict) else .42, bn), (.075, .06, .058) if D < 1 else (.075, .05, .055))
def make(): return Goose()
Z = 2.02
FACES = {'pleased': dict(lids=.55, low=.6, brow=.4, mouth=.0, look=(0, 0)), 'talking': dict(lids=.85, mouth=.8, brow=.3, look=(-.25, .05)), 'revelation': dict(lids=1.15, mouth=1, brow=1.3, pupil=.6, neck=.25, look=(0, .4), head=(0, .3, 0)), 'suspicious': dict(lids=.42, frown=1, look=(.5, 0), head=(-.3, 0, .06)), 'offended': dict(lids=.8, tilt=-.3, frown=1.3, mouth=.15, pupil=.7, look=(0, 0))}
