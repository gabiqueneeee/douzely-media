# The mouse who only sings when nobody is home. Lilac grey, ears like satellite dishes, an orange scarf because a singer looks after her throat.
from cast.toy import *
FUR, PALE, INNER, LID, KNIT, SCARF, SCARF2, PINK = '#a79fbd', '#f3ecf5', '#f28f96', '#8f86a8', '#178a80', '#f5831f', '#ffd35a', '#ee8f98'
class Mouse(Biped):
    SEED = 11; SKULL = (0, -.02, .44); LEG = .24; ARM = 1.0; NECK = (0, -.03, .82); SHO = (.25, -.02, .7); HIP = .17; KNEE = .34; KEEP = .6; ARMR, LEGR = (.115, .1, .085), (.13, .11)
    MOUTH = dict(Toy.MOUTH, z=-.265, w=.17, h=.2, curl=.06, line=.011, deep=.13, dark='#5a1c30', tongue='#f08a96', lip='#6d5a78')
    def __init__(s):
        s.base(KNIT, KNIT, '#5b4a72'); skin = s.paint(FUR); skin2 = mat('#f3dce9', .45).copy(); s.sk2 = skin2.node_tree.nodes['Principled BSDF'].inputs['Base Color']; o = s.oval
        s.patch(PALE, np.minimum(np.minimum(o(-.12, -.22, .2, .16), o(.12, -.22, .2, .16)), o(0, -.36, .19, .12)), 1, 3)
        for d in (-1, 1): s.patch(PALE, o(.26 * d, .1, .19, .21, -.15 * d), .7, 7); s.patch('#f6929c', o(.4 * d, -.17, .09, .062), .65, 14)
        s.skin(hang(blob('skull', [('b', (0, 0, .02), (.6, .54, .52)), ('b', (0, -.02, -.16), (.6, .52, .41)), ('b', (0, -.4, -.16), (.2, .24, .16)), ('b', (0, -.5, -.13), (.11, .14, .1)), ('b', (0, -.32, -.3), (.2, .19, .13))], skin, .026, 11), s.head))
        n = blob('nose', [('b', (0, 0, 0), (.082, .06, .058))], mat(PINK, .2), .012, 3); n.location = (0, -.625, -.095); s.nose = hang(n, s.head)
        N, L = skin.node_tree.nodes, skin.node_tree.links; b = N['Principled BSDF'].inputs['Base Color']; old = b.links[0].from_socket; s.red = N.new('ShaderNodeMix'); s.red.data_type = 'RGBA'; s.red.blend_type = 'MULTIPLY'; s.red.inputs[0].default_value = 0; s.red.inputs[7].default_value = (.95, .12, .3, 1); L.new(old, s.red.inputs[6]); L.new(s.red.outputs[2], b)  # she runs out of air
        s.ck = [hang(ball(1, (.3 * d, -.36, -.2), skin2), s.head) for d in (-1, 1)]
        s.eyes = [Eye(s.head, (.25 * d, -.405, .1), .165, LID, turn=.22 * d, iris='#5a3514', size=.62) for d in (-1, 1)]; s.brows = [Brow(s, (.25 * d, .335), .14, .024, '#6f6489', .08) for d in (-1, 1)]
        s.wh = [hose('wh', mat('#efe9f4', .5), 6, s.head) for _ in range(4)]
        for i, w in enumerate(s.wh): d = -1 if i < 2 else 1; j = i % 2; lay(w, [(.17 * d, -.5, -.17 - .03 * j), (.36 * d, -.6, -.13 - .09 * j), (.56 * d, -.58, -.08 - .17 * j)], (.0075, .006, .003))
        s.ears = [empty('ear', s.head, (.43 * d, .06, .36)) for d in (-1, 1)]
        for e, d in zip(s.ears, (-1, 1)):
            a = blob('ear', [('b', (.17 * d, .03, .2), (.36, .085, .36)), ('b', (.02 * d, .02, .0), (.16, .08, .16))], mat(FUR, .5), .026, 7); hang(a, e); b = blob('in', [('b', (.175 * d, -.035, .2), (.275, .06, .275))], mat(INNER, .6), .024, 6); hang(b, e)
        s.tuft = hang(blob('tuft', [('s', (.03 * j, -.1, .5), (.075 * j, -.2, .64 - .03 * abs(j)), .04, .02) for j in (-1, 0, 1)], mat(FUR, .55), .014, 4), s.head)
        hang(blob('torso', [('b', (0, 0, .32), (.42, .38, .4)), ('b', (0, -.01, .62), (.33, .3, .3)), ('s', (-.2, 0, .7), (.2, 0, .7), .16, .16)], mat(KNIT, .7), .03, 11), s.body)
        for z in (.46, .3): y = -.383 * math.sqrt(max(.05, 1 - ((z - .32) / .4) ** 2)); hang(ball(.034, (0, y - .008, z), mat(SCARF2, .35)), s.body)
        S = [('s', (.31 * math.sin(a), -.03 - .3 * math.cos(a), .775 + .02 * math.sin(3 * a)), (.31 * math.sin(a + .4), -.03 - .3 * math.cos(a + .4), .775 + .02 * math.sin(3 * a + 1.2)), .105, .105) for a in [i * .4 for i in range(16)]]; hang(blob('scarf', S, mat(SCARF, .85), .025, 5), s.body)
        s.end = empty('end', s.body, (.14, -.36, .74)); e = blob('sc', [('s', (0, 0, 0), (.02, -.06, -.36), .085, .105)], mat(SCARF, .85), .02, 4); e.scale = (1, .55, 1); hang(e, s.end)
        for z in (-.2, -.31): q = blob('st', [('s', (-.07, -.03 + .16 * z * .5, z), (.1, -.03 + .16 * z * .5, z), .042, .042)], mat(SCARF2, .8), .014, 3); q.scale = (1.03, .95, 1); hang(q, s.end)
        for i, d in enumerate((-1, 1)):
            G = mat(PINK, .4); hang(blob('palm', [('b', (0, .08, 0), (.085, .11, .065)), ('b', (0, .13, -.005), (.09, .065, .06))] + [('s', (.055 * j, .15, 0), (.085 * j, .25, -.03), .033, .026) for j in (-1, 0, 1)] + [('s', (-.07 * d, .08, 0), (-.145 * d, .15, -.02), .033, .026)], G, .012, 5), s.paws[i]); hang(tube(.108, .08, (0, -.02, 0), mat(SCARF2, .8), (math.pi / 2, 0, 0), .03), s.paws[i])
            hang(blob('foot', [('b', (0, -.11, .055), (.115, .22, .065)), ('b', (0, .02, .08), (.1, .11, .08))], G, .02, 5), s.feet[i])
        s.tail = hose('tail', mat(PINK, .45), 30)
    TIP = (0, .28, -.03)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)
    def pose(s, t, ears=0., puff=0., red=0., swing=0., wag=1., **k):  # ears: 1 wide awake, forward; under 0 folded back. puff: cheeks full of air, red: the colour of it, 0 to 1. swing: her scarf
        super().pose(t, **k)
        for e, d in zip(s.ears, (-1, 1)): tw = max(0, math.sin(t * 1.9 + 2 * d)) ** 26 * .3; e.rotation_euler = (.1 - .1 * ears + (.75 * -ears if ears < 0 else 0), (.12 - .3 * max(0, ears) + .55 * max(0, -ears) + tw) * d, (-.35 * max(0, ears) - .75 * min(0, ears)) * -d)
        s.nose.scale = (1 + .1 * math.sin(t * 21) * (math.sin(t * 2.1) > .3),) * 3; s.end.rotation_euler = (-.15 - .8 * abs(swing), 0, .15 * math.sin(t * 2) + swing)
        s.red.inputs[0].default_value = red; s.sk2.default_value = (*mix(hexc('#f3dce9'), hexc('#ef7f9c'), red), 1)
        for c, d in zip(s.ck, (-1, 1)): c.location = ((.27 + .12 * puff) * d, -.3 - .1 * puff, -.2); c.scale = (.1 + .19 * puff, .1 + .17 * puff, .1 + .17 * puff)
        a = .25 * wag * math.sin(t * 2.3); P = [V(0, .3, .16), V(.05, .62, .02), V(.35 + .3 * a, .9, .05), V(.62 + .6 * a, .85, .35), V(.5 + a, .75, .8), V(.72 + 1.3 * a, .72, 1.12)]; lay(s.tail, [_cr([s.B @ p for p in P], i / 29) for i in range(30)], [r * s.B.to_scale().x for r in (.055, .05, .043, .036, .028, .016)])
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for q in [s.body, s.head] + s.paws + s.feet for x in q.children_recursive if x.type != 'EMPTY'] + s.arms + s.legs + [s.tail]
        return s._all
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.all()]
    def roots(s): return [s.body, s.head, *s.paws, *s.feet, *s.arms, *s.legs, s.tail]
def _cr(P, u): x = cl(u) * (len(P) - 1); i = min(int(x), len(P) - 2); w = x - i; a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]; return .5 * ((2 * b) + (c - a) * w + (2 * a - 5 * b + 4 * c - d) * w * w + (3 * b - a - 3 * c + d) * w ** 3)
def make(): return Mouse()
Z = 1.46
FACES = {'out of air': dict(lids=0, puff=1, red=.8, smile=.2, wide=.4, brow=1.2, frown=.6), 'is anybody home': dict(lids=1.1, look=(.5, 0), brow=.9, smile=-.3, ears=1, pupil=.8), 'hums': dict(lids=.05, low=.5, mouth=.22, wide=.45, smile=.5, brow=.8), 'sings': dict(lids=.0, mouth=1, wide=.8, brow=1.2, frown=-.4, ears=.5), 'you saw nothing': dict(lids=.5, frown=1.1, smile=-.5, look=(0, 0), ears=-.4), 'ashamed': dict(lids=1.1, pupil=.6, tilt=.3, frown=-.7, smile=-.8, brow=.8, look=(0, 0), ears=-1)}
