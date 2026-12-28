# A shopper: a penguin with a scarf when it is cold, sunglasses when it is hot, oven gloves when the jumpers come out. Small, round, polite. Origin: between his feet, looks to -Y, about 1.3 high.
from cast.toy import *
import itertools
class Penguin:
    n = itertools.count()
    def __init__(s, col='#1d2140', scarf='#e2261c', seed=0):
        s.seed = seed; s.e = empty('penguin'); s.b = empty('pbody', s.e); B, W, Y = mat(col, .42), mat('#fffaf0', .55), mat('#ffab1a', .4)
        hang(blob('pbody', [('b', (0, 0, .46), (.4, .36, .42)), ('b', (0, 0, .86), (.33, .31, .33))], B, .028, 9), s.b); hang(blob('pbelly', [('b', (0, -.12, .42), (.31, .28, .33)), ('b', (-.11, -.1, .87), (.16, .235, .19)), ('b', (.11, -.1, .87), (.16, .235, .19))], W, .024, 6), s.b)
        s.beak = empty('beak', s.b, (0, -.3, .82)); hang(blob('bup', [('s', (-.05, 0, .01), (0, -.15, -.005), .05, .018), ('s', (.05, 0, .01), (0, -.15, -.005), .05, .018)], Y, .013, 4), s.beak); s.low = empty('blow', s.beak, (0, 0, -.02)); hang(blob('blow', [('s', (-.035, .01, -.005), (0, -.115, -.01), .032, .014), ('s', (.035, .01, -.005), (0, -.115, -.01), .032, .014)], mat('#e07f0c', .4), .012, 3), s.low)
        s.eyes = [Eye(s.b, (.115 * d, -.25, .94), .082, col, turn=.22 * d, size=.6) for d in (-1, 1)]; s.wing = [hose('pw', B, 14) for _ in 'lr']; s.feet = [hang(blob('pf', [('b', (0, -.08, .04), (.11, .16, .05))] + [('b', (.06 * j, -.2, .035), (.04, .06, .035)) for j in (-1, 0, 1)], Y, .02, 4), s.e) for _ in 'lr']
        S = mat(scarf, .75); a = blob('scarf', [('s', (.27 * math.sin(q), -.0 - .27 * math.cos(q), .665), (.27 * math.sin(q + .4), -.0 - .27 * math.cos(q + .4), .665), .07, .07) for q in [i * .4 for i in range(16)]] + [('s', (.14, -.28, .64), (.2, -.36, .38), .06, .07)], S, .024, 4); s.scarf = [hang(a, s.b)]
        G = mat('#121018', .12); s.shades = empty('shades', s.b); [hang(blob('lens', [('b', (.115 * d, -.34, .935), (.105, .03, .078))], G, .012, 3), s.shades) for d in (-1, 1)]; k = hose('br', G, 6, s.shades); lay(k, [(-.24, -.19, .96), (-.2, -.31, .97), (0, -.365, .965), (.2, -.31, .97), (.24, -.19, .96)], (.016,)); s.sh = [o for o in s.shades.children_recursive if o.type != 'EMPTY']
        M = mat('#e2261c', .7); s.mitt = []
        for d in (-1, 1): e = empty('mitt'); hang(blob('mitt', [('b', (0, .1, 0), (.115, .15, .085)), ('s', (-.07 * d, .06, 0), (-.15 * d, .16, 0), .05, .045)], M, .016, 5), e); hang(tube(.105, .07, (0, -.03, 0), mat('#fffaf0', .7), (math.pi / 2, 0, 0), .025), e); s.mitt.append(e)
        s.mk = [o for e in s.mitt for o in e.children]; s.o = [o for o in s.e.children_recursive if o.type != 'EMPTY' and o not in s.scarf + s.sh] + s.wing; s.on = dict(scarf=True, shades=False, mitts=False)
    def show(s, on, scarf=True, shades=False, mitts=False):
        for L, q in ((s.o, True), (s.scarf, scarf), (s.sh, shades), (s.mk, mitts)): [setattr(o, 'hide_render', not (on and q)) for o in L]
    def pose(s, t, at=(0, 0, 0), turn=0, roll=0, lean=0, hands=(None, None), look=(0, 0), lids=.8, mouth=0., walk=0., drop=0., k=1., stretch=1., pupil=1., shade=0.):  # hands: points in the world, or None. shade: how far the glasses are pushed up
        w = math.sin(t * 9 + s.seed); br = .012 * math.sin(t * 2.4 + s.seed); q = 1 / math.sqrt(stretch); M = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Rotation(roll + .13 * w * walk, 4, 'Y') @ Matrix.Scale(k, 4); s.e.matrix_world = M; s.b.location = (0, 0, .03 - drop); s.b.scale = (q, q, stretch * (1 + br)); s.M = M; B = M @ Matrix.Translation((0, 0, .03 - drop)) @ Matrix.Diagonal((q, q, stretch * (1 + br), 1))
        [setattr(f, 'location', (.17 * d, -.02 + .07 * walk * math.sin(t * 9 + s.seed + (d > 0) * math.pi), max(0, .07 * walk * math.cos(t * 9 + s.seed + (d > 0) * math.pi)))) for f, d in zip(s.feet, (-1, 1))]; b = blink(t, 2.6, s.seed + 3)
        for e in s.eyes: e.set(*look, lids * (1 - b), .2, 0, pupil)
        s.low.rotation_euler = (.75 * mouth, 0, 0); s.shades.location = (0, .03 * shade, .17 * shade)
        for i, d in enumerate((-1, 1)):
            a = B @ V(.31 * d, -.02, .66); h = hands[i]; p = V(h) if h is not None else B @ V((.47 + .03 * w) * d, -.1, .26); m = a.lerp(p, .5) + (M.to_3x3() @ V(.1 * d, .02, -.02)); lay(s.wing[i], [a.lerp(m, u).lerp(m.lerp(p, u), u) for u in [j / 9 for j in range(10)]], (.1 * k, .1 * k, .09 * k, .075 * k, .02 * k)); way = p - m; way = way if way.length > 1e-3 else V(0, 0, -1); s.mitt[i].matrix_world = aim(p - way.normalized() * .06, way, M.to_3x3() @ V(0, -1, .3)) @ Matrix.Scale(k, 4)
def make(): p = Penguin(); p.show(True); return p
FACES = {'polite': dict(look=(0, 0)), 'ouch': dict(lids=1.1, mouth=1, pupil=.6, hands=((-.6, -.2, 1.1), (.6, -.2, 1.1))), 'looks': dict(look=(.5, .2)), 'sleepy': dict(lids=.35), 'talks': dict(mouth=.6)}
Z = 1.02
