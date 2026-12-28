# Where the goose talks: a yellow studio, a leather chair, a microphone. And the robot editor with his scissors. Used by meaning.py and dig.py.
from room import *; from wow import *
WALLC, LEATHER, PINK = '#e0ae00', '#7c2f16', '#ff2f86'
SEAT = V(0, .5, .66)
def smooth(o): [setattr(p, 'use_smooth', True) for p in o.data.polygons]; return o
def torus(R, r, at, m, rot=(0, 0, 0), parent=None): bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=64, minor_segments=18, location=at, rotation=rot); o = bpy.context.object; o.data.materials.append(m); smooth(o); o.parent = parent; return o
def group(e, objs): [hang(o, e) for o in objs]; return e
def hide(objs, on): [setattr(o, 'hide_render', on) for o in objs]
def kids(e): return [o for o in e.children_recursive if o.type != 'EMPTY']
class Studio:
    def __init__(s, hole=None, top=12., wallh=WALLC):
        n0 = set(bpy.data.objects); s.wallm = own(wallh, .8); y = 2.4
        if hole: wall(wallh, y, hole, '#2a2420'); s.wallm = bpy.data.materials.get(wallh) or s.wallm
        else: box((18, .3, top + 3), (0, y + .15, (top - 3) / 2), s.wallm, 0)
        box((24, 20, .1), (0, -4, -.05), mat('#5b2f22', .6), 0); box((24, .08, .3), (0, y - .04, .15), mat('#2a2420', .5), .03); r = tube(2.3, .04, (0, -.4, .02), mat('#2b2a33', .95), bevel=.015); tube(1.9, .05, (0, -.4, .02), mat('#d9452c', .95), bevel=.015); s.set = [o for o in set(bpy.data.objects) - n0 if o.type != 'EMPTY']
        L, D = mat(LEATHER, .38), mat('#5f2210', .45); s.chair = empty('chair', None, (SEAT.x, SEAT.y, 0)); a = [box((1.5, 1.25, .36), (0, 0, .47), L, .15), box((1.1, 1.05, .2), (0, -.1, .62), mat('#8c391c', .38), .09), box((1.7, 1.45, .12), (0, .06, .42), D, 0), box((1.62, .4, 1.55), (0, .62, 1.05), L, .18), box((1.05, .12, .8), (0, .42, 1.25), mat('#8c391c', .38), .05)]
        for d in (-1, 1): a += [box((.34, 1.3, .56), (.8 * d, -.02, .72), L, .15), tube(.17, .06, (.8 * d, -.68, .84), D, (math.pi / 2, 0, 0), .02), tube(.06, .3, (.62 * d, -.42, .14), mat('#2a1a12', .4)), tube(.06, .3, (.62 * d, .6, .14), mat('#2a1a12', .4))]
        group(s.chair, a); s.mic = empty('mic'); K, Y = mat('#17171c', .55), mat('#f7b500', .3); group(s.mic, [tube(.115, .3, (0, .02, 0), mat('#24242b', .9), (math.pi / 2, 0, 0), .07), tube(.12, .04, (0, .15, 0), Y, (math.pi / 2, 0, 0), .012), tube(.1, .2, (0, .27, 0), K, (math.pi / 2, 0, 0), .03)]); s.arm = [hose('micarm', K, 14) for _ in range(2)]
    def panels(s, spots, m='#2b2a33'):  # foam on the wall
        o = []
        for x, z in spots:
            o.append(box((.84, .08, .84), (x, 2.36, z), mat(m, .9), .03))
            for i in range(4): o.append(box((.17, .13, .8), (x - .3 + .2 * i, 2.3, z), mat('#3a3944', .95), .05))
        s.set += o; return o
    def onair(s, at): e = empty('onair', None, at); m, to = shine('#ff2418', 3.); group(e, [box((1.15, .16, .46), (0, 0, 0), mat('#17171c', .4), .08), box((1.05, .1, .36), (0, -.05, 0), mat('#5a0d0a', .4), .05), words('ON AIR', .25, (0, -.11, 0), m, depth=.01)]); s.air = to; s.set += kids(e); return e
    def micset(s, at, way=(-.5, .75, .1), root=(1.7, .2, .1), up=.7):  # the arm of the microphone comes from the floor on the right
        at, w = V(at), V(way).normalized(); M = aim(at, -w); place(s.mic, M); b = M @ V(0, .33, 0); r = V(root); e = r.lerp(b, .45) + V(.35, .1, up); lay(s.arm[0], [r, e], (.045,)); lay(s.arm[1], [e, b + V(0, 0, .12), b], (.04,))
    def all(s): return s.set + kids(s.chair) + kids(s.mic) + s.arm
class Scissors:  # pivot in the middle, the blades look down (-Z), long about 2.6. open 0..1
    def __init__(s, handle=PINK, size=1.):
        S_, H = mat('#e6ecf5', .3, .25), mat(handle, .25); s.e = empty('scissors'); s.h = [empty('half', s.e) for _ in 'ab']; s.size = size
        for i, d in enumerate((-1, 1)):
            vs = [(.0, 0, .12), (.13 * d, 0, .1), (.125 * d, 0, -.8), (.0, 0, -1.55), (-.02 * d, 0, -.8)]; me = bpy.data.meshes.new('blade'); me.from_pydata(vs, [], [(0, 1, 2, 3, 4) if d > 0 else (4, 3, 2, 1, 0)]); o = bpy.data.objects.new('blade', me); bpy.context.collection.objects.link(o); me.materials.append(S_); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .05; q.offset = 0; w = o.modifiers.new('b', 'BEVEL'); w.width = .015; w.segments = 2; o.location = (0, .03 * d, 0); hang(o, s.h[i])
            k = hose('shaft', H, 8, s.h[i]); lay(k, [(.03 * d, .03 * d, .08), (-.06 * d, .03 * d, .3), (-.2 * d, .03 * d, .5)], (.075, .07, .06)); torus(.23, .07, (-.32 * d, .03 * d, .72), H, (math.pi / 2, 0, 0), s.h[i]).scale = (.85, 1.15, 1)
        hang(tube(.075, .17, (0, 0, 0), mat('#ffd23a', .3), (math.pi / 2, 0, 0), .02), s.e); s.o = kids(s.e)
    def set(s, M, open_, k=1.): s.e.matrix_world = M @ Matrix.Scale(k, 4); [setattr(h, 'rotation_euler', (0, d * .55 * open_, 0)) for h, d in zip(s.h, (-1, 1))]
    def show(s, on): hide(s.o, not on)
class Robot:  # the editor. He is always delighted. A pink box on one wheel, a screen for a face
    def __init__(s, h=PINK):
        s.e = empty('robot'); P, K, W = mat(h, .22), mat('#14141c', .15), mat('#ffffff', .4); s.top = empty('rtop', s.e, (0, 0, 1.05)); s.led, _ = shine('#4dfff0', 3.2)
        group(s.e, [box((.62, .5, .5), (0, 0, .55), P, .16), box((.34, .06, .2), (0, -.26, .56), W, .05), tube(.09, .2, (0, 0, .86), K, bevel=.02), tube(.24, .2, (0, 0, .24), K, (0, math.pi / 2, 0), .06), tube(.1, .24, (0, 0, .24), mat('#ffd23a', .3), (0, math.pi / 2, 0), .02)]); hang(words('BOT', .13, (0, -.295, .555), mat(PINK, .4), depth=.004), s.e)
        group(s.top, [box((1.0, .62, .74), (0, 0, .3), P, .2), box((.82, .1, .54), (0, -.29, .3), K, .12), tube(.025, .3, (0, 0, .78), K, bevel=0), ball(.075, (0, 0, .95), mat('#ffd23a', .3, 0, .5))] + [tube(.13, .1, (.53 * d, 0, .3), mat('#ffd23a', .3), (0, math.pi / 2, 0), .03) for d in (-1, 1)])
        for d in (-1, 1): k = hose('reye', s.led, 12, s.top); lay(k, [(.2 * d + .1 * math.sin(a), -.355, .32 + .1 * math.cos(a)) for a in [-1.45 + i * .29 for i in range(11)]], (.026,))
        k = hose('rsmile', s.led, 12, s.top); lay(k, [(.13 * math.sin(a), -.355, .24 - .09 * math.cos(a)) for a in [-1.3 + i * .26 for i in range(11)]], (.022,)); s.arms = [hose('rarm', K, 14) for _ in 'lr']; s.hands = [empty('rhand') for _ in 'lr']; [hang(ball(.12, (0, 0, 0), mat('#ffd23a', .3)), q) for q in s.hands]; s.sc = Scissors('#ffd23a')
    def pose(s, t, at, turn=0, tilt=0, bounce=0, hands=None, k=1., cut=None, scale=1.):  # hands: two points in his own frame. cut: (matrix in his frame of the scissors, open)
        b = abs(math.sin(t * 13)) * .1 * bounce; M = Matrix.Translation(V(at) + V(0, 0, b)) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'Y') @ Matrix.Scale(scale, 4); s.e.matrix_world = M; s.top.rotation_euler = (0, .16 * math.sin(t * 13) * bounce, .1 * math.sin(t * 6.5) * bounce); s.M = M; H = hands or ((-.75, -.1, .9), (.75, -.1, .9))
        for i, d in enumerate((-1, 1)): a, p = M @ V(.3 * d, 0, .62), M @ V(H[i]); place(s.hands[i], Matrix.Translation(p) @ Matrix.Scale(scale, 4)); lay(s.arms[i], limb(a, p, .95 * scale, M.to_3x3() @ V(d, 0, -.8)), (.055 * scale,))
        if cut: s.sc.set(M @ cut[0], cut[1], k)
    def show(s, on, sc=True): hide(kids(s.e) + s.arms + [o for q in s.hands for o in kids(q)], not on); s.sc.show(on and sc)
def cone(r0, r1, h, at, m, n=48):  # a beam of light, open at both ends
    vs = [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), z) for r, z in ((r0, 0), (r1, h)) for i in range(n)]; me = bpy.data.meshes.new('beam'); me.from_pydata(vs, [], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]); o = bpy.data.objects.new('beam', me); bpy.context.collection.objects.link(o); o.location = at; me.materials.append(m); return smooth(o)
def confetti(n, seed=3): return Flakes(n, 'leaf', ['#ffe23a', '#ffffff', '#4dfff0', '#ff7ab8', '#7a4dff'], (0, 0, 3.4), (0, 0, -3.4, 5.2, 2.6, .6), 1.6, seed, .085)
def sky_(s):  # the world: what the camera sees (two colours, low and high) and what lights the scene are separate. Returns set(low, high, power, light colour, light power)
    w = s.world; N, L = w.node_tree.nodes, w.node_tree.links; N.clear(); out = N.new('ShaderNodeOutputWorld'); a, b, c = N.new('ShaderNodeBackground'), N.new('ShaderNodeBackground'), N.new('ShaderNodeMixShader'); p = N.new('ShaderNodeLightPath'); g = N.new('ShaderNodeTexCoord'); x = N.new('ShaderNodeSeparateXYZ'); r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = -.02; r.inputs['From Max'].default_value = .55; m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'
    L.new(g.outputs['Generated'], x.inputs[0]); L.new(x.outputs['Z'], r.inputs[0]); L.new(r.outputs[0], m.inputs[0]); L.new(m.outputs[2], b.inputs[0]); L.new(p.outputs['Is Camera Ray'], c.inputs[0]); L.new(a.outputs[0], c.inputs[1]); L.new(b.outputs[0], c.inputs[2]); L.new(c.outputs[0], out.inputs[0])
    def to(low, high, power, lc, lp): m.inputs[6].default_value = (*low, 1); m.inputs[7].default_value = (*high, 1); b.inputs[1].default_value = power; a.inputs[0].default_value = (*lc, 1); a.inputs[1].default_value = lp
    return to
