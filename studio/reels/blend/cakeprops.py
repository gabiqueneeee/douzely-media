# Birthday things: a cake with three floors that can land, splash and be blown out, a parachute, party hats, a bath, a duck who does not care, cream on the lens, a Sun that has gone out.
from birdprops import *
from testlab import Drops
from wow import *
PINK, CREAM, ORANGE, SPONGE = '#f0457f', '#fff0d6', '#ff7a1f', '#e9b266'
TIER = ((0, 1.0, .62), (.62, .8, .55), (1.17, .6, .5))  # bottom, radius, height
def cone(r, h, m, n=48, name='cone'): return lathe(name, [(r, 0), (r * .98, .02 * h), (.02, h), (0, h * 1.005)], m, n)
def party_hat(k=1., cols=('#2aa7e0', '#ffe04a', '#ff5fa2')):  # its brim lies on the origin
    e = empty('phat'); o = [lathe('ph', [(.3 * (1 - i / 6) + .004, .62 * i / 6), (.3 * (1 - (i + 1) / 6) + .004, .62 * (i + 1) / 6)], mat(cols[i % 3], .5), 48) for i in range(6)]; o += [ball(.085, (0, 0, .64), mat('#fffaf0', .8))] + [ball(.045, (.3 * math.cos(a), .3 * math.sin(a), .01), mat('#fffaf0', .8)) for a in [i * .449 for i in range(14)]]
    [hang(q, e) for q in o]; e.scale = (k, k, k); return e, o
def drips(r, top, h, seed, cols):  # sugar that runs down over the edge
    P = [('s', (r * .97 * math.cos(a), r * .97 * math.sin(a), top), (r * .97 * math.cos(a + .16), r * .97 * math.sin(a + .16), top), .075, .075) for a in [i * math.pi / 20 for i in range(40)]]
    for i in range(17): a = i * 2 * math.pi / 17 + .1 * rnd(seed + i); l = h * (.2 + .5 * rnd(seed * 3 + i)); P.append(('s', (r * math.cos(a), r * math.sin(a), top), (r * 1.015 * math.cos(a), r * 1.015 * math.sin(a), top - l), .062, .07))
    P.append(('b', (0, 0, top - .02), (r * .98, r * .98, .075))); return blob('drip', P, mat(cols, .22), .026, 5)
class Cake:  # radius 1, 1.67 high without the candles. Origin: the middle of its foot. Its plate looks to -Y
    def __init__(s, rows=('ROW 214',)):
        s.e = empty('cake'); s.o = []; s.cd = []; H = lambda o: (s.o.append(hang(o, s.e)), o)[1]; cr = mat('#fffaf2', .6)
        for i, ((z, r, h), c, d) in enumerate(zip(TIER, (PINK, CREAM, ORANGE), ('#fff6ea', PINK, '#fff6ea'))):
            H(tube(r, h, (0, 0, z + h / 2), mat(c, .5), bevel=.06)); H(drips(r, z + h, h, i * 7 + 2, d)); n = (22, 18, 14)[i]
            if i or True: [H(q) for q in self_ring(n, r + .03, z + .05, .105, cr)]
        for j in range(6): a = j * 1.047 + .3; H(ball(.085, (.38 * math.cos(a), .38 * math.sin(a), 1.78), mat('#d3122a', .15)))
        m = mat('#fffdf6', .4); H(box((1.16, .06, .44), (0, -.92, .93), m, .03)); H(box((1.22, .04, .5), (0, -.905, .93), mat('#e9b23c', .3, .5), .03)); s.t = H(words(rows[0], .23, (0, -.957, .87), mat('#1f2a4a', .5), depth=.004)); H(words('HAPPY BIRTHDAY', .087, (0, -.957, 1.06), mat('#e0246a', .5), depth=.003))
        # candles: the flame is a drop of light that can lean and go out
        s.fm, s.fto = shine('#ffb52e', 5); s.fm2, s.fto2 = shine('#fff3c0', 9); P = [(.47 * math.cos(a), .47 * math.sin(a), 1.72) for a in [i * math.pi / 3.5 + .22 for i in range(7)]] + [(.7 * math.cos(a), .7 * math.sin(a), 1.2) for a in [i * math.pi / 5 + .15 for i in range(10)]]
        for i, p in enumerate(P):
            c = ('#2aa7e0', '#ffe04a', '#38b26a', '#ffffff')[i % 4]; H(tube(.034, .3, (p[0], p[1], p[2] + .13), mat(c, .4), bevel=.008)); f = ball(1, (0, 0, 0), s.fm); g = ball(1, (0, 0, 0), s.fm2); hang(f, s.e); hang(g, s.e); s.cd.append((V(*p) + V(0, 0, .3), f, g))
        s.all = s.o + [x for _, f, g in s.cd for x in (f, g)]
    def text(s, w):
        if s.t.data.body != w: s.t.data.body = w; s.t.data.size = .23 if len(w) > 6 else .27
    def set(s, t, at, k=1., squash=0., wide=None, tilt=(0, 0, 0), fire=1., lean=(0, 0, 0), on=True, plate=True):  # squash: 0 as baked, .5 half as high. fire 0 to 1. lean: which way the flames are blown
        vis(s.all, on)
        if not on: return
        w = 1 + squash * .55 if wide is None else wide; s.e.location = at; s.e.rotation_euler = tilt; s.e.scale = (k * w, k * w, k * (1 - squash))
        for i, (p, f, g) in enumerate(s.cd):
            z = fire * (1 + .16 * math.sin(t * 31 + i * 2) + .1 * math.sin(t * 47 + i)); f.hide_render = g.hide_render = z < .05; l = V(lean) + V(.03 * math.sin(t * 13 + i), 0, 0); d = (V(0, 0, 1) + l * 1.6).normalized(); q = V(0, 0, 1).rotation_difference(d)
            for o, a, b in ((f, .055, .115), (g, .03, .06)): o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q; o.scale = (a * max(.05, z), a * max(.05, z), b * max(.05, z) * (1 + l.length)); o.location = p + d * (b * z * .9)
def self_ring(n, r, z, k, m):
    o = []
    for i in range(n): a = 2 * math.pi * i / n; q = ball(k, (r * math.cos(a), r * math.sin(a), z), m); q.scale = (1, 1, .8); o.append(q)
    return o
def melt(objs, name):  # many things become one mesh, so that hundreds of copies cost nothing
    bpy.ops.object.select_all(action='DESELECT'); C = []
    for o in objs:
        if o.type != 'MESH': continue
        q = o.copy(); q.data = o.data.copy(); bpy.context.collection.objects.link(q); q.parent = None; q.matrix_world = Matrix.LocRotScale(o.location, o.rotation_euler, o.scale); q.hide_render = False; q.select_set(True); C.append(q)
    bpy.context.view_layer.objects.active = C[0]; bpy.ops.object.join(); C[0].name = name; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return C[0]
def small_cake():  # the same cake with little detail, one mesh, 1.95 high
    o = []
    for (z, r, h), c, d in zip(TIER, (PINK, CREAM, ORANGE), ('#fff6ea', PINK, '#fff6ea')):
        o.append(tube(r, h, (0, 0, z + h / 2), mat(c, .5), bevel=.05)); o.append(tube(r * 1.05, .12, (0, 0, z + h), mat(d, .3), bevel=.05)); n = 11
        for i in range(n): a = 2 * math.pi * i / n; q = ball(.11, (r * math.cos(a), r * math.sin(a), z + h - .1 - .12 * (i % 3)), mat(d, .3)); q.scale = (.8, .8, 1.6); o.append(q)
    m, _ = shine('#ffc04a', 5)
    for i in range(6): a = i * 1.047; p = (.4 * math.cos(a), .4 * math.sin(a)); o.append(tube(.045, .3, (*p, 1.85), mat(('#2aa7e0', '#ffe04a')[i % 2], .4), bevel=0)); q = ball(1, (*p, 2.1), m); q.scale = (.065, .065, .13); o.append(q)
    c = melt(o, 'mini'); [bpy.data.objects.remove(x) for x in o]; return c
def chute(cols=('#ff7a1f', '#fff6ea')):  # a parachute over a cake: canopy at 4.2, strings to the cake
    vs, fs, mi = [], [], []; n, m = 32, 7
    for j in range(m + 1):
        for i in range(n): a = 2 * math.pi * i / n; b = j / m * 1.35; r = 1.75 * math.sin(b) * (1 + (.05 if (i // 4) % 2 else -.03) * (j / m)); vs.append((r * math.cos(a), r * math.sin(a), 3.0 + 1.6 * math.cos(b)))
    for j in range(m):
        for i in range(n): fs.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)); mi.append((i // 4) % 2)
    o = one('chute', vs, fs, mat(cols[0], .6), True); o.data.materials.append(mat(cols[1], .6)); o.data.polygons.foreach_set('material_index', mi); L = [o]
    for i in range(8): a = i * math.pi / 4; p, q = V(1.7 * math.cos(a), 1.7 * math.sin(a), 3.35), V(.6 * math.cos(a), .6 * math.sin(a), 1.7); d = q - p; b = tube(.018, d.length, tuple((p + q) / 2), mat('#fff6ea', .7), bevel=0); b.rotation_mode = 'XYZ'; b.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); L.append(b)
    c = melt(L, 'chute'); [bpy.data.objects.remove(x) for x in L]; return c
def tiles(a, b, grout='#f4efe6', size=.5, ax=(0, 2), rough=.25):  # shiny tiles in two colours, painted by numbers
    m = bpy.data.materials.new('tiles'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; q = N['Principled BSDF']; q.inputs['Roughness'].default_value = rough; g = N.new('ShaderNodeTexCoord'); x = N.new('ShaderNodeSeparateXYZ'); c = N.new('ShaderNodeCombineXYZ'); L.new(g.outputs['Object'], x.inputs[0])
    for i, k in enumerate(ax): L.new(x.outputs[k], c.inputs[i])
    t = N.new('ShaderNodeTexBrick'); t.offset = 0; t.squash = 1; t.inputs['Scale'].default_value = 1; t.inputs['Brick Width'].default_value = size; t.inputs['Row Height'].default_value = size; t.inputs['Mortar Size'].default_value = .014; t.inputs['Bias'].default_value = 0
    for i, h in ((1, a), (2, b), (3, grout)): t.inputs[i].default_value = (*hexc(h), 1)
    L.new(c.outputs[0], t.inputs['Vector']); L.new(t.outputs['Color'], q.inputs['Base Color']); return m
class Duck:  # a rubber duck. It has seen worse
    def __init__(s, k=.42):
        s.k = k; s.e = empty('duck'); Y = mat('#ffc81e', .25); o = [blob('db', [('b', (0, .1, .3), (.5, .62, .36)), ('b', (0, .62, .46), (.2, .26, .16)), ('b', (0, -.25, .55), (.3, .28, .3))], Y, .03, 8)]; s.h = empty('dh', s.e, (0, -.28, .95)); o2 = [ball(.42, (0, 0, 0), Y), blob('beak', [('b', (0, -.44, -.08), (.21, .2, .06)), ('b', (0, -.4, -.13), (.17, .15, .05))], mat('#f2651a', .3), .02, 4)]; [hang(q, s.e) for q in o]; [hang(q, s.h) for q in o2]; s.eyes = [Eye(s.h, (.2 * d, -.32, .12), .13, '#ffc81e', turn=.25 * d, size=.6) for d in (-1, 1)]; s.o = o + o2 + [x for q in s.eyes for x in q.o.children_recursive if x.type != 'EMPTY']
    def set(s, t, at, turn=0, roll=0, pitch=0, look=(0, 0), lids=.6, on=True): vis(s.o, on); s.e.location = at; s.e.rotation_euler = (pitch, roll, turn); s.e.scale = (s.k,) * 3; [q.set(*look, lids * (1 - blink(t, 2.1, 8))) for q in s.eyes]
class Splat:  # cream on the glass of the camera. It moves with the camera, whatever the camera does
    def __init__(s, cam, seed=3):
        s.cam = cam; s.e = empty('splat'); m = mat('#fff4e6', .5, 0, .22); p = mat('#ff5f93', .4, 0, .15); s.o = []; r = lambda i: rnd(seed * 17 + i)
        for i in range(22):  # a ring of lumps, free in the middle
            a = i * 2.399; q = .84 + .32 * r(i); x, z = .54 * q * math.cos(a), .95 * q * math.sin(a); k = .06 + .08 * r(i + 40); o = blob('sp', [('b', (0, 0, 0), (k, .02, k * .8)), ('b', (k * .8, 0, -k * .5), (k * .55, .018, k * .5)), ('b', (-k * .7, 0, k * .4), (k * .5, .018, k * .6)), ('s', (0, 0, 0), (.02, 0, -k * (1.0 + 1.3 * r(i + 9))), k * .32, k * .2)], (m, m, p)[i % 3], .012, 3); hang(o, s.e); s.o.append((o, x, z))
        o = ball(.09, (0, 0, 0), mat('#d3122a', .15, 0, .1)); hang(o, s.e); s.o.append((o, .3, .52)); s.all = [q for q, _, _ in s.o]; [setattr(q, 'visible_shadow', False) for q in s.all]
    def set(s, u):  # u: seconds since it hit. The first pictures are covered, then it slides away from the middle
        vis(s.all, u >= 0)
        if u < 0: return
        d = .5; H = 36 / s.cam.c.lens * d; g = min(1, .55 + u * 6); s.e.matrix_world = s.cam.o.matrix_world @ Matrix.Translation((0, 0, -d)) @ Matrix.Rotation(-math.pi / 2, 4, 'X') @ Matrix.Diagonal((H * .5, H * .5, H * .5, 1)); o_ = cl(u / .1)
        for i, (o, x, z) in enumerate(s.o): c = mix(.3, 1, 1 - (1 - o_) ** 2); f = 1 + 1.3 * (1 - o_); o.location = (x * c, 0, z * c - .06 * u * rnd(i)); o.scale = (g * f, 1, g * f)
def knock(u, back=.9):  # the camera is hit and falls on its side: how far it has rolled (0 to 1), its height (1 to 0). u: seconds since the hit
    if u <= 0: return 0., 1.
    a = cl((u - .06) / .34); h = 1 - a * a; r = a * a; b = u - .4; return r + (0 if b < 0 else .1 * math.exp(-b * 7) * -abs(math.sin(b * 16))), h + (0 if b < 0 else .16 * math.exp(-b * 6) * abs(math.sin(b * 16)))
class Coal:  # the Sun, after somebody has blown her out
    def __init__(s, sun):
        m = mat('#4a4650', .9); s.o = [hang(ball(1, (0, 0, 0), m), sun.e)]; R = blob('ray', [('s', (0, 0, 1.12), (0, 0, 1.38), .16, .04)], mat('#35323c', .95), .03, 4); hang(R, sun.r); s.o.append(R)
        for i in range(1, 14): q = twin(R); q.rotation_euler = (0, i * math.pi / 7, 0); hang(q, sun.r); s.o.append(q)
        s.lid = mat('#ffa000', .42)
        s.sm = [ball(1, (0, 0, 0), mat('#b9b4c4', .95)) for _ in range(9)]; [setattr(q, 'visible_shadow', False) for q in s.sm]
    def show(s, on): vis(s.o, on); s.lid.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*hexc('#5d5866' if on else '#ffa000'), 1)
    def smoke(s, t, at, k=1., on=True):
        for i, q in enumerate(s.sm): u = (t * .55 + i / len(s.sm)) % 1; q.hide_render = not on; q.location = V(at) + V(.28 * k * math.sin(u * 7 + t) * (.3 + u), 0, 2.0 * k * u); z = k * (.06 + .2 * u) * math.sin(math.pi * min(1, u * 1.02)) ** .6; q.scale = (z, z, z)
