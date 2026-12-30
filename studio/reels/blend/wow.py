# The wow moments, ready to be used in any scene. Everything is a function of time, like the rest: no memory of the picture before.
# One big one in a reel, two small ones at most, always on the joke. See skill/wow.md for when to use which, with the lengths that work.
from cast.toy import *
class Cam:  # a camera that is cut like a film. shots: [(start, function of t giving dict(at, look, lens, roll, dof, near))], shake comes from hits
    def __init__(s, shots, hits=()):  # hits: [(moment, how strong, how long)]
        s.shots, s.hits = shots, hits; c = bpy.data.cameras.new('film'); c.clip_start = .02; c.clip_end = 900; s.o = bpy.data.objects.new('film', c); bpy.context.collection.objects.link(s.o); bpy.context.scene.camera = s.o; s.c = c
    def set(s, t):
        a, f = [q for q in s.shots if q[0] <= t + 1e-6][-1]; k = f(t); at, look = V(k['at']), V(k['look']); e = sum(g * math.exp(-(t - h) / l * 2.6) for h, g, l in s.hits if h <= t < h + l * 2.5)
        j = lambda n: e * (math.sin(t * 71 + n * 2.1) + .6 * math.sin(t * 113 + n * 5.3)) * .5; at = at + V(j(1), j(2) * .3, j(3)) * .16; look = look + V(j(4), 0, j(5)) * .2
        q = (look - at).to_track_quat('-Z', 'Y'); s.o.matrix_world = Matrix.Translation(at) @ q.to_matrix().to_4x4() @ Matrix.Rotation(k.get('roll', 0) + j(6) * .05, 4, 'Z'); s.c.lens = k.get('lens', 50)
        s.c.dof.use_dof = bool(k.get('dof'))
        if k.get('dof'): s.c.dof.aperture_fstop = k['dof']; s.c.dof.focus_distance = k.get('focus', (look - at).length)
def crash(t, at, f0, f1, long=.12, hold=0):  # crash zoom: the lens goes from f0 to f1 in 3 or 4 pictures, a little too far, then back
    u = (t - at) / long; return f0 if u <= 0 else f0 * (f1 / f0) ** (1 - (1 - min(1, u)) ** 2) * (1 + .06 * math.exp(-max(0, u - 1) * 3) * (u > 1))
def slowly(t, a, b, x0, x1): u = cl((t - a) / max(1e-6, b - a)); return x0 + (x1 - x0) * u if not isinstance(x0, (tuple, list, Vector)) else V(x0).lerp(V(x1), u)
def shine(h, power=4, clear=0.):  # light that is not a lamp. clear: how much you see through it. Returns material and a function (power, clear)
    m = bpy.data.materials.new('shine'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; e = N.new('ShaderNodeEmission'); tr = N.new('ShaderNodeBsdfTransparent'); x = N.new('ShaderNodeMixShader'); L.new(e.outputs[0], x.inputs[1]); L.new(tr.outputs[0], x.inputs[2]); L.new(x.outputs[0], N['Material Output'].inputs[0]); e.inputs[0].default_value = (*hexc(h), 1); e.inputs[1].default_value = power; x.inputs[0].default_value = clear
    def to(p=None, c=None):
        if p is not None: e.inputs[1].default_value = p
        if c is not None: x.inputs[0].default_value = cl(c)
    return m, to
class Shock:  # a ring of air that opens from a tiny touch. flat=(nx,ny,nz): the way the ring looks
    def __init__(s, h='#fff3c4', n=3, way=(0, -1, 0), thin=.02):
        s.r = []
        for i in range(n):
            m, to = shine(h if i else '#ffffff', 5); bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=thin, major_segments=128, minor_segments=10); o = bpy.context.object; o.data.materials.append(m); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = V(0, 0, 1).rotation_difference(V(way).normalized()); s.r.append((o, to))
    def set(s, u, at, size=9., long=.55):  # u: seconds since the touch
        for i, (o, to) in enumerate(s.r):
            v = (u - i * .07) / long; o.hide_render = not 0 < v < 1
            if 0 < v < 1: e = 1 - (1 - v) ** 2.2; z = .05 + size * e; o.location = at; o.scale = (z, z, z); to(4.5 * (1 - v) + 1, .3 + .7 * v ** .8)
class Blast:  # things that were lying still are thrown. o: objects with a place. from_: where the push comes from
    def __init__(s, objs, places, turns, from_, power=7., up=3., seed=1, floor=-9., g=9.8, spread=.5):
        s.o, s.p, s.t, s.f, s.g = objs, [V(p) for p in places], turns, floor, g; s.v, s.w = [], []
        for i, p in enumerate(s.p): d = p - V(from_); l = max(.6, d.length); r = lambda k: rnd(seed * 31 + i * 7.7 + k) - .5; s.v.append((d.normalized() * power / l ** .5 + V(r(1), r(2), r(3)) * power * spread + V(0, 0, up * (.6 + .8 * rnd(seed + i))))); s.w.append((9 * r(4), 9 * r(5), 9 * r(6)))
    def set(s, u, slow=1.):  # u: seconds since the push, under 0 nothing has happened
        for i, o in enumerate(s.o):
            if u <= 0: o.location = s.p[i]; o.rotation_euler = s.t[i]; continue
            q = u * slow; p = s.p[i] + s.v[i] * q + V(0, 0, -.5 * s.g * q * q); p.z = max(s.f, p.z); o.location = p; o.rotation_euler = tuple(a + b * q for a, b in zip(s.t[i], s.w[i]))
def float_up(objs, places, turns, u, high=.7, seed=2):  # everything in the room loses its weight. u: 0 lying, 1 floating
    for i, o in enumerate(objs): k = cl(u * 1.6 - .6 * rnd(seed + i)); k = k * k * (3 - 2 * k); o.location = V(places[i]) + V(.12 * math.sin(u * 5 + i), 0, high * k * (.5 + rnd(seed + i * 3))); o.rotation_euler = tuple(a + k * (rnd(seed + i * 5 + j) - .5) * 1.6 for j, a in enumerate(turns[i]))
class Hole:  # the exact shape of someone in a wall. parts: ('d', x, z, r) or ('s', x0, z0, x1, z1, r), seen from the front
    def __init__(s, parts, y, sky='#8fd8ff', edge='#f3e6cf', power=1.25):
        m1, s.to = glow_(sky, power); m2 = mat(edge, .9); m3 = mat('#7b5a48', .9); s.o = []
        for k, (m, grow, dy, rough) in enumerate(((m2, .11, -.004, .5), (m3, .045, -.02, .3), (m1, 0, -.036, .14))):
            for n, p in enumerate(parts):
                P = [(p[1], p[2])] if p[0] == 'd' else [(p[1] + (p[3] - p[1]) * i / 6, p[2] + (p[4] - p[2]) * i / 6) for i in range(7)]; r = p[-1] + grow
                for q, (x, z) in enumerate(P):
                    vs = [(x, y + dy - .00012 * (n * 7 + q), z)]; N = (26, 30, 40)[k]
                    for i in range(N): a = 2 * math.pi * i / N; rr = r * (1 + rough * .5 * (rnd(k * 9 + n * 3 + i * 1.3) - .5)); vs.append((x + rr * math.cos(a), y + dy - .00012 * (n * 7 + q), z + rr * math.sin(a)))
                    me = bpy.data.meshes.new('hole'); me.from_pydata(vs, [], [(0, 1 + i, 1 + (i + 1) % N) for i in range(N)]); o = bpy.data.objects.new('hole', me); bpy.context.collection.objects.link(o); o.data.materials.append(m); s.o.append(o)
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.o]
def glow_(h, power):
    m = bpy.data.materials.new('sky'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; e = N.new('ShaderNodeEmission'); L.new(e.outputs[0], N['Material Output'].inputs[0]); e.inputs[0].default_value = (*hexc(h), 1); e.inputs[1].default_value = power
    def to(c, p): e.inputs[0].default_value = (*c, 1); e.inputs[1].default_value = p
    return m, to
class Rubble:  # pieces of wall that fly at the camera
    def __init__(s, n, at, wide, cols=('#3f8a86', '#f3e6cf', '#c86b4a'), seed=5, power=8., floor=-.65, size=1., up=2.2):
        P = [V(at) + V((rnd(seed + i) - .5) * wide[0], -.1, (rnd(seed + i * 3) - .5) * wide[1]) for i in range(n)]; T = [(rnd(i) * 6, rnd(i + 2) * 6, rnd(i + 5) * 6) for i in range(n)]; O = [box((size * (.12 + .3 * rnd(i + 9)), size * (.1 + .1 * rnd(i + 8)), size * (.1 + .2 * rnd(i + 7))), (0, 0, 0), mat(cols[i % len(cols)], .85), .02) for i in range(n)]; s.b = Blast(O, P, T, V(at) + V(0, 1.2, 0), power, up, seed, floor); s.o = O
    def set(s, u): [setattr(o, 'hide_render', u <= 0) for o in s.o]; s.b.set(u)
class Glass(Rubble):  # a window that bursts
    def __init__(s, n, at, wide, seed=7, power=6.):
        m = mat('#cfeeff', .05, 0, .25); P = [V(at) + V((rnd(seed + i) - .5) * wide[0], 0, (rnd(seed + i * 3) - .5) * wide[1]) for i in range(n)]; T = [(rnd(i) * 6, rnd(i + 2) * 6, rnd(i + 5) * 6) for i in range(n)]; O = []
        for i in range(n): r = .07 + .16 * rnd(i + 4); me = bpy.data.meshes.new('shard'); me.from_pydata([(r, 0, 0), (-r * .7, 0, r * .6), (-r * .3, 0, -r)], [], [(0, 1, 2)]); o = bpy.data.objects.new('shard', me); bpy.context.collection.objects.link(o); o.data.materials.append(m); O.append(o)
        s.o = O; s.b = Blast(O, P, T, V(at) + V(0, 1.4, 0), power, 1.2, seed, -.65)
class Aura:  # flames of light behind someone who takes a small thing far too seriously
    def __init__(s, n=22, cols=('#ff9d00', '#ffb400', '#ff7a00')):
        s.o = []
        for i in range(n): m, to = shine(cols[i % len(cols)], 1.6, .25); o = ball(1, (0, 0, 0), m); s.o.append((o, to))
    def set(s, t, at, power, wide=1.0, high=2.6):  # power 0 to 1
        n = len(s.o)
        for i, (o, to) in enumerate(s.o):
            u = (i / (n - 1)) * 2 - 1; p = (t * (1.7 + .5 * rnd(i)) + rnd(i + 3)) % 1; h = high * power * (1 - .55 * u * u) * (.75 + .35 * math.sin(t * 23 + i * 2.4)); o.hide_render = power < .03; o.location = V(at) + V(u * wide * (.8 + .25 * power), .1 + .15 * rnd(i), h * .42 + .25 * p); o.scale = (.3 * power * (1.1 - .3 * abs(u)) + .02, .05, max(.03, h * .5)); o.rotation_euler = (0, u * .35 + .08 * math.sin(t * 17 + i), 0); to(1.5 + .9 * power, .12 + .45 * p)
class Bolt:  # lightning between two points, a new one every 2 pictures
    def __init__(s, n=5, h='#fff7c8'): m, s.to = shine(h, 14); s.o = [hose('bolt', m, 14) for _ in range(n)]
    def set(s, t, pairs, thick=.03):
        k = math.floor(t * 15)
        for i, o in enumerate(s.o):
            on = i < len(pairs) and rnd(k * 3.1 + i) > .35; o.hide_render = not on
            if on: a, b = V(pairs[i][0]), V(pairs[i][1]); w = (b - a).length * .11; lay(o, [a.lerp(b, j / 13) + (V(rnd(k + j * 3.3 + i) - .5, rnd(k + j * 5.1 + i) - .5, rnd(k + j * 7.7 + i) - .5) * 2 * w if 0 < j < 13 else V(0, 0, 0)) for j in range(14)], (thick, thick * .7, thick * .3))
class Planet:  # the whole Earth, for something that happened to one finger. It lives far away from the room: at
    def __init__(s, at=(300, 0, 0), r=2.7, touch=(-.25, -.93, .3), stars=150):
        s.at, s.r = V(at), r; s.touch = V(touch).normalized(); m = bpy.data.materials.new('earth'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Roughness'].default_value = .45
        g = N.new('ShaderNodeTexCoord'); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.15; n.inputs['Detail'].default_value = 5; L.new(g.outputs['Object'], n.inputs['Vector']); c = N.new('ShaderNodeValToRGB'); c.color_ramp.interpolation = 'CONSTANT'; e = c.color_ramp.elements; e[0].color = (*hexc('#1377d4'), 1); e[1].position = .5; e[1].color = (*hexc('#e8d48a'), 1); q = e.new(.52); q.color = (*hexc('#49b04a'), 1); q = e.new(.61); q.color = (*hexc('#2f8a3d'), 1); L.new(n.outputs[0], c.inputs[0]); L.new(c.outputs[0], b.inputs['Base Color'])
        d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; no = N.new('ShaderNodeVectorMath'); no.operation = 'NORMALIZE'; L.new(g.outputs['Object'], no.inputs[0]); L.new(no.outputs[0], d.inputs[0]); d.inputs[1].default_value = s.touch; ac = N.new('ShaderNodeMath'); ac.operation = 'ARCCOSINE'; L.new(d.outputs['Value'], ac.inputs[0]); su = N.new('ShaderNodeMath'); su.operation = 'SUBTRACT'; L.new(ac.outputs[0], su.inputs[0]); ab = N.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; L.new(su.outputs[0], ab.inputs[0]); mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0; mr.inputs['From Max'].default_value = .17; mr.inputs['To Min'].default_value = 9; mr.inputs['To Max'].default_value = 0; L.new(ab.outputs[0], mr.inputs[0]); L.new(mr.outputs[0], b.inputs['Emission Strength']); b.inputs['Emission Color'].default_value = (*hexc('#ffcf5a'), 1); s.wave = su.inputs[1]
        s.o = ball(1, at, m); w = mat('#ffffff', .8); s.clouds = []
        for i in range(26):
            a, z = rnd(i + 3) * 6.28, (rnd(i + 8) - .5) * 1.9; v = V(math.cos(a) * math.cos(z), math.sin(a) * math.cos(z), math.sin(z))
            if v.y < -.45 and abs(v.x) < .72: continue  # nothing in front of the face
            k = blob('cloud', [('b', (0, 0, 0), (.15, .11, .07)), ('b', (.14, .03, 0), (.1, .08, .055)), ('b', (-.14, -.02, 0), (.1, .08, .05))], w, .022, 6); hang(k, s.o); k.location = v * 1.02; k.rotation_mode = 'QUATERNION'; k.rotation_quaternion = V(0, 0, 1).rotation_difference(v); s.clouds.append(k)
        s.moon = ball(1, at, mat('#d9d6cf', .9)); cr = mat('#b7b2a8', .95)
        for i in range(9): v = V(rnd(i) - .5, -rnd(i + 4) * .9 - .2, rnd(i + 7) - .5).normalized(); z = ball(.16 + .12 * rnd(i + 5), v * .9, cr); hang(z, s.moon)
        # it sleeps until someone moves a finger
        s.face = empty('earthface', None, at); s.eyes = [Eye(s.face, (.98 * d, -2.2, .55), .72, '#1377d4', size=.6) for d in (-1, 1)]; s.lips = hose('lips', mat('#0b3f7a', .5), 20, s.face); s.gob = cap('gob', 1, .8, mat('#0a2c58', .6), 0, 6, 32); hang(s.gob, s.face); s.mo = [hang(ball(.17, V(.36 * d, -.86, .1), mat('#1b1512', .1)), s.moon) for d in (-1, 1)] + [hang(ball(.05, V(.36 * d + .05, -1.01, .17), mat('#ffffff', .2, 0, 1.5)), s.moon) for d in (-1, 1)]
        s.ring = Shock('#ffd76a', 3, (.15, -.35, 1), .007); m, _ = shine('#ffffff', 3); s.stars = []
        for i in range(stars): v = V((rnd(i) - .5) * 60, 34 + 10 * rnd(i + 2), (rnd(i + 5) - .5) * 90); q = ball(1, (0, 0, 0), m) if not i else s.stars[0].copy(); None if not i else bpy.context.collection.objects.link(q); q.location = s.at + v; z = .035 + .07 * rnd(i + 9) ** 3; q.scale = (z, z, z); s.stars.append(q)
        s.sun = light(s.at + V(-9, -10, 9), s.at, 5200, 5, '#fff2dc'); s.rim = light(s.at + V(10, 5, -3), s.at, 2600, 6, '#7fb4ff'); s.all = [s.o, s.moon, *s.clouds, *s.stars, *s.moon.children, s.lips, s.gob, *[x for e in s.eyes for x in e.o.children_recursive if x.type != 'EMPTY']]
    def set(s, t, touch):  # touch: the moment the finger moved
        u = t - touch; s.wave.default_value = -1 if u < 0 else 3.6 * (1 - math.exp(-u * 2.1)); w = 0 if u < 0 else .1 * math.exp(-u * 2.2) * math.cos(u * 21); s.o.location = s.at; s.o.scale = (s.r * (1 + w), s.r * (1 + w), s.r * (1 - 1.4 * w)); s.o.rotation_euler = (0, 0, .12 * t if u < 0 else .12 * t + .5 * (1 - math.exp(-u * 3)) * 0)
        wk = 0 if u < .02 else 1; op = 0. if not wk else min(1.15, (u - .02) * 14); s.face.scale = s.o.scale / s.r; s.face.rotation_euler = (0, 0, .03 * math.sin(u * 60) * math.exp(-max(0, u) * 4) * wk); gx = track((0, 0), (.3, 0), (.42, .4), (.75, .5), (.86, 0))(u)
        for e in s.eyes: e.set(gx, .35 * cl(gx * 2.5), op, 0, 0, 1.25 - .75 * cl(u * 7))
        s.lips.hide_render = bool(wk); s.gob.hide_render = not wk; lay(s.lips, [(.34 * math.sin(q), -2.63 + .1 * abs(q), -.62 - .07 * math.cos(q * 1.3)) for q in [-1 + i * .2 for i in range(11)]], (.03,)); z = .42 * cl(u * 9); s.gob.location = (0, -2.1, -.75); s.gob.scale = (max(.01, z * .8), .62, max(.01, z * 1.1))
        h = u - .3; p = s.at + V(2.05, -1.5, 3.1); s.moon.location = p if h < 0 else p + V(9 * h, -3.5 * h, 5.5 * h); z = .62 * (1 + (0 if h < 0 else -.35 * math.exp(-h * 9) * math.cos(h * 40))); s.moon.scale = (z, z, z); s.moon.rotation_euler = (.1, 0, -.25) if h < 0 else (.1, 9 * h, -.25); s.ring.set(u - .02, s.at, 9.5, 1.15)
class Splat:  # cream on the glass of the camera. It moves with the camera, whatever the camera does
    def __init__(s, cam, seed=3):
        s.cam = cam; s.e = empty('splat'); m = mat('#fff4e6', .5, 0, .22); p = mat('#ff5f93', .4, 0, .15); s.o = []; r = lambda i: rnd(seed * 17 + i)
        for i in range(22):  # a ring of lumps, free in the middle
            a = i * 2.399; q = .84 + .32 * r(i); x, z = .54 * q * math.cos(a), .95 * q * math.sin(a); k = .06 + .08 * r(i + 40); o = blob('sp', [('b', (0, 0, 0), (k, .02, k * .8)), ('b', (k * .8, 0, -k * .5), (k * .55, .018, k * .5)), ('b', (-k * .7, 0, k * .4), (k * .5, .018, k * .6)), ('s', (0, 0, 0), (.02, 0, -k * (1.0 + 1.3 * r(i + 9))), k * .32, k * .2)], (m, m, p)[i % 3], .012, 3); hang(o, s.e); s.o.append((o, x, z))
        o = ball(.09, (0, 0, 0), mat('#d3122a', .15, 0, .1)); hang(o, s.e); s.o.append((o, .3, .52)); s.all = [q for q, _, _ in s.o]; [setattr(q, 'visible_shadow', False) for q in s.all]
    def set(s, u):  # u: seconds since it hit. The first pictures are covered, then it slides away from the middle
        [setattr(o, 'hide_render', u < 0) for o in s.all]
        if u < 0: return
        d = .5; H = 36 / s.cam.c.lens * d; g = min(1, .55 + u * 6); s.e.matrix_world = s.cam.o.matrix_world @ Matrix.Translation((0, 0, -d)) @ Matrix.Rotation(-math.pi / 2, 4, 'X') @ Matrix.Diagonal((H * .5, H * .5, H * .5, 1)); o_ = cl(u / .1)
        for i, (o, x, z) in enumerate(s.o): c = mix(.3, 1, 1 - (1 - o_) ** 2); f = 1 + 1.3 * (1 - o_); o.location = (x * c, 0, z * c - .06 * u * rnd(i)); o.scale = (g * f, 1, g * f)
def knock(u, back=.9):  # the camera is hit and falls on its side: how far it has rolled (0 to 1), its height (1 to 0). u: seconds since the hit
    if u <= 0: return 0., 1.
    a = cl((u - .06) / .34); h = 1 - a * a; r = a * a; b = u - .4; return r + (0 if b < 0 else .1 * math.exp(-b * 7) * -abs(math.sin(b * 16))), h + (0 if b < 0 else .16 * math.exp(-b * 6) * abs(math.sin(b * 16)))
SLOTH = [('d', 0, 1.0, .5), ('s', -.2, 0, .2, 0, .42), ('d', 0, .42, .44), ('d', 0, 1.5, .4), ('d', .02, 1.98, .15), ('s', -.4, .55, -1.05, 1.0, .13), ('s', .4, .55, 1.05, 1.0, .13), ('s', -.22, -.3, -.5, -.72, .15), ('s', .22, -.3, .5, -.72, .15)]  # his shape, arms and legs wide, round the middle of his belly
def shape(parts, at, k=1.): return [(p[0], *[(v * k + (at[0] if i % 2 == 0 else at[1])) for i, v in enumerate(p[1:-1])], p[-1] * k) for p in parts]
