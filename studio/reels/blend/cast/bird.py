# The bird of Choirbird as a toy: red, a cream belly, wings with the stripes of the game. It goes where the voice goes. Origin: the middle of its body, looks to -Y, about 1 high, everything hangs on one empty, so any size works.
from cast.toy import *
RED, CREAM, ORANGE, YELLOW, PLUM, TEAL = '#e2322a', '#fff0d0', '#f5831f', '#fbbf2c', '#33163a', '#1d9a8c'
def slab(name, pts, m, thick=.03):  # a flat rounded shape in the XZ plane, given by its edge
    me = bpy.data.meshes.new(name); me.from_pydata([(x, 0, z) for x, z in pts], [], [tuple(range(len(pts)))]); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = thick; q.offset = 0; w = o.modifiers.new('b', 'BEVEL'); w.width = thick * .45; w.segments = 3; w.limit_method = 'ANGLE'; o.data.materials.append(m); return o
def feather(a, b, r0, r1, n=10):  # the edge of a long leaf from a to b, thin at a and round at b
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; u = d / L; v = Vector((-u.y, u.x)); o = []
    for i in range(n + 1): k = math.pi * i / n; o.append(b - u * r1 + (u * math.sin(k) + v * math.cos(k)) * r1)
    return [tuple(q) for q in [a + v * r0] + o + [a - v * r0]]
class Bird:
    def __init__(s, seed=5):
        s.seed = seed; s.e = empty('bird'); s.b = empty('bbody', s.e); s.h = empty('bhead', s.b, (0, -.05, .27)); R, C = mat(RED, .42), mat(CREAM, .5)
        hang(blob('bb', [('b', (0, 0, -.02), (.33, .36, .34)), ('b', (0, .2, -.06), (.2, .3, .19)), ('b', (0, -.03, .16), (.26, .26, .24))], R, .024, 10), s.b); hang(blob('belly', [('b', (0, -.12, -.06), (.26, .272, .27)), ('b', (0, -.1, .1), (.2, .21, .17))], C, .022, 8), s.b)
        hang(blob('bh', [('b', (0, 0, .1), (.31, .29, .28)), ('b', (0, 0, -.02), (.26, .25, .2))], R, .022, 10), s.h); hang(blob('mask', [('b', (.12 * d, -.13, .1), (.155, .175, .165)) for d in (-1, 1)] + [('b', (0, -.15, .02), (.15, .15, .1))], C, .02, 7), s.h)
        s.crest = [empty('cr', s.h, (.075 * (i - 1), .01 + .03 * abs(i - 1), .36 - .02 * abs(i - 1))) for i in range(3)]
        for i, (c, h) in enumerate(zip(s.crest, (ORANGE, YELLOW, ORANGE))): hang(blob('cf', [('s', (0, 0, -.04), (.045 * (i - 1), .05, .17 - .035 * abs(i - 1)), .036, .05), ('b', (.05 * (i - 1), .06, .19 - .035 * abs(i - 1)), (.058, .055, .06))], mat(h, .45), .014, 4), c)
        Y = mat('#ffb21a', .3); s.beak = empty('beak', s.h, (0, -.275, .035)); hang(blob('up', [('s', (-.04, .03, .02), (0, -.17, -.02), .062, .017), ('s', (.04, .03, .02), (0, -.17, -.02), .062, .017)], Y, .012, 4), s.beak); s.jaw = empty('jaw', s.beak, (0, .02, -.03)); hang(blob('lo', [('s', (-.03, 0, 0), (0, -.125, .0), .04, .016), ('s', (.03, 0, 0), (0, -.125, .0), .04, .016)], mat('#e8890c', .35), .011, 3), s.jaw)
        s.eyes = [Eye(s.h, (.135 * d, -.21, .115), .105, RED, turn=.25 * d, size=.64) for d in (-1, 1)]
        for d in (-1, 1): q = ball(1, (.225 * d, -.2, -.01), mat('#ff9a7a', .7)); q.scale = (.05, .03, .035); hang(q, s.h)
        # wings: an arm of stripes and a hand of five feathers. The bones lie along +X (left one mirrored)
        s.w, s.f, s.q = [], [], []
        for d in (-1, 1):
            w = empty('wing', s.b, (.27 * d, .02, .13)); f = empty('hand', w, (.52 * d, 0, .0)); s.w.append(w); s.f.append(f); L = .52
            for i, (h, z0, z1) in enumerate(((RED, .085, .0), (CREAM, .0, -.075), (ORANGE, -.075, -.15), (YELLOW, -.15, -.215), (PLUM, -.215, -.285))):
                N = 8; edge = lambda u, z: z * (.8 + .2 * u + (.34 if z > 0 else .14) * math.sin(math.pi * u)); P = [((L + .02) * j / N, edge(j / N, z0)) for j in range(N + 1)] + [((L + .02) * (1 - j / N), edge(1 - j / N, z1)) for j in range(N + 1)]; hang(slab('st', [(x * d, z) for x, z in (P if d < 0 else P)], mat(h, .5), .05 - .004 * i), w)
            Q = []
            for i, h in enumerate((RED, CREAM, ORANGE, YELLOW, PLUM)): e = empty('q', f, (0, .006 * (i - 2), .05 - .075 * i)); o = slab('fe', [(x * d, z) for x, z in feather((-.03, 0), (.52 - .055 * i, 0), .05, .062)], mat(h, .5), .036); hang(o, e); Q.append(e)
            s.q.append(Q)
        s.tail = empty('tail', s.b, (0, .4, -.08)); s.t = []
        for i, (h, x) in enumerate(((PLUM, -.13), (YELLOW, -.07), (RED, 0), (ORANGE, .07), (PLUM, .13))): e = empty('tf', s.tail); e.rotation_euler = (0, 0, -x * 2.2); o = blob('tl', [('s', (0, -.05, 0), (0, .5 - 1.0 * abs(x), 0), .042, .06)], mat(h, .5), .02, 4); o.scale = (1, 1, .45); hang(o, e); s.t.append(e)
        s.legs = [hose('bl', mat('#ffb21a', .4), 6, s.b) for _ in 'lr']; s.toe = []
        for d in (-1, 1): e = empty('toe', s.b); hang(blob('to', [('s', (0, .03, 0), (.055 * j, -.1, -.005), .02, .022) for j in (-1, 0, 1)], mat('#ffb21a', .4), .012, 3), e); s.toe.append(e)
        s.o = [o for o in s.e.children_recursive if o.type != 'EMPTY']
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.o]
    def pose(s, t, at=(0, 0, 0), turn=0, pitch=0, roll=0, size=1., stretch=1., head=(0, 0, 0), look=(0, 0), lids=.95, tilt=0, low=0, pupil=1., mouth=0., flap=0., fold=0., sweep=0., fan=1., legs=.0, crest=0., tail=0., root=None):  # flap: angle of the wings, up is plus. fold 1: wings on the body. sweep: wings pulled back. legs 0: hidden in the belly, 1: standing. look: angles or a point
        M = (root or Matrix()) @ Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(pitch, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y') @ Matrix.Scale(size, 4); s.e.matrix_world = M; q = 1 / math.sqrt(stretch); s.b.scale = (q, q, stretch); y, p, r = head; s.h.rotation_euler = (-p, r, y); s.M = M; b = blink(t, 2.6, s.seed)
        if len(look) == 3: v = (M @ Matrix.Translation((0, -.05, .27)) @ s.h.rotation_euler.to_matrix().to_4x4()).inverted() @ Vector(look) - Vector((0, -.2, .11)); look = (math.atan2(v.x, max(.05, -v.y)), math.atan2(v.z, math.hypot(v.x, v.y)))
        for e in s.eyes: e.set(*look, lids * (1 - b), tilt, low, pupil)
        s.jaw.rotation_euler = (.7 * mouth, 0, 0); s.beak.rotation_euler = (-.22 * mouth, 0, 0)
        for i, d in enumerate((-1, 1)):
            f = flap if not isinstance(flap, (tuple, list)) else flap[i]; g = fold if not isinstance(fold, (tuple, list)) else fold[i]; s.w[i].rotation_euler = (.25 * f * (1 - g), (-f * (1 - g) + 1.22 * g) * d, (sweep * (1 - g) + .22 * g) * d); s.f[i].rotation_euler = (0, (-.55 * f * (1 - g) + .1 * g) * d, (sweep * .7 * (1 - g) + .1 * g) * d)
            for j, e in enumerate(s.q[i]): e.rotation_euler = (0, (.17 * (j - 1.2) * fan * (1 - .8 * g)) * d, 0)
            L = .23 * legs; x = .12 * d; lay(s.legs[i], [(x, -.02, -.26), (x, -.03, -.3 - L)], (.024,)); s.toe[i].location = (x, -.03, -.3 - L); [setattr(o, 'hide_render', o.hide_render or legs < .05) for o in (s.legs[i], *s.toe[i].children)]
        for i, c in enumerate(s.crest): c.rotation_euler = (-.35 + .9 * crest + .12 * math.sin(t * 3 + i), 0, 0)
        s.tail.rotation_euler = (tail, 0, .06 * math.sin(t * 2.7))
    def standing(s): return .3 + .23  # how high the middle is above the ground, times size
    @staticmethod
    def beat(t, hz=5., big=.85, mid=.1): a = math.sin(t * hz * 2 * math.pi); return mid + big * (a + .22 * math.sin(2 * t * hz * 2 * math.pi + .6))
def make(): return Bird()
Z = 1.05
class _Sheet(Bird):  # for cast.py: it hovers at the height of the camera
    def pose(s, t, **k): s.show(True); k.setdefault('flap', .25); super().pose(t, at=(0, 0, .75), size=1.15, **k)
def make_sheet(): return _Sheet()
FACES = {'glad': dict(mouth=.5, low=.6, flap=.7), 'oh': dict(lids=1.15, pupil=.55, flap=1.2, crest=-1, mouth=.25), 'looks down': dict(look=(0, -.5), lids=.7, flap=0, head=(0, -.4, 0)), 'stands': dict(fold=1, legs=1), 'proud': dict(lids=.45, fold=(1, 0), flap=.9, legs=1, head=(.2, .15, .1))}
