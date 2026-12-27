# The sloth who builds websites. Black turtleneck, mustard beanie, half asleep.
from cast.toy import *
SKIN, MASK, PATCH, SWEATER, HAT, CLAW = '#98704a', '#f3dcb9', '#5a3a27', '#323f6e', '#f09a08', '#f4ead6'
class Sloth(Biped):
    SEED = 3; SKULL = (0, -.02, .5); LEG = .3; ARM = 1.7; NECK = (0, -.04, 1.0); SHO = (.3, -.02, .84)
    MOUTH = dict(Toy.MOUTH, z=-.265, w=.25, h=.19, curl=.085, line=.0125)
    def __init__(s):
        s.base(SWEATER, SWEATER, '#3d5a80')
        skin = s.paint(SKIN); face = np.minimum(np.minimum(s.oval(-.2, -.02, .37, .42, -.12), s.oval(.2, -.02, .37, .42, .12)), s.oval(0, -.17, .4, .29)); s.patch(MASK, face, 1, 2)
        for d in (-1, 1): s.patch(PATCH, np.minimum(s.oval(.32 * d, .05, .215, .175, -.62 * d), s.oval(.45 * d, -.07, .16, .1, -.75 * d)), 1, 2); s.patch('#f0a58c', s.oval(.36 * d, -.235, .085, .055), .55, 14)
        s.skin(hang(blob('skull', [('b', (0, 0, 0), (.74, .6, .56)), ('b', (0, -.34, -.2), (.4, .34, .29)), ('b', (0, 0, -.12), (.68, .55, .5))], skin, .026, 14), s.head))
        nose = blob('nose', [('b', (0, 0, 0), (.125, .075, .08)), ('b', (0, 0, .015), (.1, .07, .075))], mat('#3b2822', .16), .018, 4); nose.location = (0, -.655, -.095); hang(nose, s.head)
        s.eyes = [Eye(s.head, (.3 * d, -.475, .07), .158, PATCH, turn=.2 * d) for d in (-1, 1)]; s.brows = [Brow(s, (.29 * d, .27), .17, .03, '#7d5a3f', .12) for d in (-1, 1)]
        # hat: the upper part of a slightly bigger head, a rolled edge, a bobble that arrives late
        s.hat = empty('hat', s.head, (0, .035, .1)); s.hat.rotation_euler = (RAD(-14), RAD(4), 0); M = mat(HAT, .8); me = ball(1, (0, 0, 0), M); me.scale = (.735, .625, .72); bm = bmesh.new(); bm.from_mesh(me.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, .36), plane_no=(0, 0, -1), clear_outer=True); bm.to_mesh(me.data); bm.free(); hang(me, s.hat); s.dome = me
        bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=.085, major_segments=72, minor_segments=20); r = bpy.context.object; r.data.materials.append(M); [setattr(p, 'use_smooth', True) for p in r.data.polygons]; r.scale = (.7, .59, 1); r.location = (0, 0, .27); hang(r, s.hat)
        s.bob = empty('bob', s.hat, (0, .02, .69)); hang(ball(.13, (0, 0, .09), mat('#fff3dc', .85)), s.bob)
        # body
        hang(blob('torso', [('b', (0, 0, .42), (.56, .47, .5)), ('b', (0, -.01, .8), (.42, .36, .34)), ('s', (-.26, 0, .86), (.26, 0, .86), .2, .2)], mat(SWEATER, .6), .035, 12), s.body); bpy.ops.mesh.primitive_torus_add(major_radius=.27, minor_radius=.1, major_segments=48, minor_segments=18, location=(0, -.03, 1.06)); c = bpy.context.object; c.data.materials.append(mat('#3f4d80', .65)); [setattr(p, 'use_smooth', True) for p in c.data.polygons]; hang(c, s.body)
        for i, d in enumerate((-1, 1)):
            hang(blob('palm', [('b', (0, .1, 0), (.135, .19, .105)), ('b', (0, .2, 0), (.14, .11, .095))], mat(SKIN, .45), .02, 6), s.paws[i]); cuff = tube(.135, .1, (0, -.03, 0), mat('#3f4d80', .65), (math.pi / 2, 0, 0), .04); hang(cuff, s.paws[i])
            for j in (-1, 0, 1):
                k = hose('claw', mat(CLAW, .3), 12, s.paws[i]); L = .32 if j == 0 else .25; q = [V(.082 * j + .02 * j * u, .24 + L * math.sin(u * 1.25) * .95, .01 - L * (1 - math.cos(u * 1.35)) * .75) for u in [n / 7 for n in range(8)]]; lay(k, q, (.036, .034, .028, .012))
            hang(blob('foot', [('b', (0, -.07, .07), (.15, .22, .085)), ('b', (0, .02, .09), (.13, .14, .1))], mat(SKIN, .45), .025, 6), s.feet[i])
    TIP = (0, .528, -.165)  # the end of the middle claw, seen from the wrist
    def reach(s, tip, way, up=(0, 0, 1)): return dict(at=V(tip) - aim((0, 0, 0), way, up).to_3x3() @ V(s.TIP), way=way, up=up)  # a hand whose middle claw is exactly there
    def pose(s, t, sway=None, **k):  # sway: a function of time that gives how the head moves sideways, so that the bobble can follow it
        super().pose(t, **k); f = sway or (lambda q: .02 * math.sin(q * 1.3)); a = follow(f, t, 11, .22) - f(t); s.bob.rotation_euler = (.1 * math.sin(t * 1.9 - .6), cl(a * 3.2, -.7, .7), 0)
def make(): return Sloth()
FACES = {'asleep': dict(lids=.12, smile=.5), 'proud': dict(lids=.55, smile=1, low=.6, brow=.4, look=(0, 0)), 'talking': dict(lids=.6, mouth=.75, smile=.5, look=(-.3, 0)), 'wide awake': dict(lids=1.15, mouth=.7, wide=.62, smile=-.2, brow=1.3, pupil=.82, look=(0, .05)), 'worried': dict(lids=.75, smile=-.8, tilt=.35, frown=-.6, brow=.5, look=(.45, -.1))}
