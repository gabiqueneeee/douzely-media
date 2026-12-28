# The explorer: a mole with a helmet, a lamp and very round glasses. He digs up what podcasters leave behind. He hopes until the last second.
from cast.toy import *
FUR, PALE, KHAKI, NOSE, SHIRT = '#4c4460', '#8c7f9c', '#b88a3c', '#f0788a', '#d9b36a'
class Mole(Biped):
    SEED = 9; SKULL = (0, -.02, .44); LEG = .26; ARM = 1.25; NECK = (0, -.04, .92); SHO = (.33, -.04, .78); HIP = .22; KEEP = .6
    ARMR, LEGR = (.15, .125, .11), (.165, .14)
    MOUTH = dict(Toy.MOUTH, z=-.33, w=.17, h=.17, curl=.07, line=.012, dark='#3a1418', lip='#2a2036', teeth='#fffaf0', tooth=.05)
    def __init__(s):
        s.base(KHAKI, SHIRT, '#6b4a2a'); skin = s.paint(FUR); o = s.oval; s.patch(PALE, np.minimum(o(0, -.2, .4, .27), o(0, -.02, .2, .2)), 1, 3); [s.patch('#f08a9a', o(.37 * d, -.2, .07, .045), .5, 14) for d in (-1, 1)]
        s.skin(hang(blob('skull', [('b', (0, 0, 0), (.68, .56, .5)), ('b', (0, -.32, -.16), (.36, .34, .26)), ('b', (0, 0, -.12), (.66, .53, .46)), ('s', (0, -.45, -.1), (0, -.68, -.06), .17, .1)], skin, .026, 12), s.head))
        n = blob('nose', [('b', (0, 0, 0), (.13, .1, .1)), ('b', (0, -.03, .02), (.1, .08, .08))], mat(NOSE, .25), .016, 5); n.location = (0, -.8, -.045); hang(n, s.head)
        for d in (-1, 1): [lay(hose('whisker', mat('#d9cfe6', .5), 6, s.head), [(.13 * d, -.7, -.12 - .02 * j), (.3 * d, -.76, -.1 - .05 * j), (.44 * d, -.72, -.09 - .09 * j)], (.007, .003)) for j in range(3)]
        s.eyes = [Eye(s.head, (.24 * d, -.45, .1), .145, FUR, turn=.2 * d, iris='#3f6fae', size=.52) for d in (-1, 1)]; s.brows = [Brow(s, (.27 * d, .29), .16, .028, '#241d33', .1) for d in (-1, 1)]
        G = mat('#e8b23a', .22, .7)
        for d in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=.2, minor_radius=.021, major_segments=48, minor_segments=12, location=(.25 * d, -.565, .1), rotation=(math.pi / 2, 0, .2 * d)); r = bpy.context.object; r.data.materials.append(G); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; hang(r, s.head)
        lay(hose('bridge', G, 6, s.head), [(-.06, -.62, .12), (0, -.65, .15), (.06, -.62, .12)], (.018,))
        s.hat = empty('hat', s.head, (0, .02, .27)); s.hat.rotation_euler = (RAD(-9), 0, 0); M = mat('#e2b04e', .5); h = ball(1, (0, 0, .03), M); h.scale = (.6, .54, .43); hang(h, s.hat); rim = tube(.74, .05, (0, -.03, .02), M, bevel=.02); rim.scale = (1, .92, 1); hang(rim, s.hat); b = tube(.605, .1, (0, 0, .09), mat('#7a4a22', .6), bevel=.02); b.scale = (1.005, .91, 1); hang(b, s.hat); hang(ball(.05, (0, 0, .46), mat('#7a4a22', .5)), s.hat)
        hang(tube(.12, .12, (0, -.55, .2), mat('#33313c', .4), (math.pi / 2, 0, 0), .03), s.hat); s.lampm = mat('#fff3b0', .2, 0, 2.).copy(); hang(tube(.092, .03, (0, -.615, .2), s.lampm, (math.pi / 2, 0, 0), .01), s.hat)
        hang(blob('torso', [('b', (0, 0, .4), (.53, .46, .46)), ('b', (0, -.01, .74), (.42, .36, .32)), ('s', (-.27, 0, .8), (.27, 0, .8), .19, .19)], mat(KHAKI, .7), .035, 12), s.body); hang(tube(.5, .1, (0, 0, .33), mat('#6b3f1e', .5), bevel=.03), s.body); s.body.children[-1].scale = (1.02, .9, 1); hang(box((.17, .08, .15), (0, -.485, .335), G, .03), s.body); [hang(box((.2, .06, .19), (.2 * d, -.345, .68), mat('#a87b32', .7), .03, (-.25, 0, .3 * d)), s.body) for d in (-1, 1)]
        bpy.ops.mesh.primitive_torus_add(major_radius=.24, minor_radius=.075, major_segments=48, minor_segments=16, location=(0, -.03, .97)); c = bpy.context.object; c.data.materials.append(mat('#d9452c', .7)); [setattr(p, 'use_smooth', True) for p in c.data.polygons]; hang(c, s.body)
        P = mat('#f2a0a8', .45)
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .1, 0), (.17, .17, .08))] + [('s', (.055 * j, .18, 0), (.085 * j, .33 - .02 * abs(j), -.01), .05, .04) for j in (-1.5, -.5, .5, 1.5)], P, .015, 5), s.paws[i]); [hang(blob('nail', [('s', (.085 * j, .33 - .02 * abs(j), 0), (.095 * j, .43 - .03 * abs(j), -.03), .032, .012)], mat('#fff4e0', .3), .008, 3), s.paws[i]) for j in (-1.5, -.5, .5, 1.5)]; hang(tube(.14, .1, (0, -.03, 0), mat('#a87b32', .65), (math.pi / 2, 0, 0), .04), s.paws[i])
            hang(blob('foot', [('b', (0, -.08, .07), (.16, .23, .09)), ('b', (0, .02, .1), (.14, .14, .1))], mat('#5a371c', .5), .025, 6), s.feet[i])
    TIP = (.0425, .42, -.02)
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)
    def allof(s): return [x for q in [s.body, s.head, *s.paws, *s.feet] for x in q.children_recursive if x.type != 'EMPTY'] + s.arms + s.legs
def make(): return Mole()
FACES = {'pleased': dict(smile=1, low=.4, brow=.4, look=(0, 0)), 'amazed': dict(lids=1.15, mouth=.8, wide=.7, brow=1.2, pupil=.8, look=(0, .05)), 'dead inside': dict(lids=.45, smile=-.5, look=(0, 0), pupil=.7), 'crushed': dict(lids=.9, smile=-1, tilt=.35, frown=-.6, brow=.6, look=(0, -.1)), 'blowing': dict(lids=.2, mouth=.45, wide=.35)}
