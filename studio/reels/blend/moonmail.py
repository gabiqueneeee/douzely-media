# One forgotten mug. One paper plane, ten, then a fleet that darkens the sky. She takes her house and moves to the Moon. Somebody knocks on her helmet.
from room import *; from wow import *; from racprops import one, tree, grass; from cast import mug, rabbit
LU = V(300, 0, 0); HOME = V(1.55, 5.2, 0); CH = V(0, .35, 0); LEAN = .36  # the moon, the house, the deck chair and how far it leans
def plan(F): P = {k: F.a(k) for k in ('one', 'ten', 'shade', 'fleet', 'face', 'rain', 'launch', 'space', 'knock', 'end')}; P['over'] = F.b('end'); P['hit'] = .1; P['go'] = P['launch'] + .1; P['tok'] = [P['knock'] + .42 + .17 * i for i in range(3)]; P['rise'] = P['end'] + 1.75; return P
def thunk(P, i): return P['ten'] + .1 + .1 * i
def sounds(F):
    p = plan(F); o = [[0, 'swish', {'gain': .9}], [p['hit'], 'boom', {'gain': 1.1}], [p['hit'], 'punch', {'gain': .6}], [p['hit'] + .03, 'squeak', {'pitch': .8, 'gain': .5}], [p['hit'] + .06, 'choirbig', {'gain': .3, 'to': 1.1, 'out': .02}], [.3, 'birds', {'dur': .9, 'gain': .3}]]
    for i in range(9): o += [[thunk(p, i) - .08, 'swish', {'gain': .3, 'pitch': 1 + .08 * i}], [thunk(p, i), 'punch', {'pitch': .85 + .07 * i, 'gain': .6}], [thunk(p, i), 'slap', {'pitch': .8 + .06 * i, 'gain': .4}]]
    o += [[thunk(p, 8) + .01, 'glass', {'gain': .6}], [p['ten'], 'boom', {'gain': .55, 'pitch': 1.1}]]
    o += [[p['shade'], 'drop', {'gain': .5}], [p['shade'] + .1, 'heart', {'gain': .8}], [p['shade'] + .5, 'heart', {'gain': .95}], [p['shade'] + .85, 'heart', {'gain': 1}], [p['shade'], 'rumble', {'dur': 1.1, 'gain': .5}], [p['shade'], 'riser', {'dur': 1.05, 'gain': .4}]]
    o += [[p['fleet'], 'nuke', {'gain': .9}], [p['fleet'], 'doom', {'dur': 2.2, 'gain': .6}], [p['fleet'], 'drums', {'dur': 1.9, 'gain': .35}], [p['fleet'] + .1, 'flutter', {'dur': 2., 'gain': .5}], [p['fleet'] + .2, 'pingstorm', {'dur': 1.8, 'gain': .14}]]
    o += [[p['face'], 'zoom', {'dur': .13, 'gain': .8}], [p['face'] + .13, 'boom', {'gain': .5}], [p['face'] + .5, 'gulp', {'gain': .8}]]
    o += [[p['rain'], 'riser', {'dur': 1.35, 'gain': .5}], [p['rain'], 'pages', {'to': 1.35, 'gain': .8, 'out': .01}], [p['rain'], 'pingstorm', {'dur': 1.2, 'gain': .3}], [p['rain'], 'cityquake', {'to': 1.35, 'gain': .5, 'out': .01}]] + [[p['rain'] + .12 * i, 'paper', {'pitch': .5 + .6 * rnd(i), 'gain': .7}] for i in range(11)] + [[p['rain'] + .25, 'punch', {'gain': .7}], [p['rain'] + .6, 'punch', {'gain': .8}], [p['rain'] + .9, 'wallbreak', {'gain': .6}]]
    o += [[p['launch'], 'nuke', {'gain': 1.1}], [p['launch'], 'sonic', {'gain': .8}], [p['launch'] + .05, 'jet', {'from': .1, 'to': 1.7, 'gain': 1, 'out': .02}], [p['launch'] + .2, 'pages', {'to': 1.2, 'gain': .4}], [p['launch'] + .5, 'slide', {'dur': 1.1, 'gain': .3}]]
    o += [[p['space'] + .38, 'space', {'dur': 1.5, 'gain': .5}], [p['space'] + .45, 'plop', {'gain': .5, 'pitch': 1.3}], [p['space'] + .8, 'plop', {'gain': .5, 'pitch': 1.5}], [p['space'] + 1.15, 'plop', {'gain': .5, 'pitch': 1.4}], [p['space'] + 1.35, 'bird', {'gain': .25, 'pitch': .7}]]
    o += [[t, 'glass', {'gain': .16, 'pitch': .6}] for t in p['tok']] + [[t, 'punch', {'gain': .75, 'pitch': 1.7}] for t in p['tok']] + [[t, 'tick', {'gain': 1}] for t in p['tok']] + [[p['tok'][2] + .22, 'heart', {'gain': .8}]]
    o += [[p['end'], 'boom', {'gain': .8}], [p['end'] + .02, 'choir', {'dur': 1.6, 'gain': .3}], [p['end'] + 1.62, 'logo_secondorder', {'gain': 1}], [p['rise'], 'doom', {'dur': 1.2, 'gain': .6}], [p['rise'], 'boom', {'gain': .55, 'pitch': .9}], [p['rise'] + .1, 'flutter', {'dur': 1.1, 'gain': .45}], [p['over'] - .72, 'riser', {'dur': .72, 'gain': .5}]]
    return o
def eul(rx, ry, rz):  # many turns at once: n x 3 x 3
    a, b, c, d, e, f = np.cos(rx), np.sin(rx), np.cos(ry), np.sin(ry), np.cos(rz), np.sin(rz); return np.stack([np.stack([c * e, b * d * e - a * f, a * d * e + b * f], -1), np.stack([c * f, b * d * f + a * e, a * d * f - b * e], -1), np.stack([-d, b * c, a * c], -1)], -2)
class Flock:  # hundreds of envelopes with wings in one mesh. They look to -Y
    def __init__(s, n):
        w, h, d = .5, .33, .035; B = [(-w, -d, -h), (w, -d, -h), (w, -d, h), (-w, -d, h), (-w, d, -h), (w, d, -h), (w, d, h), (-w, d, h)]; f = [(0, 1, 2, 3), (5, 4, 7, 6), (4, 0, 3, 7), (1, 5, 6, 2), (3, 2, 6, 7), (4, 5, 1, 0)]; m = [0] * 6
        def add(P, F, k): b = len(B); B.extend(P); f.extend([tuple(b + i for i in q) for q in F]); m.extend([k] * len(F))
        add([(-w, -d - .012, h), (w, -d - .012, h), (0, -d - .03, -.06)], [(0, 2, 1)], 1); add([(.07 * math.sin(a), -d - .04, -.05 + .07 * math.cos(a)) for a in [i * math.pi / 4 for i in range(8)]], [tuple(range(7, -1, -1))], 2)
        for x in (-1, 1): add([(x * w * .5, d + .02, h * .8), (x * w * .5, d + .02, -h * .2), (x * 1.25, d + .1, -h * .1), (x * 1.35, d + .1, h * 1.0), (x * .95, d + .06, h * 1.35)], [(0, 1, 2, 3, 4) if x > 0 else (4, 3, 2, 1, 0)], 3)
        s.B = np.array(B); s.n = n; s.k = len(B); s.wing = np.abs(s.B[:, 0]) > w * 1.05; s.o = one('flock', [(0, 0, 0)] * (n * s.k), [tuple(i * s.k + j for j in q) for i in range(n) for q in f], mat('#fff6e2', .7)); [s.o.data.materials.append(x) for x in (mat('#ead9b8', .7), mat('#de3321', .4), mat('#ffffff', .6))]; s.o.data.polygons.foreach_set('material_index', m * n)
    def set(s, P, R, size, flap=None):  # P: n x 3, R: n x 3 x 3, size: n, flap: n (how high the wings are), None: folded away
        n = s.n; Q = np.repeat(s.B[None], n, 0)
        if flap is None: Q[:, s.wing] = np.array([0, .03, 0])
        else: x = np.abs(Q[:, :, 0]) - .25; Q[:, :, 1] += np.where(s.wing, flap[:, None] * x * .9, 0); Q[:, :, 0] *= np.where(s.wing, 1 - .22 * np.abs(flap[:, None]), 1)
        X = np.einsum('nij,nkj->nki', R, Q * size[:, None, None]) + P[:, None]; s.o.data.vertices.foreach_set('co', X.astype(np.float32).ravel()); s.o.data.update()
def plane_():  # a paper plane, its nose points to +Y
    o = one('plane', [(0, .62, 0), (-.4, -.42, .1), (0, -.42, 0), (.4, -.42, .1), (0, -.42, -.2)], [(0, 1, 2), (0, 2, 3), (0, 4, 2)], mat('#fffdf4', .6)); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .014; q.offset = 0; a = one('edge', [(0, .625, .004), (-.4, -.42, .108), (-.33, -.42, .09), (.4, -.42, .108), (.33, -.42, .09)], [(0, 1, 2), (0, 4, 3)], mat('#de3321', .5)); r = a.modifiers.new('t', 'SOLIDIFY'); r.thickness = .02; r.offset = 0; e = empty('pl'); hang(o, e); hang(a, e); return e
def new(fn): a = set(bpy.data.objects); r = fn(); return r, [o for o in bpy.data.objects if o not in a and o.type != 'EMPTY']
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=hexc('#bfe3ff')); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 10
    from racprops import sky_; sky = sky_(s)
    R = rabbit.make(); A = rabbit.make(True); G = mug.Mug().helmet(); up_ = lambda x, k: V(x, CH.y + .42 + k * math.sin(LEAN), .42 + k * math.cos(LEAN))  # a point on the back of the chair
    def garden():
        one('ground', [(-90, -40, 0), (90, -40, 0), (90, 120, 0), (-90, 120, 0)], [(0, 1, 2, 3)], mat('#58a83e', .9)); grass([(-7 + 14 * rnd(i), -2.2 + 11 * rnd(i + 40)) for i in range(170) if not (abs(-7 + 14 * rnd(i)) < 1.3 and rnd(i + 40) < .4)], mat('#6dbb48', .8), .22); [tree((x, y, 0), k, c, i) for i, (x, y, k, c) in enumerate(((-4.6, 9, 1.4, '#3f9a3a'), (6.4, 10, 1.6, '#4aa53f'), (-8, 13, 1.7, '#358c36'), (10, 15, 1.8, '#3f9a3a')))]
        [box((.24, .08, 1.0), (-8 + .55 * i, 8.4, .5), mat('#fffaf0', .6), .05) for i in range(30) if not 15 < i < 20]; box((16, .06, .12), (0, 8.5, .62), mat('#fffaf0', .6), .02)
    def chair():
        W = mat('#a8653a', .5); bk = box((2.15, .1, 3.0), up_(0, 1.5) + V(0, .1, 0), W, .05, (-LEAN, 0, 0)); [box((.29, .06, 2.86), up_(-.87 + .29 * i, 1.5) + V(0, .04, 0), mat('#fff7ea' if i % 2 else '#f2a51a', .8), .02, (-LEAN, 0, 0)) for i in range(7)]
        box((1.7, 2.3, .12), (0, CH.y - .75, .46), W, .05); [box((.24, 2.2, .06), (-.72 + .29 * i, CH.y - .75, .54), mat('#fff7ea' if i % 2 else '#f2a51a', .8), .02) for i in range(6)]; [box((.12, .12, .46), (.75 * d, CH.y - .75 + .95 * e, .22), W, .03) for d in (-1, 1) for e in (-1, 1)]
        tube(.42, .06, (1.55, -.35, .72), mat('#fffaf0', .5), bevel=.02); tube(.05, .7, (1.55, -.35, .36), mat('#fffaf0', .5), bevel=.01)
    _, GA = new(garden); _, CHR = new(chair); fl = empty('flower', None, (-1.5, -1.7, 0)); st = hang(hose('stem', mat('#3f9a3a', .6), 8), fl); lay(st, [(0, 0, 0), (.03, 0, .5), (0, 0, .95)], (.03,)); fh = empty('fh', fl, (0, 0, .98)); hang(ball(.12, (0, -.03, 0), mat('#ffc928', .5)), fh); PT = []
    for i in range(8): an = i * math.pi / 4; e = empty('pet', fh); e.rotation_euler = (0, an, 0); q = blob('petal', [('b', (0, 0, .24), (.1, .035, .16))], mat('#ff7ab0', .5), .02, 3) if not i else twin(PT[0].children[0]); hang(q, e); PT.append(e)
    GA += [st] + [x for x in fh.children_recursive if x.type != 'EMPTY']
    drink = empty('drink', None, (1.55, -.35, .75)); _, DK = new(lambda: [hang(o, drink) for o in (mug.lathe('gl', [(0, 0), (.12, 0), (.17, .42)], mat('#ff9a3a', .1, 0, .1), 32), tube(.165, .01, (0, 0, .4), mat('#ffb95a', .1), bevel=0), tube(.018, .6, (.05, 0, .42), mat('#de3321', .4), (0, .25, 0), .004))]); GA += DK
    PL = [plane_() for _ in range(10)]; PO = [c for e in PL for c in e.children]; to = [(-.86, 2.45), (.86, 2.3), (-.92, 1.75), (.93, 1.6), (0, 2.78), (-.88, 1.1), (.9, .95), (.44, 2.86)]; ends = [(up_(x, z), V(.16 * x, 1, -.12)) for x, z in to] + [(V(1.52, -.38, 1.0), V(-.1, 1, -.1))]
    # sunglasses
    sg = empty('sg', R.head); GM = mat('#14161f', .08); SG = []
    for d in (-1, 1): q = cap('lens', 1, .62, GM, .05, 6, 28); q.scale = (.32, .16, .28); q.location = (.25 * d, -.45, .07); hang(q, sg); SG.append(q)
    br = hose('bridge', mat('#de3321', .4), 5); lay(br, [(-.1, -.625, .1), (0, -.64, .12), (.1, -.625, .1)], (.022,)); hang(br, sg); SG.append(br)
    # the house, which can fly
    H = empty('house', None, HOME); 
    def house():
        w = mat('#f7ecd6', .7); T = mat('#c8452f', .6); parts = [box((3.4, 2.8, 2.5), (0, 0, 1.25), w, .06), one('roof', [(-2.05, -1.75, 2.35), (2.05, -1.75, 2.35), (2.05, 1.75, 2.35), (-2.05, 1.75, 2.35), (-2.05, 0, 4.0), (2.05, 0, 4.0)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], T), box((1.55, 1.4, 1.7), (-.3, -.1, 3.85), mat('#a5583f', .8), .05), box((1.75, 1.6, .2), (-.3, -.1, 4.75), mat('#f7ecd6', .7), .05), box((.8, .1, 1.5), (.75, -1.42, .78), mat('#3a6fc4', .5), .04), ball(.06, (.5, -1.5, .8), mat('#ffcf5a', .3, .5))]
        for x in (-.85,): parts += [box((1.1, .1, 1.0), (x, -1.4, 1.35), mat('#fffaf0', .5), .04), box((.92, .06, .82), (x, -1.44, 1.35), mat('#7fc4ee', .15), .02), box((.06, .08, .84), (x, -1.46, 1.35), mat('#fffaf0', .5), .01), box((1.2, .3, .2), (x, -1.55, .78), mat('#a5583f', .7), .03)] + [ball(.1, (x - .42 + .21 * i, -1.6, .94), mat(('#ff7ab0', '#ffcf3a')[i % 2], .6)) for i in range(5)]
        [hang(o, H) for o in parts]
    _, HO = new(house); NZ = [hang(o, H) for o in [mug.lathe('noz', [(.2, .0), (.42, -.55)], mat('#8f9ab0', .3, .7), 32) for _ in range(3)]]; FM = []
    for i, x in enumerate((-1.1, 0, 1.1)): NZ[i].location = (x, 0, 0)
    for i in range(3):
        for c, k in (('#ff5a00', 1.), ('#ffc21a', .6)): m, _ = shine(c, 1.5 if k == 1 else 2.6, .1); q = blob('fl', [('s', (0, 0, 0), (0, 0, -2.2), .36, .06)], m, .05, 4); hang(q, H); FM.append((q, (-1.1, 0, 1.1)[i], k))
    FO = [q for q, _, _ in FM]; pf = [Puff(26, '#ffffff'), Puff(18, '#ffe9c8')]
    # the fleet, the avalanche
    N = 520; FK = Flock(N); r = np.random.default_rng(9).uniform(0, 1, (N, 9)); row = np.arange(N); sx = (r[:, 0] - .5) * 2
    pile = lambda x, y: 5.0 * np.exp(-(((x - .9) / 3.6) ** 2 + ((y - 3.2) / 3.4) ** 2) ** 1.4)
    px = .7 + 8.4 * (r[:, 0] - .5) * (1 + .5 * r[:, 6]); py = 2.6 + 8.2 * (r[:, 1] - .5); lay_ = np.sort(r[:, 2]); pz = pile(px, py) * np.clip(lay_ * 1.35, 0, 1) + .1; when = .16 + 1.02 * lay_ ** .8
    # the flagship is a very large, very friendly envelope
    B = empty('ship')
    def ship():
        o = [box((26, 4, 16), (0, 0, 0), mat('#fff3d8', .6), .5), one('flap', [(-12.8, -2.15, 7.8), (12.8, -2.15, 7.8), (0, -3.2, 1.2)], [(0, 2, 1)], mat('#e6cf9f', .6)), words('LAST CHANCE', 3.0, (0, -2.2, -5.2), mat('#de3321', .5, 0, .3))]; [hang(x, B) for x in o]
        for d in (-1, 1): hang(box((3.2, 2.4, 2.4), (14.6 * d, 0, 2), mat('#8f9ab0', .4, .4), .4), B); hang(box((2.2, 1.4, 1.4), (11 * d, 0, -9), mat('#8f9ab0', .4, .4), .3), B)
        k = hose('smile', mat('#5a2416', .5), 16); lay(k, [(3.0 * math.sin(q), -2.45, -1.9 - 1.3 * math.cos(q)) for q in [-1.1 + .15 * i for i in range(15)]], (.24,)); hang(k, B); s_ = tube(1.05, .5, (0, -3.3, 1.5), mat('#de3321', .35), (math.pi / 2, 0, 0), .15); hang(s_, B); x = mug.heart('hh', .6, mat('#ffd9cf', .4), .25); x.location = (0, -3.65, 1.5); hang(x, B)
    _, SH = new(ship); eyes = [Eye(B, (4.6 * d, -1.7, .9), 1.9, '#e6cf9f', iris='#7a2c1a', size=.6) for d in (-1, 1)]; SH += [x for e in eyes for x in e.o.children_recursive if x.type != 'EMPTY']; props = [empty('pr', B, (14.6 * d, -1.6, 2)) for d in (-1, 1)]; pm, _ = shine('#dfe8ff', .6, .72)
    for e in props: q = tube(2.9, .06, (0, 0, 0), pm, (math.pi / 2, 0, 0), 0); hang(q, e); SH.append(q); [SH.append(hang(box((5.6, .12, .5), (0, -.1, 0), mat('#3a4056', .5), .05, (0, k, 0)), e)) for k in (0, math.pi / 2)]
    for d in (-1, 1): c, _ = shine('#fff3c0', .7, .86); q = one('beam', [(d * 11, 0, -9.5)] + [(d * 11 - d * 5 + 6 * math.cos(j * math.pi / 8), -14 + 6 * math.sin(j * math.pi / 8), -42) for j in range(16)], [(0, 1 + (j + 1) % 16, 1 + j) for j in range(16)], c, True); q.visible_shadow = False; hang(q, B); SH.append(q)
    # the Moon
    def moon():
        g = mat('#b9b6b2', .95); d = mat('#9b9894', .95); q = ball(1, LU + V(0, 0, -60), g); q.scale = (60, 60, 60)
        for i in range(26):
            x, y = (rnd(i * 1.7) - .5) * 26, -6 + 27 * rnd(i + 30); k = .35 + 1.3 * rnd(i + 9)
            if abs(x) < 2.6 and y < 3 or math.hypot(x - 3.4, y - 6.5) < 3.4: continue
            z = math.sqrt(3600 - x * x - y * y) - 60; bpy.ops.mesh.primitive_torus_add(major_radius=k, minor_radius=k * .17, major_segments=40, minor_segments=10, location=LU + V(x, y, z)); o = bpy.context.object; o.data.materials.append(g); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; tube(k * .96, .05, LU + V(x, y, z + .02), d, bevel=0)
        W = mat('#fffaf0', .6); [box((.12, .06, .62), LU + V(-1.0 + .4 * i, 3.4, .22), W, .03) for i in range(22)]; [box((8.6, .04, .08), LU + V(3.2, 3.42, z), W, .01) for z in (.2, .42)]; tube(.03, 2.2, LU + V(-2.0, 2.6, 1.0), mat('#c9cfda', .3, .6), bevel=.005); [box((.16, .16, .34), LU + V(.2, 3.2, .3), mat('#de3321', .4), .03)]
        fz = LU + V(-1.05, -.55, 0); st2 = hose('stem2', mat('#3f9a3a', .6), 8); lay(st2, [fz, fz + V(.03, 0, .4), fz + V(0, 0, .82)], (.035,)); ball(.13, fz + V(0, -.05, .85), mat('#ffc928', .5)); [setattr(blob('p2', [('b', (0, 0, .25), (.11, .035, .16))], mat('#ff7ab0', .5), .02, 3), 'matrix_world', Matrix.Translation(fz + V(0, 0, .85)) @ Matrix.Rotation(i * math.pi / 4, 4, 'Y')) for i in range(8)]; po = mug.lathe('pot', [(0, 0), (.24, 0), (.3, .3), (.33, .3), (.33, .36), (.27, .36), (.26, .3), (0, .29)], mat('#d2694a', .7), 40); po.location = fz + V(0, 0, -.05); [setattr(l, 'scale', (.16, .05, .07)) for l in (ball(1, fz + V(.14, 0, .42), mat('#3f9a3a', .6)), ball(1, fz + V(-.13, 0, .52), mat('#3f9a3a', .6)))]
        sm, _ = shine('#ffffff', 3); [setattr(ball(1, LU + V((rnd(i) - .5) * 190, 160, -20 + 150 * rnd(i + 5)), sm), 'scale', (.15 + .4 * rnd(i + 9) ** 3,) * 3) for i in range(130)]
    _, MO = new(moon); can = empty('can'); _, CN = new(lambda: [hang(o, can) for o in (mug.lathe('canb', [(0, -.2), (.2, -.2), (.22, .16), (.12, .2)], mat('#3a8fd0', .3), 36), blob('spout', [('s', (0, -.15, -.08), (0, -.5, .16), .05, .035), ('b', (0, -.52, .18), (.08, .04, .08))], mat('#3a8fd0', .3), .015, 3))]); CN.append(hang(hose('ch', mat('#2a6fae', .4), 12), can)); lay(CN[-1], [(0, .18 + .16 * math.sin(q), .16 * math.cos(q)) for q in [i * math.pi / 11 for i in range(12)]], (.03,)); MO += CN; wd = [ball(.028, (0, 0, 0), mat('#8fd6ff', .05, 0, .3)) for _ in range(9)]; MO += wd
    E = Planet(tuple(LU + V(-13, 62, 11)), r=7.5, stars=2); EA = [o for o in E.all if o not in E.stars and o is not E.moon and o not in E.moon.children[:]] ; HID = [E.moon, *E.moon.children, *E.stars, *[o for o, _ in E.ring.r]]; LET = [hang(box((.42, .02, .28), (0, 0, 0), mat('#fff6e2', .7), .01), empty('le')), ]; le = LET[0].parent; LET += [hang(one('lf', [(-.21, -.014, .14), (.21, -.014, .14), (0, -.03, -.03)], [(0, 2, 1)], mat('#ead9b8', .7)), le), hang(mug.heart('ls', .045, mat('#de3321', .4), .3), le)]; LET[2].location = (0, -.035, -.02)
    # light
    sun = light((-7, -9, 11), (0, 1, 1), 2600, 2.4, '#fff1d6'); fil = light((7, -7, 5), (0, 0, 1.5), 260, 5, '#dfeaff'); bak = light((2, 9, 8), (0, 0, 2), 700, 3, '#ffffff'); red = light((0, -6, 1.2), (0, 0, 2), 1, 3, '#ff9a5a'); skyl = light((-46, 12, 24), (4, 66, 42), 1, 22, '#ffdcae')
    ms = light(LU + V(-9, -9, 9), LU + V(0, 0, 1), 2300, 1.5, '#fff6e4'); mf = light(LU + V(5, -7, 3.2), LU + V(1.2, 0, 1.2), 640, 2.5, '#8fb4ff'); mb = light(LU + V(3, 8, 7), LU + V(0, 0, 1.6), 500, 2.5, '#bcd2ff')
    farl = light(LU + V(-30, 44, 34), LU + V(9, 72, 10), 60000, 16, '#ffe6c4')
    HP = V(-.3, -.1, 3.2)  # where she stands in the chimney
    fly = track((P['go'], 0), (P['go'] + .35, 1.3, 'in'), (P['space'], 27, 'in')); quake = lambda t: .05 * cl((t - P['launch']) * 9) if t >= P['launch'] else 0
    alt = lambda t: fly(t)
    # cameras
    def c1(t): return dict(at=V(1.25, -3.35 + .12 * t, 1.95), look=V(-.12, CH.y, 2.24), lens=46 + 3 * t, roll=.05)
    def c2(t): u = t - P['ten']; return dict(at=V(-.3 + .12 * u, -6.9 + .2 * u, 1.9), look=V(.12, .7, 2.05), lens=43 + 2 * u, roll=-.03)
    def c3(t): u = t - P['shade']; return dict(at=V(-1.15 + .12 * u, -4.2 + .25 * u, .5), look=V(-.35, .3, 1.95), lens=31, roll=-.09)
    def c4(t): u = t - P['fleet']; return dict(at=V(0, -5.2, .7), look=V(0, 20, 14.6 + .3 * u), lens=25, roll=.04 - .03 * u)
    def c5(t): u = t - P['face']; p = V(0, .55, 1.98); return dict(at=V(.05, -7.5, 2.0), look=V(0, .4, 1.6).lerp(p, cl(u / .1)), lens=crash(t, P['face'] + .02, 40, 168, .1))
    def c6(t): u = t - P['rain']; return dict(at=V(-.6 - .3 * u, -10.6 - .8 * u, 2.6 + .5 * u), look=V(1.1, 3, 2.25 + .35 * u), lens=41, roll=.03 * math.sin(t * 9))
    def c7(t): u = t - P['launch']; z = alt(t); return dict(at=V(-1.2, -11.5, 1.5 + .1 * z), look=V(1.0, 4.5, 2.9 + min(z * .9, 21)), lens=36 + 12 * cl(u - .4), roll=-.05 * u)
    def c8(t): u = t - P['space']; return dict(at=LU + V(-.2 + .2 * u, -9.4 + .25 * u, 1.55), look=LU + V(.35, 3, 2.35), lens=37)
    def c9(t): u = t - P['knock']; return dict(at=LU + V(.25, -5.1 + .15 * u, 2.0), look=LU + V(.16, 0, 1.92), lens=44 + 2 * u, roll=.02)
    def c10(t): u = t - P['end']; return dict(at=LU + V(1.0 - .06 * u, -8.4 + .1 * u, 1.5), look=LU + V(.86, 0, 2.6), lens=44 + .6 * u)
    cam = Cam([(0, c1), (P['ten'], c2), (P['shade'], c3), (P['fleet'], c4), (P['face'], c5), (P['rain'], c6), (P['launch'], c7), (P['space'], c8), (P['knock'], c9), (P['end'], c10)], [(P['hit'], 1.0, .25)] + [(thunk(P, i), .28, .1) for i in range(9)] + [(P['fleet'], 1.2, .5), (P['fleet'] + .6, .6, .5), (P['fleet'] + 1.3, .7, .6), (P['rain'], .7, .6), (P['rain'] + .6, 1.0, .6), (P['go'], 2.8, .7), (P['go'] + .5, 1., .8)] + [(q, .3, .1) for q in P['tok']] + [(P['rise'], .5, .3)])
    dark = track((P['shade'], .1), (P['shade'] + .5, .72), (P['fleet'] - .001, .72), (P['fleet'], 1, 'cut'), (P['rain'] - .001, 1), (P['rain'], .55, 'cut'), (P['launch'], .55), (P['launch'] + .15, 0)); bpy.context.view_layer.update()
    def fleet(t, t0, y0, z0, n, speed=9., spread=34., org=V(0, 0, 0)):  # they fly towards us in long waves
        u = t - t0; ln = (row * .618) % 1; dist = 92 * ln; y = y0 + (dist - speed * u) % 92; x = sx * spread * (.35 + y / 95) + 1.2 * np.sin(t * 1.3 + row); z = z0 + .36 * y + (r[:, 3] - .4) * 13 + .35 * np.sin(t * 3 + row * 1.7); sz = np.where(row < n, 1.15 + .9 * r[:, 4], 0); clear = (np.abs(x) < .36 * (y + 6)) & (z - .7 > .3 * (y + 6)) & (z - .7 < .92 * (y + 6)); sz = np.where(clear, 0, sz); return np.stack([x + org.x, y + org.y, z + org.z], -1), eul(.38 + .12 * np.sin(t * 5 + row), .16 * np.sin(t * 2 + row * 2), .1 * np.sin(t * 1.7 + row)), sz, np.sin(t * 17 + row * 1.9)
    def rab(t):
        gd = t < P['space']; ld = not gd
        # the rabbit on the ground, then in her chimney
        z = alt(t); q = quake(t); H.location = (HOME + V(shiver(t, q, 14), 0, z + .5 * shiver(t, q, 17))) if gd else LU + (V(3.4, 6.6, -.55) if t < P['end'] else V(-3.6, 7.6, -.7)); H.rotation_euler = (0, .05 * math.sin(t * 6) * cl(z), 0) if gd else (0, 0, -.25 if t < P['end'] else .25); H.scale = (1, 1, 1); [setattr(o, 'hide_render', gd and t >= P['shade'] and t < P['rain']) for o in HO]
        [setattr(o, 'hide_render', not (P['launch'] <= t < P['space'])) for o in FO + NZ]
        for i, (o, x, k) in enumerate(FM): g = (.7 + .3 * math.sin(t * 61 + i * 2) + .2 * math.sin(t * 97 + i)) * (.6 + .9 * cl(z / 4)) ; o.location = (x, 0, -.5); o.scale = (k * 1.25, k * 1.25, max(.05, g * k * 1.5))
        [setattr(o, 'hide_render', not t < P['shade'] + .0 and not (P['shade'] <= t < P['rain'])) for o in SG]; R.show(gd); [setattr(o, 'hide_render', True) for o in R.legs + [x for f_ in R.feet for x in f_.children_recursive]] if t >= P['rain'] else None
        NS = V(0, CH.y - .62, 1.95)
        if t < P['rain']:
            uf = t - P['face']; us = t - P['shade']; sl = track((.12, 0), (.24, 1, 'out'))(uf); lift = track((0, 0), (P['hit'], 0), (P['hit'] + .12, 1, 'over'))(t); hitw = math.exp(-max(0, t - P['hit']) * 8) * math.sin((t - P['hit']) * 45) * (t > P['hit']); j = sum(math.exp(-(t - thunk(P, i)) * 14) for i in range(9) if t >= thunk(P, i)); sg.location = (0, -.03 - .03 * sl, -.0 + .37 * lift - .12 * sl); sg.rotation_euler = (-.55 * lift, .12 * sl, 0); cross = t < P['ten']
            ears = (.22 + .12 * hitw, .15) if t < P['ten'] else (.05, .1) if t < P['shade'] else (.05 + 1.5 * cl((us - .6) * 3), .2) if t < P['face'] else (.1 + .5 * cl((uf - .2) * 4), .1)
            hd = (0, -.05 + .1 * hitw, 0) if t < P['shade'] else (-.05, .5 * cl(us * 3), 0) if t < P['face'] else (0, 0, 0)
            R.pose(t, at=(0, CH.y - .02, .3), lean=-LEAN * .9, head=hd, look=tuple(NS + V(0, -.12, .05)) if cross else (0, .1) if t < P['shade'] else (.05, .35) if t < P['face'] else (0, .05), lids=1.1, pupil=.9 if t < P['ten'] else .7 if t < P['face'] else .7 - .36 * cl((uf - .12) * 9), brow=.5 + .5 * j if t < P['shade'] else 1.2, smile=.9 if t < P['hit'] else -.2 if t < P['shade'] else -.8, frown=0 if t < P['shade'] else -.6, mouth=.5 * math.exp(-max(0, t - P['hit']) * 5) * (t > P['hit']) if t < P['ten'] else .3 * j if t < P['shade'] else .75 * cl((us - .4) * 5) if t < P['face'] else .0, wide=.7, ear=(ears, ears), tremble=.0 if t < P['ten'] else cl(j) if t < P['shade'] else .7, legs=True, awake=True, feet=((.95, .52, -.9), (.95, .52, -.9)), hands=(dict(at=(-.72, -.55, .72), way=(0, -1, .1), bend=(-1, .3, .2)), dict(at=(.72, -.55, .72), way=(0, -1, .1), bend=(1, .2, -.2))))
        elif t < P['launch']: u = t - P['rain']; R.pose(t, at=HOME + HP + V(shiver(t, .02, 13), 0, -.12), look=(0, .3), lids=1.15, pupil=.5, mouth=.7 + .2 * math.sin(t * 30), wide=.9, brow=1.2, frown=-.6, ear=((.5 + .3 * math.sin(t * 21), .1), (.5 + .3 * math.sin(t * 21 + 1), .1)), tremble=1, legs=False, awake=True, hands=(dict(at=HOME + HP + V(-1.0, -.4, 1.9 + .3 * math.sin(t * 22)), way=(-.2, -.2, 1)), dict(at=HOME + HP + V(1.0, -.4, 1.9 - .3 * math.sin(t * 22)), way=(.2, -.2, 1))))
        elif gd: HL = V(H.location); R.pose(t, at=HL + HP, look=(0, .1), lids=.95, smile=1, mouth=.45, brow=.9, ear=((.15, .1 - .9 * cl(z)), (.15, .1 - .9 * cl(z))), up=1 - .0 * cl(z), tremble=.8, legs=False, awake=True, hands=(dict(at=HL + HP + V(-.62, -.72, 1.42), way=(.2, -1, -.2)), dict(at=HL + HP + V(.95, -.5, 2.1 + .15 * math.sin(t * 17)), way=(.2 * math.sin(t * 17), -.2, 1))))
    def pose(t):
        gd = t < P['space']; ld = not gd; dk = dark(t); [setattr(o, 'hide_render', not gd) for o in GA]; [setattr(o, 'hide_render', t >= P['rain']) for o in CHR]; [setattr(o, 'hide_render', not ld) for o in MO + EA]; [setattr(o, 'hide_render', True) for o in HID]
        E.set(t, 1e9); [setattr(o, 'hide_render', True) for o in HID + ([] if ld and t < P['knock'] else EA)]; E.sun.hide_render = E.rim.hide_render = not (ld and t < P['knock']); E.sun.data.energy = 46000; E.rim.data.energy = 20000
        for l, on in ((sun, gd), (fil, gd), (bak, gd), (ms, ld), (mf, ld), (mb, ld)): l.hide_render = not on
        sun.data.energy = 2600 * (1 - .9 * dk); fil.data.energy = 260 * (1 - .3 * dk); bak.data.energy = 700 * (1 - .72 * dk); farl.hide_render = not t >= P['rise'] - .1; red.hide_render = not P['launch'] <= t < P['space']; red.data.energy = 420; skyl.hide_render = not P['fleet'] <= t < P['face']; skyl.data.energy = 170000
        if gd: sky(mix(hexc('#cdeeff'), hexc('#c9826a'), dk), mix(hexc('#3f9fee'), hexc('#3b3f86'), dk), 1.05 * (1 - .25 * dk), mix(hexc('#cfe6ff'), hexc('#6a74b8'), dk), .62 * (1 - .45 * dk))
        else: sky((.0, .0, .004), (0, 0, .008), 1, hexc('#8fa0d8'), .16)
        # paper planes
        rab(t); NOSE = R.H @ V(0, -.6, -.1) if t < P['rain'] else V(0, 0, 0)
        for i, e in enumerate(PL):
            if i == 0:
                R0 = NOSE; u = (t - P['hit']) / .1; w = V(.26, 1, -.2); p = R0 - w * .42 * max(0, -u); wob = .25 * math.exp(-max(0, t - P['hit']) * 7) * math.sin((t - P['hit']) * 60) * (u > 0); on = t < P['rain']
            else:
                p1, w = ends[i - 1]; v = t - thunk(P, i - 1); p = p1 + V(-.5 * w.x, -7, 1.6) * max(0, -v / .13); wob = .3 * math.exp(-max(0, v) * 9) * math.sin(v * 70) * (v > 0); on = P['ten'] <= t < P['rain'] and v > -.13 and not (i in (5, 8) and P['shade'] <= t < P['face'])
            [setattr(o, 'hide_render', not on) for o in e.children]; k = .84 if i == 0 else .8; m = aim(p, w, (.1, 0, 1)) @ Matrix.Rotation(wob, 4, 'X') @ Matrix.Diagonal((k, k, k, 1)) @ Matrix.Translation((0, -.6 if i == 0 else -.56, 0)); e.matrix_world = m
        v = t - thunk(P, 8); drink.rotation_euler = (0, 0, 0) if v < 0 else (-7 * v, 5 * v, 3 * v); drink.location = (1.55, -.35, .75) if v < 0 else V(1.55, -.35, .75) + V(1.2 * v, 3.4 * v, 3.6 * v - 4.9 * v * v)
        [setattr(o, 'hide_render', o.hide_render or t >= P['shade']) for o in DK]; cls = track((P['shade'] + .3, 0), (P['shade'] + .8, 1))(t); [setattr(e, 'scale', (1 - .35 * cls, 1 + cls, 1 - .3 * cls)) for e in PT]; [setattr(e, 'rotation_euler', (0, i * math.pi / 4 * (1 - .8 * cls) - (.8 * cls * (0 if i < 4 else 2 * math.pi) - 0), 0)) for i, e in enumerate(PT)]; fl.rotation_euler = (.05 * math.sin(t * 2), .06 * math.sin(t * 1.7) + .4 * cls, 0)
        # mail
        FK.o.hide_render = not (P['fleet'] <= t < P['face'] or P['rain'] <= t < P['knock'] or t >= P['rise'] - .1); [setattr(o, 'hide_render', not (P['fleet'] <= t < P['face'] or t >= P['rise'] - .05)) for o in SH]
        if P['fleet'] <= t < P['face']: FK.set(*fleet(t, P['fleet'], 4, 3.5, 420)); u = t - P['fleet']; B.location = (0, 70 - 13 * u, 44 - 7.2 * u); B.rotation_euler = (.42, .03 * math.sin(t * 2), 0); B.scale = (1.65,) * 3; [e.set(0, -.35, .75 + .2 * math.sin(t * 2), .15, .3, 1.2) for e in eyes]
        elif P['rain'] <= t < P['launch']:
            u = t - P['rain']; q_ = np.maximum(0, when - u); z_ = pz + 26 * q_ + 6 * q_ * q_; k = np.where(q_ > 0, 1, 0); FK.set(np.stack([px + 2.2 * q_ * (r[:, 5] - .5), py, z_], -1), eul(-1.2 * (1 - k) + (r[:, 3] - .5) * 1.4 + 9 * q_ * (r[:, 7] - .5), (r[:, 4] - .5) * 1.2 + 7 * q_ * (r[:, 8] - .5), 6.28 * r[:, 5]), .95 + .5 * r[:, 6], np.sin(t * 20 + row) * np.minimum(1, q_ * 4))
        elif t < P['space']:
            u = max(0, t - P['go'] + .06); d = np.stack([px - HOME.x, py - HOME.y + .8, pz * 0], -1); l = np.maximum(1, np.linalg.norm(d, axis=1))[:, None]; v = d / l * (5 + 6 * r[:, 5:6]) / l ** .3 + np.stack([(r[:, 3] - .5) * 3, (r[:, 4] - .5) * 3, 5 + 9 * r[:, 6]], -1); X = np.stack([px, py, pz], -1) + v * u; X[:, 2] = np.maximum(.08, X[:, 2] - 4.9 * u * u); FK.set(X, eul(-1.2 + (r[:, 3] - .5) * 1.4 + 9 * u * (r[:, 7] - .5), (r[:, 4] - .5) * 1.2 + 9 * u * (r[:, 8] - .5), 6.28 * r[:, 5]), .95 + .5 * r[:, 6], None)
        elif t < P['knock']:  # from here they look like flies round the Earth
            an = 6.283 * r[:, 0] + t * (.5 + .5 * r[:, 1]); ra = 9.5 + 5 * r[:, 2]; h_ = (r[:, 3] - .5) * 1.9; X = np.stack([E.at.x + ra * np.cos(an), E.at.y + ra * np.sin(an) * .6, E.at.z + ra * h_ * .55 + ra * np.cos(an) * .25], -1); FK.set(X, eul(.2 + 0 * an, .3 * np.sin(an), .3 * np.cos(an)), np.where(row < 420, .75 + .5 * r[:, 4], 0), np.sin(t * 17 + row))
        elif t >= P['rise'] - .1: u = cl((t - P['rise'] + .1) / 1.1); e_ = 1 - (1 - u) ** 2.2; X, Q_, z_, f_ = fleet(t, P['rise'], 12, -9.5 + 8.2 * e_, 330, 7., 26., LU + V(0, 8, 0)); X[:, 2] -= .30 * (X[:, 1] - 12); FK.set(X, Q_, z_ * .8, f_); B.location = LU + V(9.5, 72, -12 + 25 * e_); B.scale = (.66,) * 3; B.rotation_euler = (.05, .03 * math.sin(t * 2), 0); [e.set(0, -.2, .85, .1, .35, 1.25) for e in eyes]
        for i, e in enumerate(props): e.rotation_euler = (0, t * 31 + i, 0)
        for i, p_ in enumerate(pf): p_.set(t - P['go'] - .05 - .12 * i, tuple(HOME + V(0, -1.4, .6)), (0, -1.5, .3), .9 + .3 * i, 6 - 2 * i)
        if ld: [setattr(o, 'hide_render', True) for p_ in pf for o in p_.o]
        # on the Moon
        A.show(ld); [setattr(o, 'hide_render', not (ld and t < P['end'])) for o in CN]; [setattr(o, 'hide_render', True) for o in wd]; [setattr(o, 'hide_render', not (ld and t >= P['tok'][0] - .3)) for o in LET]; G.show(ld and t >= P['tok'][0] - .3)
        if ld:
            u = t - P['space']; bob = .03 * math.sin(t * 1.8); base = LU + V(.15 - .22 * (t >= P['end']), -.1, .02); k = t - P['knock']; op = cl((t - P['tok'][2] - .2) / .07); see = track((P['tok'][2] + .26, 0), (P['tok'][2] + .42, 1), (P['end'], .85))(t); wt = 1 if t < P['end'] else 0; fz = LU + V(-1.05, -.55, .9)
            cp = LU + V(-.62, -.62, 1.62 + bob); A.pose(t, at=base + V(0, 0, bob), turn=-.38 * wt * (1 - see * .6) + .3 * (1 - wt), look=(-.5, -.35) if u < 1.0 else (0, 0) if t < P['knock'] else (.55 * see, -.15 * see) if t < P['end'] else (.55, -.32), lids=track((0, .8), (.9, .75), (1.2, .02))(u) if t < P['knock'] else 1.15 * op, low=.6 * (1 - op), smile=1 - 1.7 * op, brow=.4 + .8 * op, frown=-.4 * op, pupil=1 - .5 * op, mouth=.5 * F.loud(t) if t < P['knock'] else .0, head=(.0 + .3 * see if t < P['end'] else .28, .02 - .1 * (t >= P['end']), .06 * math.sin(t * 1.6) * (1 - op)), ear=((.12, .05), (.12, .05)) if op < .5 else ((.02, .0), (.02, .0)), tremble=.5 * op, awake=True, legs=True, hands=(dict(at=cp + V(0, .3, 0), way=(-.3, -1, 0), long=1.2) if wt else None, None))
            can.matrix_world = aim(cp, V(.5, .7, 0), (0, 0, 1)) @ Matrix.Rotation(-.55 - .08 * math.sin(t * 6), 4, 'X') if wt else Matrix.Translation((0, 0, -90)); tipc = can.matrix_world @ V(0, -.55, .18)
            for i, o in enumerate(wd): w_ = (t * 1.1 + i / 9) % 1; o.hide_render = not (wt and t < P['knock']); o.location = tipc + V(-.12 * w_ + .03 * math.sin(i * 3), -.1 * w_, -.75 * w_ ** 1.6)
            kn = 0 if t < P['tok'][0] - .3 else max(math.exp(-abs(t - q) * 26) for q in P['tok']); arr = track((P['tok'][0] - .3, 0), (P['tok'][0] - .06, 1, 'out'), (P['tok'][2] + .1, 1), (P['tok'][2] + .3, .0))(t)
            en = t >= P['end']; mp = LU + V(1.72, -.75, .0); ue = t - P['end']; pt = LU + V(.92 - .1 * kn, -.78, 1.93)
            sz = 1.12; M_ = Matrix.Translation(mp + V(0, 0, .02 + .05 * abs(math.sin(t * 3)) * en)) @ Matrix.Rotation(-.12, 4, 'Z') @ Matrix.Diagonal((sz, sz, sz, 1)); loc = lambda p: M_.inverted() @ p
            G.pose(t, at=tuple(mp + V(0, 0, .05 * abs(math.sin(t * 3)) * en)), turn=-.12, size=sz, look=(-.45, .35) if ue < 1.75 else (0, .0), lids=1.0 if ue < 1.75 else .8, low=.35, tilt=.15, brow=.7, smile=1, mouth=.85 * F.loud(t) if en else 0, pupil=1.4, awake=ue < 1.2, hands=(dict(at=loc(pt).lerp(V(-.5, -.45, .55), 1 - arr) if not en else V(-.62, -.5, .46 + .05 * math.sin(t * 5)), way=(-.8, -.1, .6) if not en else (.2, -.5, .5), long=1.0, bend=(-.2, -1, .2)), dict(at=(.52, -.5, .9 + .06 * math.sin(t * 9)), way=(.2, -.2, 1), bend=(1, 0, -.4)) if en else None))
            le.matrix_world = M_ @ Matrix.Translation((-.66, -.6, .66 + .05 * math.sin(t * 5) if en else -9)) @ Euler((0, -.12 + .06 * math.sin(t * 4), 0)).to_matrix().to_4x4() @ Matrix.Diagonal((1.25, 1.25, 1.25, 1))
        cam.set(t)
    return s, pose
