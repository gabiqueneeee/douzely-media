# The shopper: a rabbit who only wanted to sleep. Her ears say everything she does not say. make(suit=True): she has moved to the Moon.
from cast.toy import *
FUR, PALE, INNER, TIP, LID, PJ, PJ2 = '#e8bd85', '#fff0d8', '#ef8f8c', '#a8622f', '#d9a468', '#6a55d6', '#f4efff'
class Rabbit(Biped):
    SEED = 6; SKULL = (0, -.02, .46); LEG = .28; ARM = 1.2; NECK = (0, -.03, .94); SHO = (.29, -.02, .8); HIP = .2; KEEP = .6; ARMR, LEGR = (.135, .115, .1), (.165, .14)
    MOUTH = dict(Toy.MOUTH, z=-.27, w=.17, h=.22, curl=.06, line=.0115, dark='#5a1c24', tongue='#f08a88', lip='#7a4a3a')
    def __init__(s, suit=False):
        s.suit = suit; A, B, C = ('#f4f6fb', '#de3321', '#f4f6fb') if suit else (PJ, PJ2, PJ); s.base(A, A, C); skin = s.paint(FUR); o = s.oval
        s.patch(PALE, np.minimum(np.minimum(o(-.13, -.2, .2, .17), o(.13, -.2, .2, .17)), o(0, -.36, .2, .12)), 1, 3)
        for d in (-1, 1): s.patch(PALE, o(.25 * d, .1, .2, .22, -.15 * d), .75, 6); s.patch('#f59a90', o(.39 * d, -.17, .085, .06), .6, 14); [s.patch('#c79a72', o(.2 * d + .05 * d * i, -.2 - .035 * (i % 2), .009, .009), 1, 1.5) for i in range(3)]
        s.skin(hang(blob('skull', [('b', (0, 0, .02), (.6, .54, .54)), ('b', (0, -.02, -.16), (.62, .53, .42)), ('b', (-.12, -.42, -.19), (.17, .15, .14)), ('b', (.12, -.42, -.19), (.17, .15, .14)), ('b', (0, -.34, -.3), (.2, .18, .13))], skin, .026, 11), s.head))
        n = blob('nose', [('b', (0, 0, .012), (.068, .045, .035)), ('b', (0, .005, -.015), (.035, .04, .03))], mat('#ee7f86', .25), .011, 4); n.location = (0, -.575, -.1); s.nose = hang(n, s.head)
        s.teeth = [hang(box((.062, .035, .095), (.034 * d, -.545, -.315), mat('#fffdf6', .2), .016), s.head) for d in (-1, 1)]
        s.eyes = [Eye(s.head, (.25 * d, -.415, .085), .155, LID, turn=.22 * d, iris='#5b2f7a', size=.6) for d in (-1, 1)]; s.brows = [Brow(s, (.25 * d, .31), .15, .024, '#b98455', .08) for d in (-1, 1)]
        s.ears = [hose('ear', mat(FUR, .55), 26, s.head) for _ in 'lr']; s.ins = [hose('in', mat(INNER, .6), 22, s.head) for _ in 'lr']; s.tips = [hose('tip', mat(TIP, .55), 10, s.head) for _ in 'lr']
        for e in s.ears + s.ins + s.tips: e.scale = (1, .5, 1)
        T = mat(A, .6); hang(blob('torso', [('b', (0, 0, .36), (.48, .42, .44)), ('b', (0, -.01, .7), (.37, .33, .33)), ('s', (-.24, 0, .8), (.24, 0, .8), .18, .18)], T, .032, 12), s.body)
        for z in (.62, .46, .3): y = -.42 * math.sqrt(max(.05, 1 - ((z - .36) / .44) ** 2)) if z < .55 else -.365; hang(ball(.032, (0, y - .006, z), mat(B, .4)), s.body)
        col = blob('collar', [('s', (.2 * math.sin(a), -.02 - .19 * math.cos(a), .96), (.2 * math.sin(a + .4), -.02 - .19 * math.cos(a + .4), .96), .07, .07) for a in [i * .4 for i in range(16)]], mat(B, .6), .025, 5); hang(col, s.body); hang(ball(.17, (0, .43, .3), mat(PALE, .9)), s.body)
        for i, d in enumerate((-1, 1)):
            G = mat('#de3321' if suit else FUR, .5); hang(blob('palm', [('b', (0, .1, 0), (.115, .15, .09)), ('b', (0, .19, 0), (.12, .1, .085)), ('s', (-.08 * d, .08, 0), (-.17 * d, .17, -.01), .045, .036)], G, .016, 6), s.paws[i]); hang(tube(.128, .09, (0, -.03, 0), mat(B, .6), (math.pi / 2, 0, 0), .035), s.paws[i])
            hang(blob('foot', [('b', (0, -.13, .07), (.15, .27, .085)), ('b', (0, .02, .09), (.13, .14, .1))], mat('#de3321' if suit else FUR, .5), .025, 6), s.feet[i])
        if suit:  # a helmet with room for the ears
            g = bpy.data.materials.new('glass'); g.use_nodes = True; N, L = g.node_tree.nodes, g.node_tree.links; a, b, x = N.new('ShaderNodeBsdfTransparent'), N.new('ShaderNodeBsdfGlossy'), N.new('ShaderNodeMixShader'); w = N.new('ShaderNodeLayerWeight'); w.inputs[0].default_value = .2; b.inputs['Roughness'].default_value = .03; L.new(w.outputs['Facing'], x.inputs[0]); L.new(a.outputs[0], x.inputs[1]); L.new(b.outputs[0], x.inputs[2]); L.new(x.outputs[0], N['Material Output'].inputs[0])
            h = blob('helmet', [('b', (0, -.03, 0), (.86, .8, .76))] + [('s', (.27 * d, .02, .4), (.36 * d, .06, 1.42), .27, .24) for d in (-1, 1)], g, .035, 14); h.visible_shadow = False; s.helm = hang(h, s.head); hang(blob('pack', [('s', (-.18, .5, .3), (-.18, .5, .85), .17, .17), ('s', (.18, .5, .3), (.18, .5, .85), .17, .17)], mat('#dfe4ee', .4), .03, 5), s.body); bpy.ops.mesh.primitive_torus_add(major_radius=.46, minor_radius=.09, major_segments=56, minor_segments=16, location=(0, -.02, 1.0)); r = bpy.context.object; r.data.materials.append(mat('#de3321', .4)); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; hang(r, s.body)
    TIP_ = (0, .28, 0)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP_), way=way, up=up)
    def pose(s, t, ear=((0, 0), (0, 0)), up=1., tremble=0., nose=1., **k):  # ear: for each one (outwards, back) in radians, the bend grows towards the tip. up 1: they stand, 0: they lie flat on her back, under 0 they hang at the sides
        super().pose(t, **k)
        s.nose.scale = (1 + .06 * nose * math.sin(t * 19) * (math.sin(t * 2.3) > .2), 1, 1 + .1 * nose * math.sin(t * 19) * (math.sin(t * 2.3) > .2))
        for i, d in enumerate((-1, 1)):
            out, back = ear[i]; tw = max(0, math.sin(t * 1.3 + 2 * i)) ** 30 * .25; a0, b0 = .13 + .25 * out + tw, .06 + 1.3 * (1 - up); p = V(.2 * d, .03, .4); P = [V(p)]; n = 14; st = .98 / (n - 1)
            for j in range(1, n): u = j / (n - 1); a = a0 + out * .9 * u + tremble * .1 * math.sin(t * 74 + i * 2 + u * 3) * u; b = b0 + (back + .35 * (1 - up)) * u * 1.2 + .05 * math.sin(t * 1.6 + i) * u; p = p + V(math.sin(a) * d, math.sin(b) * math.cos(a), math.cos(a) * math.cos(b)) * st; P.append(V(p))
            F = lambda q, dy=0: (q.x, (q.y + dy) * 2, q.z); lay(s.ears[i], [F(q) for q in P], (.085, .125, .15, .155, .14, .1, .03)); lay(s.ins[i], [F(q, -.04) for q in P[1:12]], (.03, .07, .1, .105, .09, .06, .02)); lay(s.tips[i], [F(q, .004) for q in P[10:]], (.128, .11, .075, .034))
    def all(s):
        if not hasattr(s, '_all'): s._all = [x for q in [s.body, s.head] + s.paws + s.feet for x in q.children_recursive if x.type != 'EMPTY'] + s.arms + s.legs
        return s._all
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.all()]
def make(suit=False): return Rabbit(suit)
Z = 1.62
FACES = {'calm': dict(lids=.7, smile=.7, look=(0, 0)), 'terrified': dict(lids=1.15, mouth=.8, wide=.8, smile=-.3, brow=1.3, pupil=.5, look=(0, 0), ear=((.5, .1), (.5, .1)), tremble=1), 'relieved': dict(lids=.0, low=.6, smile=1, brow=.4, ear=((.9, .5), (.9, .5))), 'suspicious': dict(lids=.5, frown=.8, smile=-.4, look=(.5, 0), ear=((0, 0), (1.4, .2))), 'flat ears': dict(lids=.9, tilt=.3, frown=-.6, smile=-.7, up=.0)}
